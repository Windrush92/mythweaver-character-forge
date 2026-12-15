import { adjustHealth, barbarianLevelOf } from './utils/playRules';
import { downloadJson, importData } from './utils/characterLibrary';
import React, { useState, useRef, useMemo } from 'react';
import { Character } from './types';
import { useCharacterStore } from './hooks/useCharacterStore';
import { useUserStore } from './hooks/useUserStore';
import { CharacterCreatorModal } from './components/CharacterCreatorModal';
import { CustomizableCharacterSheetModal } from './components/CustomizableCharacterSheetModal';
import { LevelUpModal } from './components/LevelUpModal';
import { GrimoireModal } from './components/GrimoireModal';
import { PdfCharacterImportModal } from './components/PdfCharacterImportModal';
const CompendiumView = React.lazy(async () => ({ default: (await import('./components/CompendiumView')).CompendiumView }));
import { EquipmentBuilderModal } from './components/EquipmentBuilderModal';
import { PathfinderGothicCard } from './components/PathfinderGothicCard';
import { ThemedNotificationModal, ThemedModalType } from './components/ThemedNotificationModal';
import { WeaponDef, ArmorDef } from './data/weaponsAndArmorData';
import { exportCharacterToOfficialPdf } from './utils/pdfCharacterExporter';
import { getBarbarianMaxRages, getBarbarianRageDamageBonus } from './data/characterRulesEngine';
import { useLanguageStore } from './hooks/useLanguageStore';
import {
  Swords,
  Shield,
  Plus,
  FileDown,
  Upload,
  FolderDown,
  BookOpen,
  Layers,
  Scroll,
  ChevronsUp,
  ChevronsDown,
} from 'lucide-react';

export default function App() {
  const {
    characters, failure, pending, remote, downloadCopy, notice, exportCatalog, importCatalog,
    saveCharacter,
    deleteCharacter,
    duplicateCharacter,
    importCharacters,
    exportAllJson,
    exportSingleJson,
    customWeapons,
    customArmors,
    saveCustomWeapon,
    deleteCustomWeapon,
    saveCustomArmor,
    deleteCustomArmor,
  } = useCharacterStore();

  const { currentUser } = useUserStore();
  const { language, isSpanish, isEnglish, setLanguage, t } = useLanguageStore();

  // Navigation tab state
  const [currentTab, setCurrentTab] = useState<'characters' | 'compendium'>('characters');

  // Header collapsed state
  const [isHeaderCollapsed, setIsHeaderCollapsed] = useState(() => {
    try {
      return localStorage.getItem('mythweaver_header_collapsed') === 'true';
    } catch {
      return false;
    }
  });

  const toggleHeaderCollapsed = () => {
    setIsHeaderCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('mythweaver_header_collapsed', String(next));
      } catch {}
      return next;
    });
  };

  // Status Filter: all / completed / drafts
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'drafts'>('all');

  // Modals state
  const [characterCreatorModalOpen, setCharacterCreatorModalOpen] = useState(false);
  const [creatorEditingCharacter, setCreatorEditingCharacter] = useState<Character | null>(null);
  const [sheetActiveCharacter, setSheetActiveCharacter] = useState<Character | null>(null);
  const [levelUpCharacter, setLevelUpCharacter] = useState<Character | null>(null);
  const [grimoireCharacter, setGrimoireCharacter] = useState<Character | null>(null);
  const [pdfImportModalOpen, setPdfImportModalOpen] = useState(false);

  // Quick HP adjustments on cards
  const [quickDamageId, setQuickDamageId] = useState<string | null>(null);
  const [quickAmount, setQuickAmount] = useState<string>('');
  const [exportingPdfId, setExportingPdfId] = useState<string | null>(null);

  // Themed Alert & Confirmation Modals
  const [deleteTargetCharacter, setDeleteTargetCharacter] = useState<Character | null>(null);
  const [themedAlert, setThemedAlert] = useState<{
    isOpen: boolean;
    title: string;
    subtitle?: string;
    type: ThemedModalType;
    message: string;
  }>({
    isOpen: false,
    title: '',
    type: 'info',
    message: '',
  });

  // Equipment Builder modal state
  const [equipmentBuilderOpen, setEquipmentBuilderOpen] = useState(false);
  const [editingWeapon, setEditingWeapon] = useState<WeaponDef | null>(null);
  const [editingArmor, setEditingArmor] = useState<ArmorDef | null>(null);

  const jsonFileInputRef = useRef<HTMLInputElement | null>(null);

  // Filtered Characters
  const draftCharacters = useMemo(() => characters.filter((c) => c.isDraft), [characters]);
  const completedCharacters = useMemo(() => characters.filter((c) => !c.isDraft), [characters]);

  const displayedCharacters = useMemo(() => {
    if (statusFilter === 'drafts') return draftCharacters;
    if (statusFilter === 'completed') return completedCharacters;
    return characters;
  }, [characters, draftCharacters, completedCharacters, statusFilter]);

  const handleOpenNewCharacter = () => {
    setCreatorEditingCharacter(null);
    setCharacterCreatorModalOpen(true);
  };

  const handleEditInCreator = (char: Character) => {
    setCreatorEditingCharacter(char);
    setCharacterCreatorModalOpen(true);
  };

  const handleOpenSheet = (char: Character) => {
    setSheetActiveCharacter(char);
  };

  const handleOpenGrimoire = (char: Character) => {
    setGrimoireCharacter(char);
  };

  const handleExportPdf = async (char: Character, backup = false) => {
    if (backup && !window.confirm('El ZIP incluirá el PDF y un JSON de toda la ficha, incluidas notas, imagen y datos privados. Para restaurar, extraé e importá el JSON. Compartilo solo con personas de confianza. ¿Continuar?')) return;
    setExportingPdfId(char.id);
    try {
      await exportCharacterToOfficialPdf(char, undefined, backup);
    } catch (e) {
      console.error('Error exportando PDF oficial:', e);
      setThemedAlert({
        isOpen: true,
        title: isSpanish ? 'Error de Exportación' : 'Export Error',
        subtitle: isSpanish ? 'Hoja de Personaje Oficial D&D 5e' : 'Official D&D 5e Character Sheet',
        type: 'danger',
        message: isSpanish ? 'No se pudo generar el PDF. Verificá que la app esté actualizada y la plantilla disponible. Podés conservar la ficha exportando el JSON.' : 'There was an error generating the official PDF sheet. Please check the hero data.',
      });
    } finally {
      setExportingPdfId(null);
    }
  };

  const handleUpdateHp = (id: string, newHp: number, tempHp?: number) => {
    const char = characters.find((c) => c.id === id);
    if (!char) return;
    saveCharacter(tempHp === undefined
      ? adjustHealth(char, newHp - char.currentHp)
      : { ...char, currentHp: Math.min(char.maxHp, Math.max(0, newHp)), tempHp });
  };

  const applyQuickAdjustment = (char: Character, isDamage: boolean) => {
    const val = parseInt(quickAmount) || 0;
    if (val <= 0) return;
    const delta = isDamage ? -val : val;
    handleUpdateHp(char.id, char.currentHp + delta);
    setQuickAmount('');
    setQuickDamageId(null);
  };

  const handleToggleBarbarianRage = (char: Character) => {
    const isBarbarian =
      char.class.toLowerCase().includes('barb') || char.class.toLowerCase().includes('bárbaro');
    if (!barbarianLevelOf(char)) return;

    const barbarianLevel = barbarianLevelOf(char);
    const maxRages = getBarbarianMaxRages(barbarianLevel, char.edition);
    const rageDmg = getBarbarianRageDamageBonus(barbarianLevel);

    const currentResources = [...(char.classResources || [])];
    let rageResIndex = currentResources.findIndex((r) => r.id === 'res-furia');

    if (rageResIndex === -1) {
      currentResources.push({
        id: 'res-furia',
        name: 'Usos de Furia (Rage)',
        current: maxRages,
        max: maxRages,
        resetOn: 'long',
        description: `+${rageDmg} al daño cuerpo a cuerpo con FUE, ventaja en pruebas de Fuerza y resistencia a daño contundente, cortante y perforante.${
          maxRages === 999 ? ' (Furia ilimitada a Nivel 20)' : ''
        }`,
      });
      rageResIndex = currentResources.length - 1;
    }

    const currentAvailable = Math.min(maxRages, currentResources[rageResIndex].current);
    const nextRaging = !char.isRaging;

    if (nextRaging) {
      if (currentAvailable <= 0 && maxRages !== 999) {
        setThemedAlert({
          isOpen: true,
          title: isSpanish ? 'Sin Usos de Furia' : 'No Rage Uses Left',
          subtitle: isSpanish ? 'Furia Primitiva Agotada' : 'Primal Rage Depleted',
          type: 'warning',
          message: isSpanish
            ? `¡${char.name} no tiene usos de Furia disponibles! Realiza un descanso largo para recuperarlos.`
            : `${char.name} has no uses of Rage available! Take a long rest to recover them.`,
        });
        return;
      }
      const newCurrent = maxRages === 999 ? 999 : Math.max(0, currentAvailable - 1);
      currentResources[rageResIndex] = {
        ...currentResources[rageResIndex], max: maxRages, recoverAmount: char.edition === '5.5e' ? 1 : undefined,
        current: newCurrent,
      };
      saveCharacter({
        ...char,
        isRaging: true,
        classResources: currentResources,
      });
    } else {
      saveCharacter({
        ...char,
        isRaging: false,
        classResources: currentResources,
      });
    }
  };

  const handleDeleteCharacterRequest = (id: string) => {
    const target = characters.find((c) => c.id === id);
    if (target) {
      setDeleteTargetCharacter(target);
    }
  };

  const confirmDeleteCharacter = () => {
    if (deleteTargetCharacter) {
      deleteCharacter(deleteTargetCharacter.id);
      setDeleteTargetCharacter(null);
    }
  };

  const handleJsonFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onerror = () => setThemedAlert({ isOpen: true, type: 'danger', title: 'Error de lectura', message: 'No se pudo abrir el archivo.' });
    reader.onload = async (event) => {
      try {
        const input = JSON.parse(String(event.target?.result));
        if (input?.format === 'mythweaver-equipment-v1') {
          importCatalog(input);
          setThemedAlert({ isOpen: true, type: 'success', title: 'Equipo importado', message: 'Se agregó el equipo al catálogo sin reemplazar el existente.' });
          return;
        }
        const parsed = importData(input);
        if (!(await importCharacters(parsed))) return;
        setThemedAlert({
          isOpen: true, title: 'Importación exitosa', type: 'success',
          message: 'Fichas guardadas: ' + parsed.length + '. Los ID repetidos se importan como copias independientes.',
        });
      } catch (err) {
        setThemedAlert({
          isOpen: true, title: 'No se importaron personajes', type: 'danger',
          message: err instanceof SyntaxError ? 'El JSON está dañado o incompleto.' : String(err),
        });
      } finally {
        if (jsonFileInputRef.current) {
          jsonFileInputRef.current.value = '';
        }
      }
    };
    reader.readAsText(file);
  };

  return (
    <div
      className="min-h-screen max-w-full overflow-x-clip text-[#f4ecd8] flex flex-col font-sans select-none selection:bg-[#b88c32] selection:text-[#fdfaf3]"
      style={{
        backgroundImage:
          'linear-gradient(rgba(20, 12, 7, 0.30), rgba(20, 12, 7, 0.30)), url(./assets/backgrounds/bg_mahogany_table.jpg)',
        backgroundRepeat: 'repeat',
        backgroundAttachment: 'fixed',
        backgroundSize: '700px auto',
        backgroundColor: '#1b1008',
        '--mw-parchment': "url('" + new URL('./assets/ui/parchment_clean_texture.png', document.baseURI).href + "')",
      } as React.CSSProperties}
    >
      {/* ========================================================= */}
      {/* TOP CONSOLE HEADER (Antique Wood & Sculpted Assets)        */}
      {/* ========================================================= */}
      {remote && <div role="status" className="p-2 bg-[#ffdb8b] text-[#261107] text-center text-sm">Hay cambios en otra pestaña. Terminá de guardar y recargá para verlos. En caso de conflicto, descargá tu versión antes de recargar.</div>}
      <header
        className="sticky top-0 z-40 border-t-[3px] border-[#4a3d31] border-b border-[#8c672b]/70 shadow-2xl text-[#f5eee2]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(24, 15, 9, 0.7), rgba(16, 10, 6, 0.82)), url(./assets/backgrounds/bg_mahogany_table.jpg)',
          backgroundRepeat: 'repeat',
          backgroundSize: '550px auto',
          backgroundColor: '#180e07',
        }}
      >
        {/* Upper Shelf: Majestic Dragon Crest + Fantasy Name Centered */}
        <div
          className={`w-full transition-all duration-300 ease-in-out ${
            isHeaderCollapsed
              ? 'max-h-0 opacity-0 py-0 pointer-events-none overflow-hidden'
              : 'max-h-[500px] opacity-100 relative z-30 overflow-visible'
          }`}
        >
          <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 py-2.5 sm:py-3.5 flex items-center justify-between">
            {/* Left spacer for symmetry */}
            <div className="hidden lg:flex w-44 items-center">
              <span className="text-[10px] font-mono text-[#baa892] bg-[#140b05]/60 px-2 py-0.5 rounded border border-[#8c672b]/40">
                ⚡ D&D 5e & 5.5e Compatible
              </span>
            </div>

            {/* Centered Dragon Logo + Fantasy Name */}
            <div className="flex items-center gap-3.5 sm:gap-4.5 shrink-0 select-none">
              <img
                src="./assets/ui/logo_minimalist_mythweaver.png"
                alt="Mythweaver Dragon Crest"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                className="w-16 h-16 sm:w-20 sm:h-20 md:w-22 md:h-22 object-contain drop-shadow-[0_4px_24px_rgba(255,200,80,0.7)] shrink-0 transition-transform duration-300 hover:scale-105"
              />
              <div className="flex flex-col justify-center text-left">
                <span
                  className="text-2xl sm:text-3xl md:text-4xl font-black tracking-widest uppercase leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]"
                  style={{
                    fontFamily: "'Cinzel Decorative', 'Cinzel', serif",
                    background: 'linear-gradient(180deg, #fff9e6 0%, #dfbe7e 40%, #b88c32 75%, #7a581e 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.9)) drop-shadow(0 0 16px rgba(223,190,126,0.45))',
                  }}
                >
                  Mythweaver
                </span>
                <span className="text-[11px] sm:text-xs font-fantasy tracking-[0.25em] text-[#a89279] uppercase mt-1">
                  {isSpanish ? 'Forja de Héroes 5e' : 'Hero Forge 5e'} <span className="text-[#ffd56b] font-semibold lowercase">v2.6.0 • Standalone</span>
                </span>
              </div>
            </div>

            <div className="w-24 hidden md:block" />
          </div>
        </div>

        {/* Sculpted Console Navigation Bar */}
        <div
          className="w-full relative z-20 border-t border-[#4a3622]/60 shadow-[0_6px_20px_rgba(0,0,0,0.85)]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(24, 15, 9, 0.50), rgba(16, 10, 6, 0.65)), url(./assets/backgrounds/bg_mahogany_table.jpg)',
            backgroundRepeat: 'repeat',
            backgroundSize: '550px auto',
          }}
        >
          <div className="w-full max-w-[1480px] mx-auto px-4 sm:px-6 relative flex items-center justify-center py-1">
            {/* Center Navigation Buttons */}
            <div className="flex items-center justify-center gap-2.5 sm:gap-3 flex-wrap">
              {/* Tab 1: Mis Aventureros */}
              <button
                type="button"
                onClick={() => setCurrentTab('characters')}
                style={{
                  backgroundImage:
                    currentTab === 'characters'
                      ? 'url(./assets/ui/btn_nav_active.png)'
                      : 'url(./assets/ui/btn_nav_normal.png)',
                  backgroundSize: '100% 100%',
                  backgroundRepeat: 'no-repeat',
                  backgroundColor: 'transparent',
                  minWidth: '190px',
                  height: '40px',
                }}
                className={`flex items-center justify-center gap-2 px-4 transition cursor-pointer select-none active:scale-95 ${
                  currentTab === 'characters'
                    ? 'text-[#2e1906] font-extrabold'
                    : 'text-[#dfbe7e] font-bold hover:text-[#fff6db] hover:brightness-110'
                } text-xs font-fantasy uppercase tracking-wider drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]`}
              >
                <Swords className="w-4 h-4 shrink-0" />
                <span>{isSpanish ? 'Mis Aventureros' : 'My Adventurers'} ({characters.length})</span>
              </button>

              {/* Tab 2: Compendio */}
              <button
                type="button"
                onClick={() => setCurrentTab('compendium')}
                style={{
                  backgroundImage:
                    currentTab === 'compendium'
                      ? 'url(./assets/ui/btn_nav_active.png)'
                      : 'url(./assets/ui/btn_nav_normal.png)',
                  backgroundSize: '100% 100%',
                  backgroundRepeat: 'no-repeat',
                  backgroundColor: 'transparent',
                  minWidth: '220px',
                  height: '40px',
                }}
                className={`flex items-center justify-center gap-2 px-4 transition cursor-pointer select-none active:scale-95 ${
                  currentTab === 'compendium'
                    ? 'text-[#2e1906] font-extrabold'
                    : 'text-[#dfbe7e] font-bold hover:text-[#fff6db] hover:brightness-110'
                } text-xs font-fantasy uppercase tracking-wider drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]`}
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>{isSpanish ? 'Compendio' : 'Compendium'}</span>
              </button>
            </div>

            {/* Right: Collapse / Expand Button */}
            <div className="absolute right-4 sm:right-6 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleHeaderCollapsed}
                style={{
                  backgroundImage: 'url(./assets/ui/btn_header_action_normal.png)',
                  backgroundSize: '100% 100%',
                  backgroundRepeat: 'no-repeat',
                }}
                className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-b from-[#2e1d10] via-[#1a0f07] to-[#100804] border border-[#8c672b]/80 hover:border-[#ffd56b] shadow-[inset_0_1px_1px_rgba(255,213,107,0.35),0_2px_8px_rgba(0,0,0,0.8)] transition-all duration-150 cursor-pointer active:scale-95 group shrink-0"
                title={isHeaderCollapsed ? "Expandir panel superior" : "Colapsar panel superior"}
                aria-label={isHeaderCollapsed ? "Expandir panel superior" : "Colapsar panel superior"}
              >
                {isHeaderCollapsed ? (
                  <ChevronsDown className="relative z-10 w-5 h-5 text-[#dfbe7e] group-hover:text-[#ffd56b] group-hover:translate-y-0.5 transition-transform" />
                ) : (
                  <ChevronsUp className="relative z-10 w-5 h-5 text-[#dfbe7e] group-hover:text-[#ffd56b] group-hover:-translate-y-0.5 transition-transform" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ========================================================= */}
      {/* MAIN CONTENT PANE                                         */}
      {/* ========================================================= */}
      <main className="flex-1 w-full max-w-[1480px] mx-auto px-4 sm:px-6 py-6 space-y-6">
        {currentTab === 'characters' ? (
          <div className="space-y-4">
            {/* Códice de Aventureros Header Bar */}
            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-3 bg-[#1a0f08]/95 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl border-2 border-[#7a532d] shadow-[0_12px_28px_rgba(0,0,0,0.7)] text-[#f5eedc] w-full">
              {/* Title Area */}
              <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
                <h2
                  style={{ fontFamily: "'Cinzel', 'Cinzel Decorative', serif" }}
                  className="text-base sm:text-lg md:text-xl font-black text-[#f5eedc] tracking-wider uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
                >
                  {isSpanish ? 'Códice de Aventureros' : 'Adventurers Codex'}
                </h2>
              </div>

              {/* Action Buttons with Sculpted Assets */}
              <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap sm:flex-nowrap shrink-0 justify-center">
                {/* Respaldo Completo JSON */}
                {characters.length > 0 && (
                  <button
                    type="button"
                    onClick={exportAllJson}
                    style={{
                      backgroundImage: 'url(./assets/ui/btn_nav_normal.png)',
                      backgroundSize: '100% 100%',
                      backgroundRepeat: 'no-repeat',
                      backgroundColor: 'transparent',
                    }}
                    className="flex items-center justify-center gap-1.5 px-3 h-9 text-[11px] sm:text-xs font-fantasy font-bold text-[#dfbe7e] hover:text-[#fff6db] hover:brightness-110 active:scale-95 transition cursor-pointer drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)] select-none whitespace-nowrap"
                    title={isSpanish ? "Descargar copia de seguridad con todos los personajes en .json" : "Download backup with all characters as .json"}
                  >
                    <FolderDown className="w-3.5 h-3.5 text-[#dfbe7e]" />
                    <span>{isSpanish ? 'Exportar' : 'Export'} ({characters.length})</span>
                  </button>
                )}

                {/* Import JSON */}
                <button
                  type="button"
                  onClick={() => jsonFileInputRef.current?.click()}
                  style={{
                    backgroundImage: 'url(./assets/ui/btn_nav_normal.png)',
                    backgroundSize: '100% 100%',
                    backgroundRepeat: 'no-repeat',
                    backgroundColor: 'transparent',
                  }}
                  className="flex items-center justify-center gap-1.5 px-3 sm:px-3.5 h-9 text-[11px] sm:text-xs font-fantasy font-bold text-[#dfbe7e] hover:text-[#fff6db] hover:brightness-110 active:scale-95 transition cursor-pointer drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)] select-none whitespace-nowrap"
                  title={isSpanish ? "Cargar archivo .json de personaje previamente guardado" : "Load previously saved character .json file"}
                >
                  <Upload className="w-3.5 h-3.5 text-[#dfbe7e]" />
                  <span>{isSpanish ? 'Importar JSON' : 'Import JSON'}</span>
                </button>
                <input
                  type="file"
                  ref={jsonFileInputRef}
                  accept=".json"
                  onChange={handleJsonFileChange}
                  className="hidden"
                />

                {/* Import PDF */}
                <button
                  type="button"
                  onClick={() => setPdfImportModalOpen(true)}
                  style={{
                    backgroundImage: 'url(./assets/ui/btn_nav_normal.png)',
                    backgroundSize: '100% 100%',
                    backgroundRepeat: 'no-repeat',
                    backgroundColor: 'transparent',
                  }}
                  className="flex items-center justify-center gap-1.5 px-3 sm:px-3.5 h-9 text-[11px] sm:text-xs font-fantasy font-bold text-[#dfbe7e] hover:text-[#fff6db] hover:brightness-110 active:scale-95 transition cursor-pointer drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)] select-none whitespace-nowrap"
                  title={isSpanish ? "Importar hoja de personaje directamente desde un archivo PDF oficial" : "Import character sheet directly from official PDF file"}
                >
                  <FileDown className="w-3.5 h-3.5 text-[#dfbe7e]" />
                  <span>{isSpanish ? 'Importar PDF' : 'Import PDF'}</span>
                </button>

                {/* Crear Personaje (Active Golden Asset) */}
                <button
                  type="button"
                  onClick={handleOpenNewCharacter}
                  style={{
                    backgroundImage: 'url(./assets/ui/btn_nav_active.png)',
                    backgroundSize: '100% 100%',
                    backgroundRepeat: 'no-repeat',
                    backgroundColor: 'transparent',
                  }}
                  className="flex items-center justify-center text-center px-4 h-9 text-[11px] sm:text-xs font-fantasy font-extrabold text-[#2e1906] hover:text-[#1a0e03] hover:brightness-110 active:scale-95 transition cursor-pointer drop-shadow-[0_1px_2px_rgba(255,240,180,0.75)] select-none whitespace-nowrap leading-none"
                  title={isSpanish ? "Crear un nuevo personaje guiado en 9 pasos" : "Create a new guided character in 9 steps"}
                >
                  <Plus className="w-4 h-4 stroke-[3] -ml-1 mr-1" />
                  <span>{isSpanish ? 'Crear Personaje' : 'Create Character'}</span>
                </button>
              </div>
            </div>

            {/* Status Filter Buttons: Discreet, elegant antique leather & bronze tabs */}
            <div className="flex items-center gap-1.5 px-1 py-0.5">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`px-3 py-1 rounded-md text-[11px] sm:text-xs font-fantasy tracking-wider uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
                  statusFilter === 'all'
                    ? 'bg-[#3d2716] text-[#ffd56b] font-bold border border-[#8c672b] shadow-[0_2px_4px_rgba(0,0,0,0.6)]'
                    : 'text-[#a89279] hover:text-[#f5eee2] hover:bg-[#26170d]/60 border border-transparent'
                }`}
              >
                <span>{isSpanish ? 'Todos' : 'All'}</span>
                <span className="text-[10px] font-mono opacity-80">({characters.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setStatusFilter('completed')}
                className={`px-3 py-1 rounded-md text-[11px] sm:text-xs font-fantasy tracking-wider uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
                  statusFilter === 'completed'
                    ? 'bg-[#3d2716] text-[#ffd56b] font-bold border border-[#8c672b] shadow-[0_2px_4px_rgba(0,0,0,0.6)]'
                    : 'text-[#a89279] hover:text-[#f5eee2] hover:bg-[#26170d]/60 border border-transparent'
                }`}
              >
                <span>{isSpanish ? 'Completos' : 'Completed'}</span>
                <span className="text-[10px] font-mono opacity-80">({completedCharacters.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setStatusFilter('drafts')}
                className={`px-3 py-1 rounded-md text-[11px] sm:text-xs font-fantasy tracking-wider uppercase transition-all cursor-pointer flex items-center gap-1.5 ${
                  statusFilter === 'drafts'
                    ? 'bg-[#4a2414] text-[#ffb088] font-bold border border-[#b84a1c] shadow-[0_2px_4px_rgba(0,0,0,0.6)]'
                    : 'text-[#a89279] hover:text-[#f5eee2] hover:bg-[#26170d]/60 border border-transparent'
                }`}
              >
                <span>{isSpanish ? 'Borradores' : 'Drafts'}</span>
                <span className={`text-[10px] font-mono ${draftCharacters.length > 0 ? 'text-[#ffb088] font-bold' : 'opacity-80'}`}>
                  ({draftCharacters.length})
                </span>
              </button>
            </div>

            {/* Character Cards Grid or Empty State */}
            {displayedCharacters.length === 0 ? (
              <div
                className="relative rounded-2xl border-2 border-[#8c672b]/60 p-8 sm:p-12 text-center shadow-2xl flex flex-col items-center justify-center gap-4 overflow-hidden"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(24, 15, 9, 0.94), rgba(16, 10, 6, 0.98)), url(./assets/backgrounds/bg_mahogany_table.jpg)',
                  backgroundColor: '#180e07',
                }}
              >
                <img
                  src="./assets/ui/logo_minimalist_mythweaver.png"
                  alt=""
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="w-24 h-24 object-contain opacity-75 drop-shadow-[0_4px_16px_rgba(255,200,80,0.4)]"
                />
                <div className="max-w-md space-y-1">
                  <h3
                    style={{ fontFamily: "'Cinzel Decorative', 'Cinzel', serif" }}
                    className="text-lg sm:text-xl font-black text-[#f5eedc] uppercase tracking-wider"
                  >
                    {isSpanish ? 'Tu Códice está Vacío' : 'Your Codex is Empty'}
                  </h3>
                  <p className="text-xs text-[#c4aa82] leading-relaxed">
                    {isSpanish
                      ? 'No tienes aventureros en esta categoría. Puedes forjar un nuevo personaje desde cero con el asistente de 9 pasos o importar una hoja en PDF o JSON.'
                      : 'You have no adventurers in this category. You can forge a new character from scratch with the 9-step wizard or import a sheet in PDF or JSON.'}
                  </p>
                </div>

                <div className="flex items-center gap-3 flex-wrap justify-center pt-2">
                  <button
                    type="button"
                    onClick={handleOpenNewCharacter}
                    style={{
                      backgroundImage: 'url(./assets/ui/btn_nav_active.png)',
                      backgroundSize: '100% 100%',
                      backgroundRepeat: 'no-repeat',
                      backgroundColor: 'transparent',
                    }}
                    className="flex items-center justify-center gap-2 px-5 h-10 text-xs font-fantasy font-extrabold text-[#2e1906] hover:brightness-110 active:scale-95 transition cursor-pointer select-none drop-shadow-[0_1px_2px_rgba(255,240,180,0.75)]"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                    <span>{isSpanish ? 'Crear Primer Personaje' : 'Create First Character'}</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Grid of Authentic Pathfinder Gothic Parchment Cards */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-[1480px] mx-auto mt-2">
                {displayedCharacters.map((char) => (
                  <PathfinderGothicCard
                    key={char.id}
                    char={char}
                    onOpenCustomSheet={handleOpenSheet}
                    onEditCharacter={handleOpenSheet}
                    onEditCharacterInCreator={handleEditInCreator}
                    onDeleteCharacter={handleDeleteCharacterRequest}
                    onUpdateHp={handleUpdateHp}
                    onOpenGrimoire={handleOpenGrimoire}
                    onUpdateCharacter={saveCharacter}
                    setLevelUpCharacter={setLevelUpCharacter}
                    handleExportPdf={handleExportPdf}
                    handleExportJson={exportSingleJson}
                    quickDamageId={quickDamageId}
                    setQuickDamageId={setQuickDamageId}
                    quickAmount={quickAmount}
                    setQuickAmount={setQuickAmount}
                    applyQuickAdjustment={applyQuickAdjustment}
                    handleToggleBarbarianRage={handleToggleBarbarianRage}
                    exportingCharId={exportingPdfId}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* ========================================================= */
          /* COMPENDIUM 5E & EQUIPMENT FORGE                           */
          /* ========================================================= */
          <div className="space-y-4">
            <React.Suspense fallback={<p role="status">Abriendo el compendio…</p>}>
            <CompendiumView
              customWeapons={customWeapons}
              customArmors={customArmors}
              onOpenEquipmentBuilder={(weapon, armor) => {
                setEditingWeapon(weapon || null);
                setEditingArmor(armor || null);
                setEquipmentBuilderOpen(true);
              }}
              onDeleteCustomWeapon={deleteCustomWeapon}
              onDeleteCustomArmor={deleteCustomArmor}
            />
            </React.Suspense>
          </div>
        )}
      </main>

      {/* ========================================================= */}
      {/* FOOTER & AUTHORSHIP DISCLAIMER                            */}
      {/* ========================================================= */}
      <footer className="w-full mt-auto py-6 px-4 text-center border-t border-[#4a3622]/50 bg-gradient-to-b from-[#140b06]/80 to-[#0a0503]/95 backdrop-blur-xs select-none relative z-10">
        <div className="max-w-4xl mx-auto space-y-1.5 font-serif">
          <p className="text-xs sm:text-sm font-fantasy tracking-wider text-[#dfbe7e] font-bold">
            MythWeaver: {isSpanish ? 'Forja de Héroes 5e & 5.5e' : 'Hero Forge 5e & 5.5e'} • {isSpanish ? 'Desarrollado por' : 'Developed by'}{' '}
            <a
              href="https://github.com/Windrush92"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ffd56b] hover:text-white underline decoration-[#8c672b] underline-offset-4 transition"
            >
              Windrush92 (Pablo Gómez)
            </a>
          </p>
          <p className="text-[10.5px] sm:text-[11px] text-[#9c8974] leading-relaxed max-w-2xl mx-auto">
            {isSpanish
              ? 'Compatible con D&D 5ª Edición (2014) y 5.5ª Edición (PHB 2024 / SRD 5.1). Proyecto independiente de código abierto, no oficial y no afiliado con Wizards of the Coast LLC.'
              : 'Compatible with D&D 5th Edition (2014) and 5.5th Edition (PHB 2024 / SRD 5.1). Independent open-source project, unofficial and not affiliated with Wizards of the Coast LLC.'}
          </p>
        </div>
      </footer>

      {/* ========================================================= */}
      {/* MODALS                                                    */}
      {/* ========================================================= */}

      {failure && (
        <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-4" style={{ zIndex: 2147483647 }} role="alertdialog" aria-modal="true" aria-label="Guardado bloqueado">
          <div className="rounded-xl max-w-lg p-6 space-y-4 border border-[#d6a759] bg-[#29170e]">
            <h2 className="font-bold text-xl text-[#ffdc97]">No se guardaron cambios</h2>
            <p>{failure.message}</p>
            {failure.raw != null && <button className="bg-[#f4c669] text-black px-4 py-2 font-bold rounded" onClick={() => downloadJson('mythweaver-recuperacion-' + Date.now(), failure.raw!)}>Descargar datos para recuperar</button>}
            <p className="text-sm">Guardá la descarga antes de volver a cargar la aplicación. Recargar descarta los cambios sin guardar.</p>
            <button className="underline mr-4" onClick={() => downloadCopy('previous')}>Copia anterior</button>
            <button className="underline mr-4" onClick={() => downloadCopy('original')}>Primera copia</button>
            <button className="underline" onClick={() => window.location.reload()}>Recargar</button>
            {notice && <p role="status">{notice}</p>}
          </div>
        </div>
      )}
      {pending > 0 && !failure && <div role="status" className="fixed bottom-2 right-2 bg-black text-white px-3 py-2 rounded" style={{ zIndex: 999999 }}>Guardando…</div>}

      <details className="mx-auto px-4 pb-5 text-sm text-[#ffda97]">
        <summary className="cursor-pointer">Copias de seguridad locales</summary>
        <p className="my-2">Antes de modificar una colección existente guardamos dos puntos de recuperación en este navegador. Conservá también una copia externa.</p>
        <button className="underline mr-5" onClick={exportCatalog}>Exportar catálogo de equipo (JSON)</button>
        <button className="underline mr-5" onClick={() => downloadCopy('previous')}>Antes del último cambio</button>
        <button className="underline" onClick={() => downloadCopy('original')}>Primera copia automática</button>
        {notice && <p role="status">{notice}</p>}
      </details>

      {/* 1. Character Creator 9-Step Modal (with Quebracho wood desk & clamped bookmarks) */}
      {characterCreatorModalOpen && (
        <CharacterCreatorModal
          campaignId="standalone"
          onClose={() => {
            setCharacterCreatorModalOpen(false);
            setCreatorEditingCharacter(null);
          }}
          onSave={(char) => {
            saveCharacter(char);
            setCharacterCreatorModalOpen(false);
            setCreatorEditingCharacter(null);
          }}
          onSaveDraft={(char) => {
            saveCharacter(char);
            setCharacterCreatorModalOpen(false);
            setCreatorEditingCharacter(null);
          }}
          initialCharacter={creatorEditingCharacter || undefined}
        />
      )}

      {/* 2. Interactive Character Sheet Modal */}
      {sheetActiveCharacter && (
        <CustomizableCharacterSheetModal
          character={sheetActiveCharacter}
          onClose={() => setSheetActiveCharacter(null)}
          onUpdateCharacter={(updated: Character) => {
            saveCharacter(updated);
            setSheetActiveCharacter(updated);
          }}
          onEditInCreator={(char: Character) => {
            setSheetActiveCharacter(null);
            handleEditInCreator(char);
          }}
        />
      )}

      {/* 3. Level Up Modal (Nv+1) */}
      {levelUpCharacter && (
        <LevelUpModal
          character={levelUpCharacter}
          onSave={(updated) => {
            saveCharacter(updated);
            setLevelUpCharacter(null);
          }}
          onClose={() => setLevelUpCharacter(null)}
        />
      )}

      {/* 4. Grimoire / Class Codex Modal */}
      {grimoireCharacter && (
        <GrimoireModal
          character={grimoireCharacter}
          onUpdateCharacter={(updated) => {
            saveCharacter(updated);
            setGrimoireCharacter(updated);
          }}
          onClose={() => setGrimoireCharacter(null)}
        />
      )}

      {/* 5. PDF Character Import Modal */}
      {pdfImportModalOpen && (
        <PdfCharacterImportModal
          campaignId="standalone"
          onClose={() => setPdfImportModalOpen(false)}
          onImportCharacter={async (imported: Character) => {
            if (!(await importCharacters([imported]))) return;
            setPdfImportModalOpen(false);
            setThemedAlert({
              isOpen: true,
              title: isSpanish ? 'Hoja Importada con Éxito' : 'Sheet Imported Successfully',
              subtitle: imported.name || (isSpanish ? 'Héroe desde PDF' : 'Hero from PDF'),
              type: 'success',
              message: isSpanish
                ? `¡${imported.name || 'El personaje'} ha sido reconstruido desde el PDF y guardado en tu navegador!`
                : `${imported.name || 'The character'} has been reconstructed from the PDF and saved in your browser!`,
            });
          }}
        />
      )}

      {/* 6. Equipment Builder Modal (Weapon & Armor Forge) */}
      {equipmentBuilderOpen && (
        <EquipmentBuilderModal
          isOpen={equipmentBuilderOpen}
          onClose={() => {
            setEquipmentBuilderOpen(false);
            setEditingWeapon(null);
            setEditingArmor(null);
          }}
          onSaveWeapon={(weapon) => {
            saveCustomWeapon(weapon);
            setEquipmentBuilderOpen(false);
            setEditingWeapon(null);
          }}
          onSaveArmor={(armor) => {
            saveCustomArmor(armor);
            setEquipmentBuilderOpen(false);
            setEditingArmor(null);
          }}
          initialWeapon={editingWeapon || undefined}
          initialArmor={editingArmor || undefined}
        />
      )}

      {/* 7. Themed Notification Alert Modal */}
      <ThemedNotificationModal
        isOpen={themedAlert.isOpen}
        onClose={() => setThemedAlert((prev) => ({ ...prev, isOpen: false }))}
        title={themedAlert.title}
        subtitle={themedAlert.subtitle}
        type={themedAlert.type}
        message={themedAlert.message}
      />

      {/* 10. Delete Confirmation Modal */}
      {deleteTargetCharacter && (
        <ThemedNotificationModal
          isOpen={!!deleteTargetCharacter}
          onClose={() => setDeleteTargetCharacter(null)}
          title={isSpanish ? '¿Eliminar Aventurero?' : 'Delete Adventurer?'}
          subtitle={deleteTargetCharacter.name}
          type="danger"
          message={isSpanish
            ? `¿Estás seguro de que deseas eliminar permanentemente a "${deleteTargetCharacter.name}"? Esta acción no se puede deshacer.`
            : `Are you sure you want to permanently delete "${deleteTargetCharacter.name}"? This action cannot be undone.`}
          confirmText={isSpanish ? 'Eliminar Definitivamente' : 'Delete Permanently'}
          cancelText={isSpanish ? 'Cancelar' : 'Cancel'}
          onConfirm={confirmDeleteCharacter}
        />
      )}
    </div>
  );
}
