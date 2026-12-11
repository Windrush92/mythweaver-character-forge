// Compendio Oficial de Especies D&D 5.5e (2024 Revised Rules) - Bilingüe
export interface SpeciesTrait2024 {
  name: string;
  nameEn?: string;
  desc: string;
  descEn?: string;
}

export interface Species2024LineageSpell {
  spellName: string;
  spellNameEn: string;
  minLevel: number;
}

export interface Species2024LineageOption {
  id: string;
  name: string;
  nameEn: string;
  summary: string;
  summaryEn: string;
  darkvisionOverride?: number;
  speedOverride?: string;
  damageResistance?: string;
  spells?: Species2024LineageSpell[];
}

export interface Species2024 {
  id: string;
  slug: string;
  name: string;
  nameEn: string;
  edition: '5.5e';
  description: string;
  descriptionEn?: string;
  size: string;
  sizeEn?: string;
  allowSizeChoice?: boolean;
  speed: string;
  darkvision: number;
  hpPerLevelBonus?: number;
  grantsExtraSkill?: boolean;
  grantsOriginFeat?: boolean;
  skillChoice?: {
    count: number;
    label: string;
    labelEn: string;
    options: string[];
  };
  spellcastingAbilityChoice?: ('int' | 'wis' | 'cha')[];
  baseSpells?: Species2024LineageSpell[];
  fixedSpellcastingAbility?: 'int' | 'wis' | 'cha';
  lineageTitle?: string;
  lineageTitleEn?: string;
  lineages?: Species2024LineageOption[];
  traits: SpeciesTrait2024[];
}

export const DND_2024_SPECIES: Species2024[] = [
  {
    "id": "species-2024-aasimar",
    "slug": "aasimar",
    "name": "Aasimar",
    "nameEn": "Aasimar",
    "edition": "5.5e",
    "description": "Los aasimar son mortales que llevan una chispa de los Planos Superiores en sus almas. Ya sea descendientes de un ser celestial o imbuidos de gracia divina, pueden avivar esa chispa para irradiar luz, sanar heridas y desatar furia sagrada.",
    "descriptionEn": "Aasimar are mortals who carry a spark of the Upper Planes within their souls. Whether descended from an angelic being or infused with celestial power, they can fan that spark to bring light, healing, and heavenly fury.",
    "size": "Mediano o Pequeño",
    "sizeEn": "Medium or Small",
    "speed": "30 pies (9m)",
    "darkvision": 60,
    "traits": [
      {
        "name": "Resistencia Celestial",
        "nameEn": "Celestial Resistance",
        "desc": "Tienes Resistencia al daño Necrótico y al daño Radiante.",
        "descEn": "You have Resistance to Necrotic damage and Radiant damage."
      },
      {
        "name": "Visión en la Oscuridad",
        "nameEn": "Darkvision",
        "desc": "Puedes ver en luz tenue hasta 60 pies como si fuera luz brillante, y en oscuridad como en luz tenue.",
        "descEn": "You have Darkvision with a range of 60 feet."
      },
      {
        "name": "Manos Sanadoras",
        "nameEn": "Healing Hands",
        "desc": "Como acción Mágica, tocas a una criatura y tiras tantos d4 como tu Bono de Competencia. La criatura recupera puntos de golpe iguales al total obtenido. Recuperas este uso tras un Descanso Largo.",
        "descEn": "As a Magic action, you touch a creature and roll a number of d4s equal to your Proficiency Bonus. The creature regains Hit Points equal to the total rolled. Recovers on Long Rest."
      },
      {
        "name": "Portador de Luz",
        "nameEn": "Light Bearer",
        "desc": "Conoces el truco Luz (Light). Tu aptitud mágica para este truco es Carisma.",
        "descEn": "You know the Light cantrip. Charisma is your spellcasting ability for it."
      },
      {
        "name": "Revelación Celestial",
        "nameEn": "Celestial Revelation",
        "desc": "A partir de nivel 3, puedes transformarte como Acción Adicional durante 1 minuto (Alas Celestiales para obtener Velocidad de Vuelo igual a tu Velocidad; Radiancia Interior para emitir luz brillante y dañar a enemigos a 10 pies; o Sudario Necrótico para asustar a enemigos a 10 pies). Una vez por turno al dañar con un ataque o conjuro mientras dura la transformación, infliges daño extra (Radiante o Necrótico según forma) igual a tu Bono de Competencia. Recuperas este poder tras un Descanso Largo.",
        "descEn": "At level 3, transform as a Bonus Action for 1 minute (Heavenly Wings: Fly Speed equal to your Speed; Inner Radiance: shed bright light and burn enemies within 10 ft; or Necrotic Shroud: frighten enemies within 10 ft). Once per turn when dealing damage with an attack or spell, deal extra damage equal to your Proficiency Bonus. Recovers on Long Rest."
      }
    ],
    "allowSizeChoice": true,
    "fixedSpellcastingAbility": "cha",
    "baseSpells": [
      {
        "spellName": "Luz",
        "spellNameEn": "Light",
        "minLevel": 1
      }
    ]
  },
  {
    "id": "species-2024-dragonborn",
    "slug": "dragonborn",
    "name": "Dracónido",
    "nameEn": "Dragonborn",
    "edition": "5.5e",
    "description": "Los dracónidos caminan con orgullo por un mundo que los saluda con temor o admiración. Modelados con la majestad de los dragones, portan en sus pulmones el aliento elemental de sus gloriosos antepasados.",
    "descriptionEn": "Dragonborn walk proudly through a world that greets them with fearful or admiring eyes. Shaped by dragon majesty, they carry the elemental breath of their draconic forebears.",
    "size": "Mediano",
    "sizeEn": "Medium",
    "speed": "30 pies (9m)",
    "darkvision": 60,
    "traits": [
      {
        "name": "Linaje Dracónico",
        "nameEn": "Draconic Ancestry",
        "desc": "Elige tu tipo de dragón (Negro, Azul, Latón, Bronce, Cobre, Oro, Verde, Rojo, Plata o Blanco), lo que determina el tipo de daño de tu aliento y tu resistencia elemental (Fuego, Frío, Relámpago, Ácido o Veneno).",
        "descEn": "Choose a dragon ancestor, determining your damage type and resistance (Fire, Cold, Lightning, Acid, or Poison)."
      },
      {
        "name": "Arma de Aliento",
        "nameEn": "Breath Weapon",
        "desc": "Al usar la acción de Atacar, puedes reemplazar uno de tus ataques por una exhalación en cono de 15 pies o línea de 30 pies. Cada criatura en el área realiza una tirada de salvación de Destreza (CD 8 + Mod. Constitución + Bono de Competencia), sufriendo 1d10 de daño (aumenta a 2d10 en nivel 5, 3d10 en nivel 11 y 4d10 en nivel 17) si falla, o la mitad de daño si tiene éxito. Usos por descanso largo: igual a tu Bono de Competencia.",
        "descEn": "When you take the Attack action, replace one attack with an elemental exhalation (15-ft Cone or 30-ft Line). Creatures make a Dexterity saving throw (DC 8 + CON mod + PB), taking 1d10 damage (2d10 at 5th, 3d10 at 11th, 4d10 at 17th) on a failed save, or half as much on a success. Uses equal to Proficiency Bonus per Long Rest."
      },
      {
        "name": "Resistencia al Daño",
        "nameEn": "Damage Resistance",
        "desc": "Tienes Resistencia al tipo de daño asociado con tu Linaje Dracónico.",
        "descEn": "You have Resistance to the damage type associated with your Draconic Ancestry."
      },
      {
        "name": "Visión en la Oscuridad",
        "nameEn": "Darkvision",
        "desc": "Visión en la oscuridad en un radio de 60 pies.",
        "descEn": "Darkvision with a range of 60 feet."
      },
      {
        "name": "Vuelo Dracónico (Nivel 5)",
        "nameEn": "Draconic Flight (Level 5)",
        "desc": "A partir de nivel 5, puedes manifestar alas espectrales como Acción Adicional durante 10 minutos, obteniendo una velocidad de vuelo igual a tu velocidad a pie. Recuperas este uso tras un Descanso Largo.",
        "descEn": "At level 5, sprout spectral wings as a Bonus Action for 10 minutes, gaining a fly speed equal to your speed. Recovers on Long Rest."
      }
    ],
    "lineageTitle": "Ascendencia Dracónica",
    "lineageTitleEn": "Draconic Ancestry",
    "lineages": [
      {
        "id": "black",
        "name": "Dragón Negro (Ácido)",
        "nameEn": "Black Dragon (Acid)",
        "summary": "Arma de aliento y resistencia al daño Ácido.",
        "summaryEn": "Acid Breath Weapon & Damage Resistance.",
        "damageResistance": "Ácido"
      },
      {
        "id": "blue",
        "name": "Dragón Azul (Relámpago)",
        "nameEn": "Blue Dragon (Lightning)",
        "summary": "Arma de aliento y resistencia al daño Relámpago.",
        "summaryEn": "Lightning Breath Weapon & Damage Resistance.",
        "damageResistance": "Relámpago"
      },
      {
        "id": "brass",
        "name": "Dragón de Latón (Fuego)",
        "nameEn": "Brass Dragon (Fire)",
        "summary": "Arma de aliento y resistencia al daño Fuego.",
        "summaryEn": "Fire Breath Weapon & Damage Resistance.",
        "damageResistance": "Fuego"
      },
      {
        "id": "bronze",
        "name": "Dragón de Bronce (Relámpago)",
        "nameEn": "Bronze Dragon (Lightning)",
        "summary": "Arma de aliento y resistencia al daño Relámpago.",
        "summaryEn": "Lightning Breath Weapon & Damage Resistance.",
        "damageResistance": "Relámpago"
      },
      {
        "id": "copper",
        "name": "Dragón de Cobre (Ácido)",
        "nameEn": "Copper Dragon (Acid)",
        "summary": "Arma de aliento y resistencia al daño Ácido.",
        "summaryEn": "Acid Breath Weapon & Damage Resistance.",
        "damageResistance": "Ácido"
      },
      {
        "id": "gold",
        "name": "Dragón Dorado (Fuego)",
        "nameEn": "Gold Dragon (Fire)",
        "summary": "Arma de aliento y resistencia al daño Fuego.",
        "summaryEn": "Fire Breath Weapon & Damage Resistance.",
        "damageResistance": "Fuego"
      },
      {
        "id": "green",
        "name": "Dragón Verde (Veneno)",
        "nameEn": "Green Dragon (Poison)",
        "summary": "Arma de aliento y resistencia al daño Veneno.",
        "summaryEn": "Poison Breath Weapon & Damage Resistance.",
        "damageResistance": "Veneno"
      },
      {
        "id": "red",
        "name": "Dragón Rojo (Fuego)",
        "nameEn": "Red Dragon (Fire)",
        "summary": "Arma de aliento y resistencia al daño Fuego.",
        "summaryEn": "Fire Breath Weapon & Damage Resistance.",
        "damageResistance": "Fuego"
      },
      {
        "id": "silver",
        "name": "Dragón Plateado (Frío)",
        "nameEn": "Silver Dragon (Cold)",
        "summary": "Arma de aliento y resistencia al daño Frío.",
        "summaryEn": "Cold Breath Weapon & Damage Resistance.",
        "damageResistance": "Frío"
      },
      {
        "id": "white",
        "name": "Dragón Blanco (Frío)",
        "nameEn": "White Dragon (Cold)",
        "summary": "Arma de aliento y resistencia al daño Frío.",
        "summaryEn": "Cold Breath Weapon & Damage Resistance.",
        "damageResistance": "Frío"
      }
    ]
  },
  {
    "id": "species-2024-dwarf",
    "slug": "dwarf",
    "name": "Enano",
    "nameEn": "Dwarf",
    "edition": "5.5e",
    "description": "Forjados en la roca y la piedra de las profundidades del mundo, los enanos son conocidos por su resiliencia inquebrantable, su maestría en la herrería y su inagotable perseverancia ante cualquier adversidad.",
    "descriptionEn": "Forged from bedrock in ancient deep halls, dwarves are renowned for their stoic resilience, unparalleled craftsmanship, and stubborn determination in the face of doom.",
    "size": "Mediano",
    "sizeEn": "Medium",
    "speed": "30 pies (9m)",
    "darkvision": 120,
    "traits": [
      {
        "name": "Visión en la Oscuridad Superior",
        "nameEn": "Superior Darkvision",
        "desc": "Puedes ver en la oscuridad hasta un radio de 120 pies.",
        "descEn": "You have Darkvision with a range of 120 feet."
      },
      {
        "name": "Resiliencia Enana",
        "nameEn": "Dwarven Resilience",
        "desc": "Tienes Resistencia al daño por Veneno y Ventaja en tiradas de salvación para evitar o terminar la condición Envenenado.",
        "descEn": "You have Resistance to Poison damage and Advantage on saving throws against Poison."
      },
      {
        "name": "Dureza Enana",
        "nameEn": "Dwarven Toughness",
        "desc": "Tu máximo de Puntos de Golpe aumenta en 1, y aumenta en 1 punto adicional cada vez que subes de nivel.",
        "descEn": "Your Hit Point maximum increases by 1, and increases by 1 each time you gain a level."
      },
      {
        "name": "Afinidad con la Piedra",
        "nameEn": "Stonecunning",
        "desc": "Como Acción Adicional mientras tocas piedra natural o trabajada, ganas Visión Temblorosa (Tremorsense) hasta 60 pies durante 10 minutos. Puedes usar este rasgo tantas veces como tu Bono de Competencia por Descanso Largo.",
        "descEn": "As a Bonus Action while touching natural or worked stone, gain Tremorsense up to 60 feet for 10 minutes. Uses equal to Proficiency Bonus per Long Rest."
      }
    ],
    "hpPerLevelBonus": 1
  },
  {
    "id": "species-2024-elf",
    "slug": "elf",
    "name": "Elfo",
    "nameEn": "Elf",
    "edition": "5.5e",
    "description": "Seres de elegancia atemporal y gracia feérica nacidos de los bosques antiguos, los reinos estelares y el inframundo, los elfos viven vidas centenarias contemplando la belleza y la magia del cosmos.",
    "descriptionEn": "Beings of timeless elegance and fey grace born from ancient woodlands, stellar realms, and the underworld, elves live centuries pursuing mastery in art, magic, and martial discipline.",
    "size": "Mediano",
    "sizeEn": "Medium",
    "speed": "30 pies (9m)",
    "darkvision": 60,
    "traits": [
      {
        "name": "Linaje Élfico",
        "nameEn": "Elven Lineage",
        "desc": "Elige tu linaje: Drow (Visión en la Oscuridad 120 pies, truco Luces Danzantes a nvl 1, Fuego Feérico a nvl 3, Oscuridad a nvl 5), Alto Elfo (truco Prestidigitación a nvl 1 intercambiable por otro truco de Mago en Descanso Largo, Detectar Magia a nvl 3, Paso Brumoso a nvl 5) o Elfo de los Bosques (Velocidad de 35 pies, truco Saber Druídico a nvl 1, Zancada Prodigiosa a nvl 3, Pasar sin Rastro a nvl 5).",
        "descEn": "Choose Drow (Darkvision 120 ft; Dancing Lights at 1st, Faerie Fire at 3rd, Darkness at 5th), High Elf (Prestidigitation at 1st swappable for another Wizard cantrip on Long Rest; Detect Magic at 3rd, Misty Step at 5th), or Wood Elf (Speed 35 ft; Druidcraft at 1st, Longstrider at 3rd, Pass without Trace at 5th)."
      },
      {
        "name": "Linaje Feérico",
        "nameEn": "Fey Ancestry",
        "desc": "Tienes Ventaja en tiradas de salvación para evitar o terminar la condición Hechizado (Charmed).",
        "descEn": "You have Advantage on saving throws to avoid or end the Charmed condition."
      },
      {
        "name": "Sentidos Agudos",
        "nameEn": "Keen Senses",
        "desc": "Obtienes competencia en una habilidad a tu elección entre Perspicacia, Percepción o Supervivencia.",
        "descEn": "You have proficiency in your choice of Insight, Perception, or Survival."
      },
      {
        "name": "Trance",
        "nameEn": "Trance",
        "desc": "No necesitas dormir y la magia no te puede dormir. Puedes completar un descanso largo en tan solo 4 horas de meditación.",
        "descEn": "You don't need sleep and cannot be put to sleep by magic. Complete a Long Rest in 4 hours of meditation."
      }
    ],
    "skillChoice": {
      "count": 1,
      "label": "Sentidos Agudos (elige 1 habilidad)",
      "labelEn": "Keen Senses (choose 1 skill)",
      "options": [
        "Perspicacia",
        "Percepción",
        "Supervivencia"
      ]
    },
    "spellcastingAbilityChoice": [
      "int",
      "wis",
      "cha"
    ],
    "lineageTitle": "Linaje Élfico",
    "lineageTitleEn": "Elven Lineage",
    "lineages": [
      {
        "id": "drow",
        "name": "Drow",
        "nameEn": "Drow",
        "summary": "Visión en la Oscuridad 120 pies + Luces Danzantes (nv 1), Fuego Feérico (nv 3), Oscuridad (nv 5).",
        "summaryEn": "Darkvision 120 ft + Dancing Lights (lv 1), Faerie Fire (lv 3), Darkness (lv 5).",
        "darkvisionOverride": 120,
        "spells": [
          {
            "spellName": "Luces Danzantes",
            "spellNameEn": "Dancing Lights",
            "minLevel": 1
          },
          {
            "spellName": "Fuego Feérico",
            "spellNameEn": "Faerie Fire",
            "minLevel": 3
          },
          {
            "spellName": "Oscuridad",
            "spellNameEn": "Darkness",
            "minLevel": 5
          }
        ]
      },
      {
        "id": "high-elf",
        "name": "Alto Elfo",
        "nameEn": "High Elf",
        "summary": "Prestidigitación (nv 1, cambiable por otro truco de Mago en Descanso Largo), Detectar Magia (nv 3), Paso Brumoso (nv 5).",
        "summaryEn": "Prestidigitation (lv 1, swappable with Wizard cantrip on Long Rest), Detect Magic (lv 3), Misty Step (lv 5).",
        "spells": [
          {
            "spellName": "Prestidigitación",
            "spellNameEn": "Prestidigitation",
            "minLevel": 1
          },
          {
            "spellName": "Detectar Magia",
            "spellNameEn": "Detect Magic",
            "minLevel": 3
          },
          {
            "spellName": "Paso Brumoso",
            "spellNameEn": "Misty Step",
            "minLevel": 5
          }
        ]
      },
      {
        "id": "wood-elf",
        "name": "Elfo de los Bosques",
        "nameEn": "Wood Elf",
        "summary": "Velocidad 35 pies + Saber Druídico (nv 1), Zancada Prodigiosa (nv 3), Pasar sin Rastro (nv 5).",
        "summaryEn": "Speed 35 ft + Druidcraft (lv 1), Longstrider (lv 3), Pass without Trace (lv 5).",
        "speedOverride": "35 pies (10.5m)",
        "spells": [
          {
            "spellName": "Saber Druídico",
            "spellNameEn": "Druidcraft",
            "minLevel": 1
          },
          {
            "spellName": "Zancada Prodigiosa",
            "spellNameEn": "Longstrider",
            "minLevel": 3
          },
          {
            "spellName": "Pasar sin Rastro",
            "spellNameEn": "Pass without Trace",
            "minLevel": 5
          }
        ]
      }
    ]
  },
  {
    "id": "species-2024-gnome",
    "slug": "gnome",
    "name": "Gnomo",
    "nameEn": "Gnome",
    "edition": "5.5e",
    "description": "Curiosos, ingeniosos y rebosantes de entusiasmo, los gnomos son exploradores natos de los secretos arcanos y las maravillas mecánicas del multiverso.",
    "descriptionEn": "Curious, inventive, and brimming with boundless enthusiasm, gnomes are natural explorers of arcane mysteries and mechanical marvels throughout the multiverse.",
    "size": "Pequeño",
    "sizeEn": "Small",
    "speed": "30 pies (9m)",
    "darkvision": 60,
    "traits": [
      {
        "name": "Astucia Gnómica",
        "nameEn": "Gnomish Cunning",
        "desc": "Tienes Ventaja en todas las tiradas de salvación de Inteligencia, Sabiduría y Carisma.",
        "descEn": "You have Advantage on all Intelligence, Wisdom, and Charisma saving throws."
      },
      {
        "name": "Visión en la Oscuridad",
        "nameEn": "Darkvision",
        "desc": "Visión en la oscuridad hasta 60 pies.",
        "descEn": "Darkvision with a range of 60 feet."
      },
      {
        "name": "Linaje Gnómico",
        "nameEn": "Gnomish Lineage",
        "desc": "Elige entre Gnomo de los Bosques (truco Ilusión Menor y conjuro Hablar con los Animales siempre preparado con usos gratis iguales a tu Bono de Competencia por Descanso Largo) o Gnomo de las Rocas (trucos Remendar y Prestidigitación; además puedes invertir 10 minutos para crear hasta 3 mecanismos Diminutos con CA 5, 1 PG que replican efectos de Prestidigitación durante 8 horas y se activan como Acción Adicional al tocarlos).",
        "descEn": "Choose Forest Gnome (Minor Illusion cantrip and Speak with Animals always prepared with PB free casts per Long Rest) or Rock Gnome (Mending and Prestidigitation cantrips; spend 10 minutes to craft up to 3 Tiny AC 5 / 1 HP clockwork devices lasting 8 hours that activate via Bonus Action touch)."
      }
    ],
    "spellcastingAbilityChoice": [
      "int",
      "wis",
      "cha"
    ],
    "lineageTitle": "Linaje Gnómico",
    "lineageTitleEn": "Gnomish Lineage",
    "lineages": [
      {
        "id": "forest-gnome",
        "name": "Gnomo de los Bosques",
        "nameEn": "Forest Gnome",
        "summary": "Aprendes Ilusión Menor y siempre tienes preparado Hablar con los Animales (lanzable = Bono de Comp. veces/DL sin espacio).",
        "summaryEn": "Know Minor Illusion + Speak with Animals always prepared (PB free uses per Long Rest).",
        "spells": [
          {
            "spellName": "Ilusión Menor",
            "spellNameEn": "Minor Illusion",
            "minLevel": 1
          },
          {
            "spellName": "Hablar con los Animales",
            "spellNameEn": "Speak with Animals",
            "minLevel": 1
          }
        ]
      },
      {
        "id": "rock-gnome",
        "name": "Gnomo de las Rocas",
        "nameEn": "Rock Gnome",
        "summary": "Aprendes Remendar y Prestidigitación; fabricas pequeños mecanismos de relojería mágicos.",
        "summaryEn": "Know Mending & Prestidigitation + create Tiny clockwork devices.",
        "spells": [
          {
            "spellName": "Remendar",
            "spellNameEn": "Mending",
            "minLevel": 1
          },
          {
            "spellName": "Prestidigitación",
            "spellNameEn": "Prestidigitation",
            "minLevel": 1
          }
        ]
      }
    ]
  },
  {
    "id": "species-2024-goliath",
    "slug": "goliath",
    "name": "Goliat",
    "nameEn": "Goliath",
    "edition": "5.5e",
    "description": "Titanes de estatura colosal descendientes de los gigantes primordiales de las cumbres más altas, los goliat poseen una fuerza descomunal y la furia de los elementos grabada en sus venas.",
    "descriptionEn": "Towering titans descended from primordial mountain giants, goliaths possess immense strength and elemental fury etched into their very veins.",
    "size": "Mediano",
    "sizeEn": "Medium",
    "speed": "35 pies (10.5m)",
    "darkvision": 0,
    "traits": [
      {
        "name": "Ascendencia Gigante",
        "nameEn": "Giant Ancestry",
        "desc": "Ganas un poder sobrenatural según tu linaje de gigante (Nube: Acción Adicional teletransporte 30 pies; Fuego: +1d10 daño fuego adicional al impactar; Escarcha: +1d6 frío y -10 pies velocidad; Colina: derribar objetivo Grande o menor; Piedra: Reacción reduce daño recibido en 1d12 + CON; Tormenta: Reacción 1d8 daño trueno al ser dañado por una criatura a 60 pies). Usos iguales a tu Bono de Competencia por Descanso Largo.",
        "descEn": "Gain a supernatural boon from your giant heritage (Cloud: Bonus Action 30-ft teleport; Fire: +1d10 Fire on hit; Frost: +1d6 Cold and -10 ft speed; Hill: knock Large or smaller target Prone; Stone: Reaction reduce damage by 1d12 + CON; Storm: Reaction deal 1d8 Thunder back within 60 ft). Uses equal to Proficiency Bonus per Long Rest."
      },
      {
        "name": "Forma Colosal (Nivel 5)",
        "nameEn": "Large Form (Level 5)",
        "desc": "A partir de nivel 5, como Acción Adicional puedes cambiar tu tamaño a Grande (Large) durante 10 minutos. Ganas Ventaja en pruebas de Fuerza y tu velocidad aumenta en 10 pies. Recuperas este uso tras un Descanso Largo.",
        "descEn": "At level 5, become Large size as a Bonus Action for 10 minutes (+10 ft speed, Advantage on Strength checks)."
      },
      {
        "name": "Complexión Poderosa",
        "nameEn": "Powerful Build",
        "desc": "Tienes Ventaja en pruebas para evitar o escapar de la condición Agarrado (Grappled), y tu capacidad de carga se cuenta como si fueras una criatura de tamaño Grande.",
        "descEn": "Advantage to escape grapples, and carrying capacity is counted as one size larger."
      }
    ],
    "lineageTitle": "Ascendencia Gigante",
    "lineageTitleEn": "Giant Ancestry",
    "lineages": [
      {
        "id": "cloud",
        "name": "Salto de las Nubes (Gigante de las Nubes)",
        "nameEn": "Cloud's Jaunt (Cloud Giant)",
        "summary": "Acción Adicional: teletransporte mágico de hasta 30 pies.",
        "summaryEn": "Bonus Action: magically teleport up to 30 ft."
      },
      {
        "id": "fire",
        "name": "Ardor del Fuego (Gigante de Fuego)",
        "nameEn": "Fire's Burn (Fire Giant)",
        "summary": "Al impactar con un ataque, añades +1d10 de daño por Fuego.",
        "summaryEn": "On attack hit, deal an extra 1d10 Fire damage."
      },
      {
        "id": "frost",
        "name": "Escalofrío Glacial (Gigante de Escarcha)",
        "nameEn": "Frost's Chill (Frost Giant)",
        "summary": "Al impactar con un ataque, añades +1d6 Frío y reduces su Velocidad en 10 pies.",
        "summaryEn": "On attack hit, deal +1d6 Cold and reduce Speed by 10 ft."
      },
      {
        "id": "hill",
        "name": "Tumbada de las Colinas (Gigante de las Colinas)",
        "nameEn": "Hill's Tumble (Hill Giant)",
        "summary": "Al impactar a una criatura Grande o menor, la dejas Derribada (Prone).",
        "summaryEn": "On hit against Large or smaller, knock target Prone."
      },
      {
        "id": "stone",
        "name": "Entereza de la Piedra (Gigante de Piedra)",
        "nameEn": "Stone's Endurance (Stone Giant)",
        "summary": "Reacción al recibir daño: reduces el daño en 1d12 + mod. de Constitución.",
        "summaryEn": "Reaction when damaged: reduce damage by 1d12 + CON mod."
      },
      {
        "id": "storm",
        "name": "Trueno de la Tormenta (Gigante de las Tormentas)",
        "nameEn": "Storm's Thunder (Storm Giant)",
        "summary": "Reacción al ser dañado a 60 pies: devuelves 1d8 de daño de Trueno.",
        "summaryEn": "Reaction when damaged within 60 ft: deal 1d8 Thunder damage back."
      }
    ]
  },
  {
    "id": "species-2024-halfling",
    "slug": "halfling",
    "name": "Mediano",
    "nameEn": "Halfling",
    "edition": "5.5e",
    "description": "Amantes del hogar, la buena comida y la camaradería, los medianos ocultan tras su pequeña estatura un coraje insospechado, una suerte legendaria y una agilidad incomparable.",
    "descriptionEn": "Fond of good food, hearth, and companionship, halflings hide behind their small stature unmatched bravery, legendary good fortune, and uncanny stealth.",
    "size": "Pequeño",
    "sizeEn": "Small",
    "speed": "30 pies (9m)",
    "darkvision": 0,
    "traits": [
      {
        "name": "Afortunado",
        "nameEn": "Lucky",
        "desc": "Cuando obtienes un 1 natural en una tirada de ataque, prueba de característica o tirada de salvación con un d20, puedes volver a tirar el dado y debes usar el nuevo resultado.",
        "descEn": "When you roll a 1 on a d20 test, you can reroll the die and must use the new roll."
      },
      {
        "name": "Valiente",
        "nameEn": "Brave",
        "desc": "Tienes Ventaja en tiradas de salvación para evitar o terminar la condición Asustado (Frightened).",
        "descEn": "You have Advantage on saving throws against being Frightened."
      },
      {
        "name": "Agilidad Mediana",
        "nameEn": "Halfling Nimbleness",
        "desc": "Puedes moverte a través del espacio de cualquier criatura que sea de un tamaño mayor que el tuyo.",
        "descEn": "You can move through the space of any creature that is a size larger than you."
      },
      {
        "name": "Sigilo Natural",
        "nameEn": "Naturally Stealthy",
        "desc": "Puedes intentar esconderte incluso cuando solo estás tapado por una criatura que sea al menos de un tamaño mayor que tú.",
        "descEn": "You can attempt to hide even when obscured only by a creature at least one size larger than you."
      }
    ]
  },
  {
    "id": "species-2024-human",
    "slug": "human",
    "name": "Humano",
    "nameEn": "Human",
    "edition": "5.5e",
    "description": "La especie más ambiciosa, adaptable y diversa del multiverso. Su determinación tenaz y capacidad de sobreponerse a cualquier límite los convierte en pioneros legendarios.",
    "descriptionEn": "The most ambitious, versatile, and adaptable mortals in the cosmos, humans excel at defying impossible odds through sheer ingenuity and tenacity.",
    "size": "Mediano o Pequeño",
    "sizeEn": "Medium or Small",
    "speed": "30 pies (9m)",
    "darkvision": 0,
    "traits": [
      {
        "name": "Ingenioso (Inspiración Heroica)",
        "nameEn": "Resourceful",
        "desc": "Ganas Inspiración Heroica cada vez que terminas un Descanso Largo. Puedes usarla para volver a tirar cualquier dado de d20.",
        "descEn": "You gain Heroic Inspiration whenever you finish a Long Rest."
      },
      {
        "name": "Competencia Hábil",
        "nameEn": "Skillful",
        "desc": "Ganas competencia en una habilidad a tu elección.",
        "descEn": "You gain proficiency in one skill of your choice."
      },
      {
        "name": "Versátil (Dote de Origen Extra)",
        "nameEn": "Versatile",
        "desc": "Ganas una Dote de Origen adicional a tu elección (además de la otorgada por tu Trasfondo).",
        "descEn": "You gain one additional Origin Feat of your choice."
      }
    ],
    "allowSizeChoice": true,
    "grantsExtraSkill": true,
    "grantsOriginFeat": true
  },
  {
    "id": "species-2024-orc",
    "slug": "orc",
    "name": "Orco",
    "nameEn": "Orc",
    "edition": "5.5e",
    "description": "Bendecidos con una vitalidad feroz y una fuerza indómita, los orcos son guerreros de convicciones apasionadas que protegen a su clan y a sus aliados hasta el último aliento.",
    "descriptionEn": "Blessed with fierce vitality and untamable strength, orcs are passionate survivors and steadfast defenders of their kin and companions.",
    "size": "Mediano",
    "sizeEn": "Medium",
    "speed": "30 pies (9m)",
    "darkvision": 120,
    "traits": [
      {
        "name": "Subidón de Adrenalina",
        "nameEn": "Adrenaline Rush",
        "desc": "Como Acción Adicional, puedes realizar la acción de Correr (Dash). Cuando lo haces, ganas Puntos de Golpe Temporales iguales a tu Bono de Competencia. Usos iguales a tu Bono de Competencia; recuperas todos los usos gastados tras un Descanso Corto o Largo.",
        "descEn": "Dash as a Bonus Action and gain Temporary Hit Points equal to your Proficiency Bonus. Uses equal to PB; regain all expended uses on a Short or Long Rest."
      },
      {
        "name": "Visión en la Oscuridad Superior",
        "nameEn": "Superior Darkvision",
        "desc": "Visión en la oscuridad hasta 120 pies.",
        "descEn": "Darkvision with a range of 120 feet."
      },
      {
        "name": "Resistencia Incansable",
        "nameEn": "Relentless Endurance",
        "desc": "Cuando tus puntos de golpe se reducen a 0 pero no mueres directamente, puedes quedarte a 1 punto de golpe en su lugar. Recuperas este uso tras un Descanso Largo.",
        "descEn": "When reduced to 0 HP but not killed outright, you drop to 1 HP instead. Recovers on Long Rest."
      }
    ]
  },
  {
    "id": "species-2024-tiefling",
    "slug": "tiefling",
    "name": "Tiflin",
    "nameEn": "Tiefling",
    "edition": "5.5e",
    "description": "Portadores de una herencia ligada a los Planos Inferiores, los tiflin poseen cuernos, colas y un magnetismo misterioso, dominando magias oscuras de linajes infernales, abisales o ctónicos.",
    "descriptionEn": "Bearers of a legacy tied to the Lower Planes, tieflings wield horns, tails, and an otherworldly aura, channeling dark magic from infernal, abyssal, or chthonic origins.",
    "size": "Mediano o Pequeño",
    "sizeEn": "Medium or Small",
    "speed": "30 pies (9m)",
    "darkvision": 60,
    "traits": [
      {
        "name": "Legado Fiéndico",
        "nameEn": "Fiendish Legacy",
        "desc": "Elige tu legado (aptitud mágica INT, SAB o CAR a tu elección): Abisal (Resistencia a Veneno; Rociada Venenosa a nvl 1, Rayo de Enfermedad a nvl 3, Retener Persona a nvl 5), Ctónico (Resistencia a Necrótico; Toque Helado a nvl 1, Falsa Vida a nvl 3, Rayo de Debilitamiento a nvl 5) o Infernal (Resistencia a Fuego; Saeta de Fuego a nvl 1, Reprensión Infernal a nvl 3, Oscuridad a nvl 5).",
        "descEn": "Choose Abyssal (Poison), Chthonic (Necrotic), or Infernal (Fire) legacy (INT, WIS, or CHA spellcasting ability), gaining associated resistance and spells."
      },
      {
        "name": "Visión en la Oscuridad",
        "nameEn": "Darkvision",
        "desc": "Visión en la oscuridad hasta 60 pies.",
        "descEn": "Darkvision with a range of 60 feet."
      },
      {
        "name": "Presencia Sobrenatural",
        "nameEn": "Otherworldly Presence",
        "desc": "Conoces el truco Taumaturgia (Thaumaturgy). Usa la misma aptitud mágica (INT, SAB o CAR) que hayas elegido para tu Legado Fiéndico.",
        "descEn": "You know the Thaumaturgy cantrip, using the same spellcasting ability (INT, WIS, or CHA) chosen for your Fiendish Legacy."
      }
    ],
    "allowSizeChoice": true,
    "spellcastingAbilityChoice": [
      "int",
      "wis",
      "cha"
    ],
    "baseSpells": [
      {
        "spellName": "Taumaturgia",
        "spellNameEn": "Thaumaturgy",
        "minLevel": 1
      }
    ],
    "lineageTitle": "Legado Fiéndico",
    "lineageTitleEn": "Fiendish Legacy",
    "lineages": [
      {
        "id": "abyssal",
        "name": "Abisal (Caos Demoníaco)",
        "nameEn": "Abyssal",
        "summary": "Resistencia al Veneno + Rociada Venenosa (nv 1), Rayo de Enfermedad (nv 3), Retener Persona (nv 5).",
        "summaryEn": "Poison Resistance + Poison Spray (lv 1), Ray of Sickness (lv 3), Hold Person (lv 5).",
        "damageResistance": "Veneno",
        "spells": [
          {
            "spellName": "Rociada Venenosa",
            "spellNameEn": "Poison Spray",
            "minLevel": 1
          },
          {
            "spellName": "Rayo de Enfermedad",
            "spellNameEn": "Ray of Sickness",
            "minLevel": 3
          },
          {
            "spellName": "Retener Persona",
            "spellNameEn": "Hold Person",
            "minLevel": 5
          }
        ]
      },
      {
        "id": "chthonic",
        "name": "Ctónico (Hades / Sombras)",
        "nameEn": "Chthonic",
        "summary": "Resistencia al daño Necrótico + Toque Helado (nv 1), Falsa Vida (nv 3), Rayo de Debilitamiento (nv 5).",
        "summaryEn": "Necrotic Resistance + Chill Touch (lv 1), False Life (lv 3), Ray of Enfeeblement (lv 5).",
        "damageResistance": "Necrótico",
        "spells": [
          {
            "spellName": "Toque Helado",
            "spellNameEn": "Chill Touch",
            "minLevel": 1
          },
          {
            "spellName": "Falsa Vida",
            "spellNameEn": "False Life",
            "minLevel": 3
          },
          {
            "spellName": "Rayo de Debilitamiento",
            "spellNameEn": "Ray of Enfeeblement",
            "minLevel": 5
          }
        ]
      },
      {
        "id": "infernal",
        "name": "Infernal (Nueve Infiernos)",
        "nameEn": "Infernal",
        "summary": "Resistencia al Fuego + Saeta de Fuego (nv 1), Reprensión Infernal (nv 3), Oscuridad (nv 5).",
        "summaryEn": "Fire Resistance + Fire Bolt (lv 1), Hellish Rebuke (lv 3), Darkness (lv 5).",
        "damageResistance": "Fuego",
        "spells": [
          {
            "spellName": "Saeta de Fuego",
            "spellNameEn": "Fire Bolt",
            "minLevel": 1
          },
          {
            "spellName": "Reprensión Infernal",
            "spellNameEn": "Hellish Rebuke",
            "minLevel": 3
          },
          {
            "spellName": "Oscuridad",
            "spellNameEn": "Darkness",
            "minLevel": 5
          }
        ]
      }
    ]
  }
];
