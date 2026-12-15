import { OFFICIAL_5E_CONDITIONS, OFFICIAL_5E_TACTICAL_RULES } from './conditionsRulesData';
import type { Character } from '../types';

// Summaries for the playable quick reference. 2014 and 2024 use separate
// mechanics even when the condition has the same Spanish display name.
const changes: Record<string, [string, ...string[]]> = {
  agotamiento: [
    'Se acumula por niveles. A nivel 6 el personaje muere.',
    'Restá 2 por nivel al resultado de cada prueba de d20, incluidos ataques y salvaciones.',
    'La velocidad baja 5 pies por nivel, sin valores negativos. Un descanso largo reduce el agotamiento en uno.',
  ],
  agarrado: [
    'Velocidad 0. Atacar a alguien distinto de quien te agarra tiene desventaja.',
    'Arrastrarte cuesta un pie adicional por pie recorrido salvo si sos diminuto o al menos dos categorías más pequeño.',
    'Usá una acción para intentar escapar con Atletismo o Acrobacias contra la CD del agarre. El agarre también termina si te sueltan, si quien te sujeta queda incapacitado o si quedan fuera de alcance.',
  ],
  incapacitado: [
    'No podés actuar, usar acciones adicionales, reaccionar ni hablar.',
    'La concentración termina. Si tirás iniciativa en este estado, lo hacés con desventaja.',
  ],
  invisible: [
    'Ventaja al tirar iniciativa. Tu equipo también queda oculto.',
    'No te afectan efectos que exijan verte salvo que su creador pueda hacerlo.',
    'Tenés ventaja al atacar y los ataques contra vos tienen desventaja, salvo frente a quien pueda verte.',
  ],
  aturdido: [
    'Quedás incapacitado. Esta condición por sí sola no anula tu velocidad.',
    'Fallás automáticamente las salvaciones de Fuerza y Destreza. Los ataques contra vos tienen ventaja.',
  ],
  petrificado: [
    'Te convertís en materia inerte con tu equipo no mágico. Tu peso se multiplica por diez y dejás de envejecer.',
    'Quedás incapacitado con velocidad 0. Fallás las salvaciones de Fuerza y Destreza. Los ataques contra vos tienen ventaja.',
    'Resistís todo daño y sos inmune a la condición Envenenado.',
  ],
  paralizado: [
    'Quedás incapacitado con velocidad 0. Fallás las salvaciones de Fuerza y Destreza.',
    'Los ataques contra vos tienen ventaja. Los impactos desde 5 pies o menos son críticos.',
  ],
  inconsciente: [
    'Quedás incapacitado y derribado, soltás lo que sostenías y no percibís el entorno.',
    'Tu velocidad es 0 y fallás las salvaciones de Fuerza y Destreza. Al despertar seguís derribado.',
    'Los ataques contra vos tienen ventaja. Los impactos desde 5 pies o menos son críticos.',
  ],
};

export function conditionsFor(edition: Character['edition']) {
  return OFFICIAL_5E_CONDITIONS.map(c => {
    if (edition === '5.5e' && changes[c.id]) {
      const [summary, ...effects] = changes[c.id];
      return { ...c, summary, effects };
    }
    return c.id === 'agotamiento' ? { ...c, effects: c.effects.filter(line => !line.includes('PHB 2024')) } : c;
  });
}

export function tacticsFor(edition: Character['edition']) {
  if (edition !== '5.5e') return OFFICIAL_5E_TACTICAL_RULES;
  return OFFICIAL_5E_TACTICAL_RULES.map(r => {
    if (r.id === 'descansos') return { ...r, details: [
      'Corto · Una hora de reposo. Podés gastar cero o más dados. Cada uno cura al menos 1 PG tras aplicar Constitución.',
      'Largo · Comenzá con al menos 1 PG. Dura ocho horas o más, incluidas seis de sueño. Después de terminarlo esperá 16 horas antes de iniciar otro.',
      'Recuperás PG, dados gastados, máximos de PG y atributos reducidos. El agotamiento baja un nivel.',
      'Tirar iniciativa, recibir daño o lanzar un conjuro que no sea truco interrumpe el descanso. Una hora de esfuerzo físico también interrumpe el largo. Para retomarlo sumá una hora por interrupción.',
    ] };
    if (r.id === 'concentracion') return { ...r, details: [
      'Concentrarte en otro efecto, quedar incapacitado o morir termina la concentración.',
      'Ante cada fuente de daño hacé una salvación de Constitución. La CD es la mitad del daño redondeada hacia abajo, con mínimo 10 y máximo 30.',
    ] };
    if (r.id === 'acciones-combate') return { ...r, details: [
      'Atacar, Correr, Destrabarse, Esquivar, Ayudar y Preparar son acciones distintas. Esquivar requiere poder ver al atacante para imponer desventaja y deja de funcionar si estás incapacitado o con velocidad 0.',
      'Magia permite lanzar conjuros o activar efectos que pidan esta acción. En un turno solo podés gastar un espacio para lanzar conjuros.',
      'Buscar usa Sabiduría. Estudiar usa Inteligencia. También podés Influir, Utilizar un objeto o Esconderte si reunís las condiciones.',
      'La sorpresa impone desventaja al tirar iniciativa.',
    ] };
    return r;
  });
}
