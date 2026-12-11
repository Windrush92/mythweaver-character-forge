// Rasgos Oficiales de Clase (1-20) y Subclases (52 Arquetipos) para D&D 5.5e (Player's Handbook 2024 / Eberron 2024)
// Texto completo en español sin abreviaturas ni puntos suspensivos.

export interface ClassFeature2024Entry {
  level: number;
  name: string;
  desc: string;
}

export const CLASS_FEATURES_2024_BY_ID: Record<string, ClassFeature2024Entry[]> = {
  barbaro: [
    {
      level: 1,
      name: 'Furia (Rage)',
      desc: 'Como Acción Adicional entras en Furia durante hasta 10 minutos (recuperas 1 uso en descanso corto y todos en descanso largo; empiezas con 2 usos y subes hasta 6 a nivel 17). Ganas resistencia al daño Contundente, Perforante y Cortante; sumas tu bono de Furia (+2, +3 a nivel 9, +4 a nivel 16) al daño de tus ataques basados en Fuerza y armas arrojadizas; y tienes ventaja en pruebas y salvaciones de Fuerza. Se mantiene al atacar, forzar salvación o gastar una Acción Adicional para sostenerla.',
    },
    {
      level: 1,
      name: 'Defensa sin Armadura',
      desc: 'Mientras no lleves armadura equipada, tu Clase de Armadura base es 10 + modificador de Destreza + modificador de Constitución. Puedes empuñar un escudo y conservar este beneficio.',
    },
    {
      level: 1,
      name: 'Maestría de Armas (Weapon Mastery)',
      desc: 'Tu entrenamiento marcial te permite usar las propiedades de maestría de 2 tipos de armas simples o marciales cuerpo a cuerpo a tu elección (puedes intercambiarlas tras un descanso largo; aumenta a 3 en nivel 4 y a 4 en nivel 10).',
    },
    {
      level: 2,
      name: 'Ataque Temerario (Reckless Attack)',
      desc: 'Al realizar tu primera tirada de ataque en tu turno, puedes elegir atacar temerariamente: obtienes ventaja en tus tiradas de ataque basadas en Fuerza durante este turno, pero los ataques contra ti tienen ventaja hasta el inicio de tu siguiente turno.',
    },
    {
      level: 2,
      name: 'Sentido del Peligro (Danger Sense)',
      desc: 'Ganas ventaja en todas las tiradas de salvación de Destreza mientras no estés Incapacitado.',
    },
    {
      level: 3,
      name: 'Subclase de Bárbaro (Senda Primitiva)',
      desc: 'Consagras tu furia a una senda oficial de 2024 (Senda del Berserker, Senda del Corazón Salvaje, Senda del Árbol del Mundo o Senda del Celo Fanático), obteniendo rasgos a niveles 3, 6, 10 y 14.',
    },
    {
      level: 3,
      name: 'Conocimiento Primitivo (Primal Knowledge)',
      desc: 'Ganas competencia en una habilidad adicional de Bárbaro (Atletismo, Intimidación, Naturaleza, Percepción, Supervivencia o Trato con Animales). Además, mientras tu Furia está activa, puedes usar Fuerza en lugar de la aptitud habitual para pruebas de Acrobacias, Intimidación, Percepción, Sigilo y Supervivencia.',
    },
    {
      level: 4,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas una puntuación en +2 o dos en +1 (máximo 20), o eliges una Dote General o de Estilo de Combate de 2024.',
    },
    {
      level: 5,
      name: 'Ataque Adicional (Extra Attack)',
      desc: 'Puedes atacar dos veces en lugar de una siempre que realices la acción de Atacar en tu turno.',
    },
    {
      level: 5,
      name: 'Movimiento Rápido (Fast Movement)',
      desc: 'Tu velocidad aumenta en 10 pies mientras no lleves armadura pesada.',
    },
    {
      level: 6,
      name: 'Rasgo de Senda Primitiva',
      desc: 'Obtienes la aptitud de nivel 6 de tu senda de Bárbaro.',
    },
    {
      level: 7,
      name: 'Instinto Salvaje y Asalto Instintivo',
      desc: 'Obtienes ventaja en las tiradas de Iniciativa. Además, como parte de la Acción Adicional que usas para activar tu Furia, puedes moverte hasta la mitad de tu velocidad.',
    },
    {
      level: 8,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas una puntuación en +2 o dos en +1 (máximo 20), o eliges una Dote.',
    },
    {
      level: 9,
      name: 'Golpe Brutal (Brutal Strike)',
      desc: 'Si usas Ataque Temerario y renuncias a la ventaja en una tirada de ataque de Fuerza contra un objetivo hacia el que no tengas desventaja, al impactar infliges +1d10 de daño adicional del tipo del arma y aplicas un efecto: Golpe Desgarrador (empujas al objetivo 15 pies y puedes moverte hasta la mitad de tu velocidad hacia él sin provocar ataques de oportunidad) o Golpe Paralizante (-15 pies de velocidad hasta el inicio de tu siguiente turno).',
    },
    {
      level: 10,
      name: 'Rasgo de Senda Primitiva',
      desc: 'Obtienes la aptitud de nivel 10 de tu senda de Bárbaro y amplías tus Maestrías de Armas a 4.',
    },
    {
      level: 11,
      name: 'Furia Implacable (Relentless Rage)',
      desc: 'Si tus puntos de golpe caen a 0 mientras estás en Furia y no mueres al instante, puedes superar una salvación de Constitución (CD 10, sube +5 por cada uso hasta un descanso corto o largo) para quedar con puntos de golpe iguales al doble de tu nivel de Bárbaro.',
    },
    {
      level: 12,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas una puntuación en +2 o dos en +1 (máximo 20), o eliges una Dote.',
    },
    {
      level: 13,
      name: 'Golpe Brutal Mejorado',
      desc: 'Desbloqueas dos nuevas opciones para Golpe Brutal: Golpe Rompeguardia (el objetivo resta 1d10 a su próxima tirada de salvación y no puede realizar ataques de oportunidad) y Golpe Devastador (el siguiente ataque contra el objetivo inflige +1d10 y deja desventaja en su próxima tirada).',
    },
    {
      level: 14,
      name: 'Rasgo de Senda Primitiva',
      desc: 'Obtienes el rasgo culminante de nivel 14 de tu senda de Bárbaro.',
    },
    {
      level: 15,
      name: 'Furia Persistente (Persistent Rage)',
      desc: 'Cuando tiras Iniciativa puedes recuperar todos tus usos gastados de Furia (1 vez por descanso largo). Tu Furia dura los 10 minutos completos sin exigir acciones ni ataques para mantenerla y solo finaliza si quedas Inconsciente o decides terminarla.',
    },
    {
      level: 16,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas una puntuación en +2 o dos en +1 (máximo 20), o eliges una Dote.',
    },
    {
      level: 17,
      name: 'Golpe Brutal Supremo',
      desc: 'El daño adicional de Golpe Brutal aumenta a +2d10 y puedes aplicar dos efectos distintos de Golpe Brutal en el mismo ataque.',
    },
    {
      level: 18,
      name: 'Poderío Indómito (Indomitable Might)',
      desc: 'Si el total de una prueba o tirada de salvación de Fuerza es inferior a tu puntuación de Fuerza, puedes usar dicha puntuación en su lugar.',
    },
    {
      level: 19,
      name: 'Bendición Épica o Dote',
      desc: 'Obtienes una Bendición Épica de nivel 19+ o cualquier Dote elegible.',
    },
    {
      level: 20,
      name: 'Campeón Primitivo (Primal Champion)',
      desc: 'Tus puntuaciones de Fuerza y Constitución aumentan en +4 cada una, y su límite máximo para ambas sube a 25.',
    },
  ],

  bardo: [
    {
      level: 1,
      name: 'Lanzamiento de Conjuros e Inspiración Bárdica',
      desc: 'Lanzas conjuros con Carisma preparando conjuros de Bardo tras cada descanso largo. Además, como Acción Adicional otorgas un dado de Inspiración Bárdica (1d6 a nivel 1, 1d8 a nivel 5, 1d10 a nivel 10, 1d12 a nivel 15) a una criatura a 60 pies durante 1 hora; puede sumarlo tras fallar una prueba d20.',
    },
    {
      level: 2,
      name: 'Pericia y Aprendiz de Todo (Jack of All Trades)',
      desc: 'Eliges 2 habilidades en las que tengas competencia para ganar Pericia (doble bonificador de competencia). Además, sumas la mitad de tu bonificador de competencia a cualquier prueba de característica que no incluya tu competencia.',
    },
    {
      level: 3,
      name: 'Subclase de Bardo (Colegio Bárdico)',
      desc: 'Eliges un Colegio Bárdico de 2024 (Colegio de la Danza, Colegio del Glamour, Colegio del Conocimiento o Colegio del Valor), desbloqueando rasgos a niveles 3, 6 y 14.',
    },
    {
      level: 4,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 5,
      name: 'Fuente de Inspiración (Font of Inspiration)',
      desc: 'Recuperas todos los usos de Inspiración Bárdica tras un descanso corto o largo. También puedes gastar una ranura de conjuro para recuperar un uso sin usar acción.',
    },
    {
      level: 6,
      name: 'Rasgo de Colegio Bárdico',
      desc: 'Obtienes el rasgo de nivel 6 de tu Colegio Bárdico.',
    },
    {
      level: 7,
      name: 'Contraencanto (Countercharm)',
      desc: 'Como Reacción cuando tú o un aliado a 30 pies falléis una tirada de salvación contra un efecto que aplique Hechizado o Asustado, permites repetir la salvación con ventaja.',
    },
    {
      level: 8,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 9,
      name: 'Pericia Adicional',
      desc: 'Eliges otras 2 habilidades en las que tengas competencia para duplicar tu bonificador de competencia.',
    },
    {
      level: 10,
      name: 'Secretos Mágicos (Magical Secrets 2024)',
      desc: 'A partir de este nivel y cada vez que aumente tu lista de conjuros preparados tras un descanso largo, puedes elegir tus conjuros preparados indistintamente de las listas de Bardo, Clérigo, Druida o Mago.',
    },
    {
      level: 12,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 14,
      name: 'Rasgo Supremo de Colegio Bárdico',
      desc: 'Obtienes el rasgo culminante de nivel 14 de tu Colegio Bárdico.',
    },
    {
      level: 16,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 18,
      name: 'Inspiración Superior',
      desc: 'Cuando tiras Iniciativa y tienes menos de 2 usos de Inspiración Bárdica disponibles, recuperas usos hasta llegar a 2.',
    },
    {
      level: 19,
      name: 'Bendición Épica o Dote',
      desc: 'Obtienes una Bendición Épica de nivel 19+ o cualquier Dote elegible.',
    },
    {
      level: 20,
      name: 'Palabras de la Creación',
      desc: 'Tienes siempre preparados Palabra de Poder: Sanar y Palabra de Poder: Matar. Al lanzar cualquiera de los dos, puedes elegir una segunda criatura situada a 10 pies o menos de la primera para que reciba también el efecto completo.',
    },
  ],

  clerigo: [
    {
      level: 1,
      name: 'Lanzamiento de Conjuros y Orden Divina',
      desc: 'Preparas conjuros diarios de la lista de Clérigo usando Sabiduría. Además eliges tu Orden Divina: Protector (competencia en armas marciales y armadura pesada) o Taumaturgo (+1 truco adicional de Clérigo y sumas tu modificador de Sabiduría a pruebas de Inteligencia de Arcano y Religión).',
    },
    {
      level: 2,
      name: 'Canalizar Divinidad (Chispa Divina y Expulsar No Muertos)',
      desc: 'Obtienes 2 usos por descanso largo y recuperas 1 en descanso corto (sube a 3 en nivel 6 y a 4 en nivel 18). Chispa Divina (Acción de Magia a 30 pies): curas 1d8 + Sabiduría PG o infliges 1d8 + Sabiduría de daño Radiante o Necrótico (salvación de Constitución mitad; sube a 2d8 a nivel 7, 3d8 a nivel 13, 4d8 a nivel 18). Expulsar No Muertos ahuyenta e incapacita no muertos a 30 pies durante 1 minuto.',
    },
    {
      level: 3,
      name: 'Subclase de Clérigo (Dominio Divino)',
      desc: 'Consagras tu fe a un Dominio Divino de 2024 (Dominio de la Vida, Dominio de la Luz, Dominio del Engaño o Dominio de la Guerra), ganando conjuros de dominio siempre preparados y rasgos a niveles 3, 6 y 17.',
    },
    {
      level: 4,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 5,
      name: 'Abrumar No Muertos (Sear Undead)',
      desc: 'Siempre que uses Expulsar No Muertos, tiras tantos d8 como tu modificador de Sabiduría (mínimo 1d8) y cada no muerto que falle su salvación sufre esa cantidad de daño Radiante sin romper el efecto de expulsión.',
    },
    {
      level: 6,
      name: 'Rasgo de Dominio Divino',
      desc: 'Obtienes la aptitud de nivel 6 de tu Dominio Divino.',
    },
    {
      level: 7,
      name: 'Golpes Benditos (Blessed Strikes)',
      desc: 'Eliges Golpe Divino (+1d8 de daño Radiante o Necrótico una vez por turno al impactar con arma) o Lanzamiento Potente (sumas tu modificador de Sabiduría al daño de cualquier truco de Clérigo).',
    },
    {
      level: 8,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 10,
      name: 'Intervención Divina (2024)',
      desc: 'Como Acción de Magia (1 vez por descanso largo), invocas a tu deidad para lanzar cualquier conjuro de Clérigo de nivel 5 o inferior (que no sea Reacción) sin gastar ranura de conjuro ni componentes materiales.',
    },
    {
      level: 12,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 14,
      name: 'Golpes Benditos Mejorados',
      desc: 'Golpe Divino sube a +2d8 de daño Radiante o Necrótico. Si elegiste Lanzamiento Potente, cuando inflijas daño con un truco de Clérigo otorgas puntos de golpe temporales iguales al doble de tu Sabiduría a ti o a un aliado a 60 pies.',
    },
    {
      level: 16,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 17,
      name: 'Rasgo Supremo de Dominio Divino',
      desc: 'Obtienes la aptitud culminante de nivel 17 de tu Dominio Divino.',
    },
    {
      level: 19,
      name: 'Bendición Épica o Dote',
      desc: 'Obtienes una Bendición Épica de nivel 19+ o cualquier Dote elegible.',
    },
    {
      level: 20,
      name: 'Intervención Divina Mayor',
      desc: 'Al usar Intervención Divina puedes elegir el conjuro Deseo (Wish). Si lo haces, no puedes volver a usar este rasgo hasta completar 2d4 descansos largos.',
    },
  ],

  druida: [
    {
      level: 1,
      name: 'Lanzamiento de Conjuros, Druídico y Orden Primigenio',
      desc: 'Preparas conjuros de Druida con Sabiduría y tienes Hablar con los Animales siempre preparado. Eliges Orden Primigenio: Guardián (competencia en armas marciales y armadura media) o Mago (+1 truco de Druida adicional y sumas Sabiduría a Arcano y Naturaleza).',
    },
    {
      level: 2,
      name: 'Forma Salvaje y Compañero Salvaje',
      desc: 'Como Acción Adicional adoptas forma de bestia conocida (2 usos a nivel 2, 3 a nivel 6, 4 a nivel 17; recuperas 1 uso en descanso corto y todos en largo). Conservas tus PG reales y ganas PG temporales iguales a tu nivel de Druida, y puedes seguir hablando. También puedes gastar 1 Forma Salvaje o ranura de nivel 1 para lanzar Encontrar Familiar como ritual feérico.',
    },
    {
      level: 3,
      name: 'Subclase de Druida (Círculo Druídico)',
      desc: 'Te unes a un Círculo Druídico oficial de 2024 (Círculo de la Tierra, Círculo de la Luna, Círculo del Mar o Círculo de las Estrellas), ganando rasgos a niveles 3, 6, 10 y 14.',
    },
    {
      level: 4,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 5,
      name: 'Resurgimiento Salvaje (Wild Resurgence)',
      desc: '1 vez por turno sin acción, si no tienes usos de Forma Salvaje puedes gastar una ranura de conjuro para recuperar un uso. Además (1 vez por descanso largo) puedes gastar un uso de Forma Salvaje para recuperar una ranura de nivel 1.',
    },
    {
      level: 6,
      name: 'Rasgo de Círculo Druídico',
      desc: 'Obtienes el rasgo de nivel 6 de tu Círculo Druídico.',
    },
    {
      level: 7,
      name: 'Furia Elemental (Elemental Fury)',
      desc: 'Eliges Golpe Primigenio (1 vez por turno infliges +1d8 de daño de Frío, Fuego, Relámpago o Trueno con armas o ataques bestiales) o Lanzamiento Potente (sumas tu modificador de Sabiduría al daño de tus trucos de Druida).',
    },
    {
      level: 8,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 10,
      name: 'Rasgo de Círculo Druídico',
      desc: 'Obtienes el rasgo de nivel 10 de tu Círculo Druídico.',
    },
    {
      level: 12,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 14,
      name: 'Rasgo Supremo de Círculo Druídico',
      desc: 'Obtienes el rasgo de nivel 14 de tu Círculo Druídico.',
    },
    {
      level: 15,
      name: 'Furia Elemental Mejorada',
      desc: 'Golpe Primigenio aumenta a +2d8 de daño elemental. Si elegiste Lanzamiento Potente, el alcance de tus trucos de Druida con alcance de 10 pies o más aumenta en 300 pies.',
    },
    {
      level: 16,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 18,
      name: 'Lanzador Bestial (Beast Spells)',
      desc: 'Mientras estés en Forma Salvaje puedes lanzar cualquier conjuro que no requiera componentes materiales consumibles o con coste monetario.',
    },
    {
      level: 19,
      name: 'Bendición Épica o Dote',
      desc: 'Obtienes una Bendición Épica de nivel 19+ o cualquier Dote elegible.',
    },
    {
      level: 20,
      name: 'Archidruida',
      desc: 'Siempre que tires Iniciativa y no tengas usos de Forma Salvaje recuperas 1 uso. Además puedes convertir usos de Forma Salvaje en ranuras de conjuro (1 vez por descanso largo puedes convertir usos hasta sumar un nivel combinado máximo de 1 ranura de nivel 9 o varias menores), y envejeces 10 veces más lento.',
    },
  ],

  guerrero: [
    {
      level: 1,
      name: 'Estilo de Combate, Segundo Aliento y Maestría de Armas',
      desc: 'Obtienes una Dote de Estilo de Combate y dominas 3 Maestrías de Armas (suben hasta 6 a nivel 16). Segundo Aliento (Acción Adicional): recuperas 1d10 + nivel de Guerrero PG; tienes 2 usos (3 en nivel 4, 4 en nivel 10) y recuperas 1 uso en descanso corto y todos en descanso largo.',
    },
    {
      level: 2,
      name: 'Oleada de Acción y Mente Táctica',
      desc: 'Oleada de Acción te otorga una acción adicional en tu turno (no puede usarse para la acción de Magia; 1 uso por descanso corto o largo, 2 a nivel 17). Mente Táctica: si fallas una prueba de característica, puedes gastar un uso de Segundo Aliento y sumar 1d10 al total (si sigue fallando, no consumes el uso).',
    },
    {
      level: 3,
      name: 'Subclase de Guerrero (Arquetipo Marcial)',
      desc: 'Eliges tu especialización de 2024 (Campeón, Maestro de Batalla, Caballero Sobrenatural o Guerrero Psiónico), ganando aptitudes a niveles 3, 7, 10, 15 y 18.',
    },
    {
      level: 4,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 5,
      name: 'Ataque Adicional y Cambio Táctico',
      desc: 'Atacas dos veces por acción de Atacar. Cambio Táctico: cuando activas Segundo Aliento como Acción Adicional, puedes moverte hasta la mitad de tu velocidad sin provocar ataques de oportunidad.',
    },
    {
      level: 6,
      name: 'Mejora de Característica o Dote Adicional',
      desc: 'Los Guerreros obtienen mejoras de atributos o dotes adicionales a niveles 6 y 14.',
    },
    {
      level: 7,
      name: 'Rasgo de Subclase de Guerrero',
      desc: 'Obtienes el rasgo de nivel 7 de tu arquetipo.',
    },
    {
      level: 8,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 9,
      name: 'Indómito (2024) y Maestro Táctico',
      desc: 'Indómito: si fallas una tirada de salvación puedes repetirla sumando tu nivel de Guerrero completo al nuevo resultado (1 uso a nivel 9, 2 a nivel 13, 3 a nivel 17 por descanso largo). Maestro Táctico: al atacar con un arma cuya maestría conoces, puedes reemplazarla sobre la marcha por Empujar (Push), Savia (Sap) o Lento (Slow).',
    },
    {
      level: 10,
      name: 'Rasgo de Subclase de Guerrero',
      desc: 'Obtienes el rasgo de nivel 10 de tu arquetipo.',
    },
    {
      level: 11,
      name: 'Dos Ataques Adicionales',
      desc: 'Realizas tres ataques cada vez que ejecutas la acción de Atacar.',
    },
    {
      level: 12,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 13,
      name: 'Ataques Estudiados (Studied Attacks)',
      desc: 'Si realizas una tirada de ataque contra una criatura y fallas, obtienes ventaja en tu siguiente tirada de ataque contra esa misma criatura antes del final de tu siguiente turno.',
    },
    {
      level: 14,
      name: 'Mejora de Característica o Dote Adicional',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 15,
      name: 'Rasgo de Subclase de Guerrero',
      desc: 'Obtienes el rasgo de nivel 15 de tu arquetipo.',
    },
    {
      level: 16,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 18,
      name: 'Rasgo Supremo de Subclase de Guerrero',
      desc: 'Obtienes el rasgo culminante de nivel 18 de tu arquetipo.',
    },
    {
      level: 19,
      name: 'Bendición Épica o Dote',
      desc: 'Obtienes una Bendición Épica de nivel 19+ o cualquier Dote elegible.',
    },
    {
      level: 20,
      name: 'Tres Ataques Adicionales',
      desc: 'Realizas cuatro ataques cada vez que ejecutas la acción de Atacar en tu turno.',
    },
  ],

  monje: [
    {
      level: 1,
      name: 'Artes Marciales (Dado d6 en 2024)',
      desc: 'Sin armadura ni escudo, usas Destreza en lugar de Fuerza para tus armas de monje y ataques desarmados (incluyendo la CD de tus Agarres y Empujones: 8 + Destreza + bonificador de competencia). Tiras un d6 como dado de Artes Marciales (sube a d8 a nivel 5, d10 a nivel 11 y d12 a nivel 17) y siempre puedes realizar un golpe desarmado adicional como Acción Adicional.',
    },
    {
      level: 1,
      name: 'Defensa sin Armadura',
      desc: 'Mientras no lleves armadura ni escudo equipados, tu Clase de Armadura es 10 + modificador de Destreza + modificador de Sabiduría.',
    },
    {
      level: 2,
      name: 'Concentración del Monje (Puntos de Focus)',
      desc: 'Tienes tantos Puntos de Concentración como tu nivel de Monje (recarga completa en descanso corto o largo; CD de Concentración = 8 + Sabiduría + bonificador de competencia). Puedes usar: Ráfaga de Golpes (1 punto: 2 ataques desarmados como Acción Adicional), Defensa Paciente (Destrabarse gratis como Acción Adicional, o gasta 1 punto para hacer Destrabarse y Esquivar a la vez), y Paso del Viento (Correr gratis como Acción Adicional, o gasta 1 punto para hacer Correr y Destrabarse con distancia de salto duplicada).',
    },
    {
      level: 2,
      name: 'Movimiento sin Armadura (+10 pies) y Metabolismo Sobrenatural',
      desc: 'Tu velocidad aumenta en +10 pies sin armadura ni escudo (escala hasta +30 pies a nivel 18). Además, con Metabolismo Sobrenatural (1 vez por descanso largo), al tirar Iniciativa recuperas todos tus Puntos de Concentración gastados y tiras un dado de Artes Marciales para recuperar esa cantidad + tu nivel de Monje en puntos de golpe.',
    },
    {
      level: 3,
      name: 'Deflectar Ataques (Deflect Attacks)',
      desc: 'Como Reacción cuando un ataque cuerpo a cuerpo o a distancia te golpea infligiendo daño Contundente, Perforante o Cortante, reduces ese daño en 1d10 + tu modificador de Destreza + tu nivel de Monje. Si reduces el daño a 0, puedes gastar 1 punto de Concentración para redirigir parte de la fuerza contra una criatura a 5 pies (si fue cuerpo a cuerpo) o a 60 pies (si fue a distancia): debe superar una salvación de Destreza o sufrir 2 dados de Artes Marciales + modificador de Destreza de daño de Fuerza.',
    },
    {
      level: 3,
      name: 'Subclase de Monje (Tradición Monástica 2024)',
      desc: 'Eliges tu disciplina oficial de 2024: Elementalista (Guerrero de los Elementos), Guerrero de la Mano Abierta, Guerrero de la Sombra o Guerrero de la Misericordia, desbloqueando rasgos a niveles 3, 6, 11 y 17.',
    },
    {
      level: 4,
      name: 'Caída Lenta (Slow Fall)',
      desc: 'Como Reacción cuando caes, reduces el daño de caída en cinco veces tu nivel de Monje.',
    },
    {
      level: 4,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas una puntuación en +2 o dos en +1 (máximo 20), o eliges una Dote oficial de 2024.',
    },
    {
      level: 5,
      name: 'Ataque Adicional y Artes Marciales (d8)',
      desc: 'Puedes realizar dos ataques cada vez que usas la acción de Atacar, y tu dado de Artes Marciales sube a 1d8.',
    },
    {
      level: 5,
      name: 'Golpe Aturdidor (Stunning Strike 2024)',
      desc: 'Una vez por turno al impactar con arma de monje o ataque desarmado, puedes gastar 1 punto de Concentración para forzar una salvación de Constitución contra tu CD de Concentración: si falla queda Aturdido hasta el inicio de tu siguiente turno; si supera su velocidad se reduce a la mitad hasta el inicio de tu siguiente turno y el próximo ataque contra esa criatura tiene ventaja.',
    },
    {
      level: 6,
      name: 'Golpes Empoderados y Movimiento sin Armadura (+15 pies)',
      desc: 'Siempre que infliges daño con tus golpes desarmados puedes elegir hacer daño de Fuerza en lugar de Contundente. Tu velocidad adicional sube a +15 pies y obtienes el rasgo de nivel 6 de tu subclase.',
    },
    {
      level: 7,
      name: 'Evasión',
      desc: 'Cuando haces una salvación de Destreza para sufrir mitad de daño, no recibes daño si tienes éxito y solo la mitad si fallas mientras no estés Incapacitado.',
    },
    {
      level: 8,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 9,
      name: 'Movimiento Acrobático',
      desc: 'Mientras no lleves armadura ni escudo, obtienes la capacidad de moverte por superficies verticales y a través de líquidos durante tu turno sin caer.',
    },
    {
      level: 10,
      name: 'Enfoque Elevado, Restauración Disciplinada y +20 pies',
      desc: 'Enfoque Elevado mejora tus maniobras: Ráfaga de Golpes realiza 3 ataques desarmados; Defensa Paciente con 1 punto te otorga 2 dados de Artes Marciales como puntos de golpe temporales; y Paso del Viento te permite llevar contigo a un aliado voluntario Grande o menor sin gastar movimiento extra. Restauración Disciplinada: al final de cada turno eliminas Hechizado, Asustado o Envenenado de ti mismo, y no necesitas comida ni agua.',
    },
    {
      level: 11,
      name: 'Artes Marciales (d10) y Rasgo de Subclase',
      desc: 'Tu dado de Artes Marciales sube a 1d10 y obtienes el rasgo de nivel 11 de tu subclase de Monje.',
    },
    {
      level: 12,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 13,
      name: 'Deflectar Energía (Deflect Energy)',
      desc: 'Puedes usar tu rasgo Deflectar Ataques contra ataques que inflijan cualquier tipo de daño, no solo Contundente, Perforante o Cortante.',
    },
    {
      level: 14,
      name: 'Superviviente Disciplinado y +25 pies',
      desc: 'Ganas competencia en todas las tiradas de salvación (incluidas las salvaciones contra la muerte). Cuando fallas una tirada de salvación puedes gastar 1 punto de Concentración para volver a tirarla. Tu velocidad adicional sube a +25 pies.',
    },
    {
      level: 15,
      name: 'Enfoque Perfecto (Perfect Focus)',
      desc: 'Siempre que tires Iniciativa sin activar Metabolismo Sobrenatural y tengas menos de 4 Puntos de Concentración, recuperas puntos hasta llegar a 4.',
    },
    {
      level: 16,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 17,
      name: 'Artes Marciales (d12) y Rasgo Supremo de Subclase',
      desc: 'Tu dado de Artes Marciales alcanza 1d12 y desbloqueas el rasgo culminante de nivel 17 de tu subclase de Monje.',
    },
    {
      level: 18,
      name: 'Defensa Superior y Movimiento sin Armadura (+30 pies)',
      desc: 'Al inicio de tu turno puedes gastar 3 Puntos de Concentración para protegerte durante 1 minuto (sin acción): obtienes resistencia a todo daño excepto daño de Fuerza. Tu velocidad adicional alcanza +30 pies.',
    },
    {
      level: 19,
      name: 'Bendición Épica o Dote',
      desc: 'Obtienes una Bendición Épica de nivel 19+ o cualquier Dote elegible.',
    },
    {
      level: 20,
      name: 'Cuerpo y Mente (Body and Mind)',
      desc: 'Tus puntuaciones de Destreza y Sabiduría aumentan en +4 cada una, y su límite máximo para ambas sube a 25.',
    },
  ],

  paladin: [
    {
      level: 1,
      name: 'Imposición de Manos, Conjuros y Maestría de Armas',
      desc: 'Como Acción Adicional restauras PG de una reserva igual a 5 veces tu nivel de Paladín o curas el estado Envenenado gastando 5 PG. Preparas conjuros de Paladín desde nivel 1 con Carisma y dominas 2 Maestrías de Armas.',
    },
    {
      level: 2,
      name: 'Estilo de Combate y Castigo de Paladín (Paladin Smite)',
      desc: 'Obtienes una Dote de Estilo de Combate. Además tienes siempre preparado el conjuro Castigo Divino (Divine Smite) y puedes lanzarlo 1 vez por descanso largo a nivel 1 sin gastar ranura.',
    },
    {
      level: 3,
      name: 'Canalizar Divinidad y Subclase de Paladín (Juramento)',
      desc: 'Obtienes 2 usos de Canalizar Divinidad (3 en nivel 11; recuperas 1 en descanso corto y todos en descanso largo) para Sentido Divino o poderes de tu Juramento (Devoción, Antiguos, Venganza o Gloria).',
    },
    {
      level: 4,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 5,
      name: 'Ataque Adicional y Corcel Leal',
      desc: 'Realizas dos ataques cuando ejecutas Atacar. Además tienes siempre preparado Encontrar Corcel y puedes lanzarlo 1 vez por descanso largo sin gastar ranura.',
    },
    {
      level: 6,
      name: 'Aura de Protección',
      desc: 'Tú y tus aliados a 10 pies (mientras no estés Incapacitado) sumáis tu modificador de Carisma (mínimo +1) a todas las tiradas de salvación.',
    },
    {
      level: 7,
      name: 'Rasgo de Juramento Sagrado',
      desc: 'Obtienes el rasgo de nivel 7 de tu Juramento.',
    },
    {
      level: 8,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 9,
      name: 'Abjurar Enemigos (Abjure Foes)',
      desc: 'Como Acción de Magia gastas Canalizar Divinidad para aterrar hasta un número de enemigos igual a tu modificador de Carisma a 60 pies (salvación de Sabiduría o Asustados 1 min, restringidos a 1 acción o movimiento o reacción por turno).',
    },
    {
      level: 10,
      name: 'Aura de Coraje',
      desc: 'Tú y tus aliados dentro de tu Aura de Protección tenéis inmunidad al estado Asustado.',
    },
    {
      level: 11,
      name: 'Golpes Radiantes (Radiant Strikes)',
      desc: 'Cada golpe con arma cuerpo a cuerpo o ataque desarmado inflige +1d8 de daño Radiante adicional.',
    },
    {
      level: 12,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 14,
      name: 'Toque Restaurador (Restoring Touch)',
      desc: 'Cuando usas Imposición de Manos puedes gastar 5 PG adicionales de tu reserva para eliminar Cegado, Hechizado, Ensordecido, Asustado, Paralizado o Aturdido del objetivo.',
    },
    {
      level: 15,
      name: 'Rasgo de Juramento Sagrado',
      desc: 'Obtienes el rasgo de nivel 15 de tu Juramento.',
    },
    {
      level: 16,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 18,
      name: 'Mejora de Aura (30 pies)',
      desc: 'Tu Aura de Protección y tu Aura de Coraje se amplían a un radio de 30 pies.',
    },
    {
      level: 19,
      name: 'Bendición Épica o Dote',
      desc: 'Obtienes una Bendición Épica de nivel 19+ o cualquier Dote elegible.',
    },
    {
      level: 20,
      name: 'Avatar Supremo del Juramento',
      desc: 'Desbloqueas la transformación culminante de nivel 20 de tu Juramento Sagrado (puedes recargarla gastando una ranura de conjuro de nivel 5).',
    },
  ],

  explorador: [
    {
      level: 1,
      name: 'Conjuros, Enemigo Predilecto y Maestría de Armas',
      desc: 'Preparas conjuros de Explorador con Sabiduría desde nivel 1 y dominas 2 Maestrías de Armas. Enemigo Predilecto: siempre tienes preparada Marca del Cazador (Hunter’s Mark) y puedes lanzarla gratis sin ranura 2 veces por descanso largo (sube a 3 en Nv 5, 4 en Nv 9, 5 en Nv 13 y 6 en Nv 17).',
    },
    {
      level: 2,
      name: 'Explorador Hábil y Estilo de Combate',
      desc: 'Obtienes Pericia en 1 habilidad en la que ya seas competente y aprendes 2 idiomas adicionales. Además eliges una Dote de Estilo de Combate.',
    },
    {
      level: 3,
      name: 'Subclase de Explorador',
      desc: 'Eliges tu especialización de 2024 (Señor de las Bestias, Caminante Feérico, Acechador de la Penumbra o Cazador), ganando rasgos a niveles 3, 7, 11 y 15.',
    },
    {
      level: 4,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 5,
      name: 'Ataque Adicional',
      desc: 'Puedes realizar dos ataques cada vez que usas la acción de Atacar.',
    },
    {
      level: 6,
      name: 'Errante (Roving)',
      desc: 'Tu velocidad aumenta en +10 pies sin armadura pesada y ganas velocidad de escalar y velocidad de nadar iguales a tu velocidad terrestre.',
    },
    {
      level: 7,
      name: 'Rasgo de Subclase de Explorador',
      desc: 'Obtienes el rasgo de nivel 7 de tu arquetipo.',
    },
    {
      level: 8,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 9,
      name: 'Pericia Adicional',
      desc: 'Obtienes Pericia en 2 habilidades adicionales en las que tengas competencia.',
    },
    {
      level: 10,
      name: 'Incansable (Tireless)',
      desc: 'Como Acción de Magia ganas 1d8 + Sabiduría puntos de golpe temporales (usos iguales a Sabiduría por descanso largo), y cada descanso corto reduce tu nivel de Agotamiento en 1.',
    },
    {
      level: 11,
      name: 'Rasgo de Subclase de Explorador',
      desc: 'Obtienes el rasgo de nivel 11 de tu arquetipo.',
    },
    {
      level: 12,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 13,
      name: 'Cazador Implacable (Relentless Hunter)',
      desc: 'Recibir daño no rompe nunca tu Concentración en Marca del Cazador.',
    },
    {
      level: 14,
      name: 'Velo de la Naturaleza',
      desc: 'Como Acción Adicional puedes volverte Invisible hasta el final de tu siguiente turno (usos iguales a tu modificador de Sabiduría por descanso largo).',
    },
    {
      level: 15,
      name: 'Rasgo Supremo de Subclase de Explorador',
      desc: 'Obtienes el rasgo de nivel 15 de tu arquetipo.',
    },
    {
      level: 16,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 17,
      name: 'Cazador Preciso (Precise Hunter)',
      desc: 'Obtienes ventaja en todas las tiradas de ataque contra la criatura marcada actualmente por tu Marca del Cazador.',
    },
    {
      level: 18,
      name: 'Sentidos Ferales',
      desc: 'Obtienes Visión Ciega (Blindsight) con un alcance de 30 pies.',
    },
    {
      level: 19,
      name: 'Bendición Épica o Dote',
      desc: 'Obtienes una Bendición Épica de nivel 19+ o cualquier Dote elegible.',
    },
    {
      level: 20,
      name: 'Matador de Enemigos (Foe Slayer)',
      desc: 'El dado de daño adicional de tu Marca del Cazador aumenta de 1d6 a 1d10.',
    },
  ],

  picaro: [
    {
      level: 1,
      name: 'Pericia, Ataque Furtivo, Jerga de Ladrones y Maestría de Armas',
      desc: 'Duplicas tu competencia en 2 habilidades, dominas 2 Maestrías de Armas y conoces la Jerga de Ladrones. Ataque Furtivo (1 vez por turno): sumas 1d6 por cada dos niveles (10d6 a nivel 19) con arma sutil o a distancia si tienes ventaja o un aliado activo a 5 pies.',
    },
    {
      level: 2,
      name: 'Acción Astuta (Cunning Action)',
      desc: 'Como Acción Adicional en cada turno puedes Correr (Dash), Destrabarte (Disengage) o Esconderte (Hide).',
    },
    {
      level: 3,
      name: 'Subclase de Pícaro y Puntería Firme (Steady Aim)',
      desc: 'Puntería Firme (Acción Adicional sin haberte movido): te quedas con velocidad 0 este turno y ganas ventaja en tu próximo ataque. Además eliges subclase (Ladrón, Asesino, Embaucador Arcano o Cuchilla del Alma).',
    },
    {
      level: 4,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 5,
      name: 'Golpe Astuto (Cunning Strike) y Esquiva Sobrenatural',
      desc: 'Esquiva Sobrenatural reduce a la mitad un ataque recibido como Reacción. Golpe Astuto: al infligir Ataque Furtivo puedes sacrificar 1d6 de daño para Envenenar (salvación CON), Derribar con Tropiezo (salvación DES) o Retirarte sin ataques de oportunidad.',
    },
    {
      level: 6,
      name: 'Pericia Adicional',
      desc: 'Duplicas tu competencia en 2 habilidades adicionales.',
    },
    {
      level: 7,
      name: 'Evasión y Talento Fiable (Reliable Talent)',
      desc: 'Evasión evita o divide daño en área por salvaciones de Destreza. Talento Fiable (disponible desde nivel 7 en 2024): en cualquier prueba de habilidad o herramienta donde tengas competencia, todo resultado de 9 o menos en el d20 cuenta como 10.',
    },
    {
      level: 8,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 9,
      name: 'Rasgo de Subclase de Pícaro',
      desc: 'Obtienes el rasgo de nivel 9 de tu especialización picaresca.',
    },
    {
      level: 10,
      name: 'Mejora de Característica o Dote Adicional',
      desc: 'Los Pícaros obtienen una mejora o dote extra a nivel 10.',
    },
    {
      level: 11,
      name: 'Golpe Astuto Mejorado',
      desc: 'Puedes aplicar hasta dos efectos diferentes de Golpe Astuto en el mismo Ataque Furtivo pagando el coste de dados de cada uno.',
    },
    {
      level: 12,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 13,
      name: 'Rasgo de Subclase de Pícaro',
      desc: 'Obtienes el rasgo de nivel 13 de tu subclase.',
    },
    {
      level: 14,
      name: 'Golpes Astutos Arrolladores (Devious Strikes)',
      desc: 'Desbloqueas tres efectos avanzados de Golpe Astuto: Atontar (-2d6, solo 1 acción/movimiento/reacción), Noquear (-6d6, salvación CON o Inconsciente 1 min) y Oscurecer (-3d6, salvación DES o Cegado hasta el final de su siguiente turno).',
    },
    {
      level: 15,
      name: 'Mente Escurridiza (Slippery Mind)',
      desc: 'Obtienes competencia en tiradas de salvación de Sabiduría y Carisma.',
    },
    {
      level: 16,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 17,
      name: 'Rasgo Supremo de Subclase de Pícaro',
      desc: 'Obtienes el rasgo culminante de nivel 17 de tu subclase.',
    },
    {
      level: 18,
      name: 'Esquivo (Elusive)',
      desc: 'Ninguna tirada de ataque contra ti puede tener ventaja mientras no estés Incapacitado.',
    },
    {
      level: 19,
      name: 'Bendición Épica o Dote',
      desc: 'Obtienes una Bendición Épica de nivel 19+ o cualquier Dote elegible.',
    },
    {
      level: 20,
      name: 'Golpe de Suerte (Stroke of Luck)',
      desc: 'Si fallas una prueba d20 (ataque, habilidad o salvación), puedes convertir el dado en un 20 natural (1 vez por descanso corto o largo).',
    },
  ],

  hechicero: [
    {
      level: 1,
      name: 'Lanzamiento de Conjuros y Hechicería Innata',
      desc: 'Preparas conjuros de Hechicero con Carisma (escalando hasta 22 conjuros preparados a nivel 20). Hechicería Innata (Acción Adicional, 1 min, 2 veces por descanso largo): tu CD de salvación para conjuros de Hechicero aumenta en +1 y tienes ventaja en todas las tiradas de ataque de conjuros de Hechicero.',
    },
    {
      level: 2,
      name: 'Fuente de Magia y Metamagia',
      desc: 'Dispones de tantos Puntos de Hechicería como tu nivel (para crear ranuras o potenciar magia) y eliges 2 opciones de Metamagia de 2024 (puedes cambiar 1 opción cada vez que subes de nivel).',
    },
    {
      level: 3,
      name: 'Subclase de Hechicero (Origen Hechicero)',
      desc: 'Despiertas tu linaje de 2024 (Hechicería Aberrante, Hechicería Mecánica, Hechicería Dracónica o Hechicería de Magia Salvaje), recibiendo lista expandida de conjuros siempre preparados y rasgos a niveles 3, 6, 14 y 18.',
    },
    {
      level: 4,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 5,
      name: 'Restauración Hechicera',
      desc: 'Una vez por descanso largo al terminar un descanso corto, recuperas Puntos de Hechicería iguales a la mitad de tu nivel de Hechicero (redondeado hacia abajo).',
    },
    {
      level: 6,
      name: 'Rasgo de Origen Hechicero',
      desc: 'Obtienes el rasgo de nivel 6 de tu subclase.',
    },
    {
      level: 7,
      name: 'Encarnación Hechicera (Sorcery Incarnate)',
      desc: 'Si no te quedan usos de Hechicería Innata puedes activarla gastando 2 Puntos de Hechicería como Acción Adicional. Además, mientras Hechicería Innata esté activa puedes aplicar hasta dos opciones de Metamagia a cada conjuro.',
    },
    {
      level: 8,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 10,
      name: 'Metamagia Adicional',
      desc: 'Aprendes 2 nuevas opciones de Metamagia de 2024.',
    },
    {
      level: 12,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 14,
      name: 'Rasgo de Origen Hechicero',
      desc: 'Obtienes el rasgo de nivel 14 de tu subclase.',
    },
    {
      level: 16,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 17,
      name: 'Metamagia Avanzada',
      desc: 'Aprendes otras 2 opciones de Metamagia adicionales.',
    },
    {
      level: 18,
      name: 'Rasgo Supremo de Origen Hechicero',
      desc: 'Obtienes el rasgo culminante de nivel 18 de tu subclase.',
    },
    {
      level: 19,
      name: 'Bendición Épica o Dote',
      desc: 'Obtienes una Bendición Épica de nivel 19+ o cualquier Dote elegible.',
    },
    {
      level: 20,
      name: 'Apoteosis Arcana',
      desc: 'Mientras tu Hechicería Innata esté activa, puedes usar una opción de Metamagia una vez por turno sin gastar Puntos de Hechicería.',
    },
  ],

  brujo: [
    {
      level: 1,
      name: 'Magia del Pacto e Invocación Sobrenatural (Nivel 1)',
      desc: 'Tus ranuras de Pacto se lanzan al máximo nivel disponible y se recuperan en descanso corto o largo. Desde nivel 1 desbloqueas tu primera Invocación Sobrenatural (que incluye Pacto del Filo, Pacto de la Cadena y Pacto del Tomo; escalas hasta 10 invocaciones a nivel 18).',
    },
    {
      level: 2,
      name: 'Astucia Mágica (Magical Cunning) y +2 Invocaciones',
      desc: 'Desbloqueas 2 invocaciones adicionales (3 en total). Astucia Mágica (1 vez por descanso largo): realizas un rito de 1 minuto para recuperar hasta la mitad de tus ranuras de Magia del Pacto gastadas (redondeado hacia arriba).',
    },
    {
      level: 3,
      name: 'Subclase de Brujo (Patrón de Otro Mundo)',
      desc: 'Forjas tu pacto con un Patrón de 2024 (Archifey, Celestial, Fiéndico o Gran Primigenio), ganando conjuros de patrón siempre preparados y rasgos a niveles 3, 6, 10 y 14.',
    },
    {
      level: 4,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 5,
      name: 'Invocaciones Sobrenaturales (5 en total)',
      desc: 'Obtienes 2 invocaciones adicionales y puedes intercambiar 1 invocación al subir de nivel.',
    },
    {
      level: 6,
      name: 'Rasgo del Patrón Sobrenatural',
      desc: 'Obtienes la aptitud de nivel 6 de tu Patrón.',
    },
    {
      level: 7,
      name: 'Invocación Sobrenatural (6 en total)',
      desc: 'Obtienes 1 nueva invocación sobrenatural.',
    },
    {
      level: 8,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 9,
      name: 'Contacto con el Patrón y 7 Invocaciones',
      desc: 'Tienes siempre preparado el conjuro Comunión con el Patrón (Contact Other Plane) y puedes lanzarlo 1 vez por descanso largo sin ranura superando automáticamente la salvación. Además alcanzas 7 invocaciones.',
    },
    {
      level: 10,
      name: 'Rasgo del Patrón Sobrenatural',
      desc: 'Obtienes la aptitud de nivel 10 de tu Patrón.',
    },
    {
      level: 11,
      name: 'Arcanum Místico (Nivel 6)',
      desc: 'Aprendes un conjuro de Brujo de nivel 6 que puedes lanzar 1 vez por descanso largo sin gastar ranura.',
    },
    {
      level: 12,
      name: 'Mejora de Característica o Dote (8 Invocaciones)',
      desc: 'Aumentas tus atributos o eliges una dote y ganas tu octava invocación.',
    },
    {
      level: 13,
      name: 'Arcanum Místico (Nivel 7)',
      desc: 'Aprendes un conjuro de Brujo de nivel 7 para lanzar 1 vez por descanso largo sin ranura.',
    },
    {
      level: 14,
      name: 'Rasgo Supremo del Patrón',
      desc: 'Obtienes el rasgo culminante de nivel 14 de tu Patrón.',
    },
    {
      level: 15,
      name: 'Arcanum Místico (Nivel 8 y 9 Invocaciones)',
      desc: 'Aprendes un conjuro de nivel 8 (1 uso/día) y alcanzas 9 invocaciones.',
    },
    {
      level: 16,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 17,
      name: 'Arcanum Místico (Nivel 9)',
      desc: 'Aprendes un conjuro de nivel 9 para lanzar 1 vez por descanso largo sin ranura.',
    },
    {
      level: 18,
      name: 'Invocación Sobrenatural Final (10 en total)',
      desc: 'Alcanzas el máximo de 10 Invocaciones Sobrenaturales activas.',
    },
    {
      level: 19,
      name: 'Bendición Épica o Dote',
      desc: 'Obtienes una Bendición Épica de nivel 19+ o cualquier Dote elegible.',
    },
    {
      level: 20,
      name: 'Maestro Sobrenatural (Eldritch Master)',
      desc: 'Cuando usas Astucia Mágica, recuperas todas tus ranuras de Magia del Pacto gastadas en lugar de solo la mitad.',
    },
  ],

  mago: [
    {
      level: 1,
      name: 'Lanzamiento de Conjuros, Adepto Ritual y Recuperación Arcana',
      desc: 'Mantienes un Grimorio con 6 conjuros iniciales de nivel 1 (+2 al subir de nivel). Puedes lanzar como ritual cualquier conjuro ritual escrito en tu Grimorio sin prepararlo. Una vez al día en descanso corto recuperas ranuras de nivel combinado igual o menor a la mitad de tu nivel redondeada arriba (hasta nivel 5).',
    },
    {
      level: 2,
      name: 'Erudito (Scholar)',
      desc: 'Eliges una de las habilidades de conocimiento en las que seas competente (Arcano, Historia, Investigación, Medicina, Naturaleza o Religión) para obtener Pericia (doble bonificador de competencia).',
    },
    {
      level: 3,
      name: 'Subclase de Mago (Tradición Arcana)',
      desc: 'Consagras tu estudio a una escuela oficial de 2024 (Abjurador, Evocador, Adivino o Ilusionista), reduciendo a la mitad el coste y tiempo al copiar conjuros de tu escuela y ganando rasgos a niveles 3, 6, 10 y 14.',
    },
    {
      level: 4,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 5,
      name: 'Memorizar Conjuros (Memorize Spell)',
      desc: 'Al completar un descanso corto puedes estudiar tu Grimorio para reemplazar 1 conjuro que tengas preparado (nivel 1 o superior) por otro distinto anotado en tu libro.',
    },
    {
      level: 6,
      name: 'Rasgo de Tradición Arcana',
      desc: 'Obtienes el rasgo de nivel 6 de tu subclase.',
    },
    {
      level: 8,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 10,
      name: 'Rasgo de Tradición Arcana',
      desc: 'Obtienes el rasgo de nivel 10 de tu subclase.',
    },
    {
      level: 12,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 14,
      name: 'Rasgo Supremo de Tradición Arcana',
      desc: 'Obtienes el rasgo de nivel 14 de tu subclase.',
    },
    {
      level: 16,
      name: 'Mejora de Característica o Dote',
      desc: 'Aumentas tus atributos o seleccionas una Dote oficial de 2024.',
    },
    {
      level: 18,
      name: 'Maestría en Conjuros (Spell Mastery 2024)',
      desc: 'Eliges un conjuro de nivel 1 y otro de nivel 2 de tu Grimorio cuyo tiempo de lanzamiento sea de 1 acción; puedes lanzarlos a voluntad sin gastar ranura (y cambiar ambos tras un descanso largo).',
    },
    {
      level: 19,
      name: 'Bendición Épica o Dote',
      desc: 'Obtienes una Bendición Épica de nivel 19+ o cualquier Dote elegible.',
    },
    {
      level: 20,
      name: 'Conjuros Característicos (Signature Spells)',
      desc: 'Eliges dos conjuros de nivel 3 siempre preparados; puedes lanzar cada uno una vez a nivel 3 por descanso corto o largo sin gastar ranura.',
    },
  ],

  artifice: [
    {
      level: 1,
      name: 'Magia Chapucera (Tinker Magic) y Lanzamiento de Conjuros',
      desc: 'Conoces el truco Remendar (Mending) y creas pequeños objetos mundanos con herramientas de manitas usando Inteligencia para conjurar desde nivel 1 (redondeando niveles de multiclase hacia arriba).',
    },
    {
      level: 2,
      name: 'Replicar Objeto Mágico (Planos 2024)',
      desc: 'Aprendes 4 Planos de Artífice para crear hasta 2 objetos mágicos reales tras cada descanso largo (escala en niveles superiores).',
    },
    {
      level: 3,
      name: 'Especialización de Artífice (Subclase)',
      desc: 'Eliges tu especialidad (Alquimista, Armero, Artillero o Herrero de Batalla), ganando conjuros de especialista siempre preparados y rasgos a niveles 3, 5, 9 y 15.',
    },
    {
      level: 4,
      name: 'Mejora de Puntuación de Característica o Dote',
      desc: 'Aumentas tus características (+2/+1+1) o eliges una Dote General para la que cumplas los requisitos.',
    },
    {
      level: 5,
      name: 'Rasgo de Especialización de Artífice',
      desc: 'Obtienes tu mejora principal de especialidad en nivel 5.',
    },
    {
      level: 6,
      name: 'Manipulador de Objetos Mágicos (Magic Item Tinker)',
      desc: 'Aprendes 5 Planos (hasta 3 objetos activos) y desbloqueas nuevas opciones para recargar, drenar energía o transmutar tus objetos mágicos replicados.',
    },
    {
      level: 7,
      name: 'Destello de Genio (Flash of Genius)',
      desc: 'Como Reacción sumas tu modificador de Inteligencia (mínimo +1) a una prueba o tirada de salvación realizada por ti o un aliado a 30 pies (usos = Inteligencia por descanso largo).',
    },
    {
      level: 8,
      name: 'Mejora de Puntuación de Característica o Dote',
      desc: 'Aumentas tus características (+2/+1+1) o eliges una Dote General para la que cumplas los requisitos.',
    },
    {
      level: 9,
      name: 'Rasgo de Especialización de Artífice',
      desc: 'Obtienes tu mejora avanzada de especialidad de nivel 9.',
    },
    {
      level: 10,
      name: 'Adepto de Objetos Mágicos',
      desc: 'Puedes sintonizar hasta 4 objetos mágicos simultáneamente, conoces 6 Planos (hasta 4 objetos activos) y reduces el coste/tiempo de creación mágica.',
    },
    {
      level: 11,
      name: 'Objeto Almacén de Conjuros',
      desc: 'Almacenas un conjuro de nivel 1 a 3 (tiempo de 1 acción) en un objeto para activarlo tantas veces como el doble de tu modificador de Inteligencia.',
    },
    {
      level: 12,
      name: 'Mejora de Puntuación de Característica o Dote',
      desc: 'Aumentas tus características (+2/+1+1) o eliges una Dote General para la que cumplas los requisitos.',
    },
    {
      level: 14,
      name: 'Artífice Avanzado (Advanced Artifice)',
      desc: 'Puedes sintonizar hasta 5 objetos mágicos simultáneamente, conoces 7 Planos (hasta 5 objetos activos) y repones cargas/usos de artificio al finalizar descansos cortos.',
    },
    {
      level: 15,
      name: 'Rasgo de Especialización de Artífice',
      desc: 'Obtienes la mejora cumbre de tu especialidad de Artífice en nivel 15.',
    },
    {
      level: 16,
      name: 'Mejora de Puntuación de Característica o Dote',
      desc: 'Aumentas tus características (+2/+1+1) o eliges una Dote General para la que cumplas los requisitos.',
    },
    {
      level: 18,
      name: 'Maestro de Objetos Mágicos',
      desc: 'Puedes sintonizar hasta 6 objetos mágicos simultáneamente, conoces 8 Planos y mantienes hasta 6 objetos mágicos activos.',
    },
    {
      level: 19,
      name: 'Bendición Épica o Dote',
      desc: 'Obtienes una Bendición Épica de nivel 19+ o cualquier Dote elegible.',
    },
    {
      level: 20,
      name: 'Alma de Artificio',
      desc: 'Sumas +1 a todas las tiradas de salvación por cada objeto mágico al que estés sintonizado, y si caes a 0 PG puedes destruir un plano activo para quedar con 20 PG.',
    },
  ],
};

export const SUBCLASS_FEATURES_2024_BY_ID: Record<string, ClassFeature2024Entry[]> = {
  // ---------------- MONJE (PHB 2024) ----------------
  'subclass-2024-warrior-of-the-elements': [
    {
      level: 3,
      name: 'Sintonía Elemental (Elemental Attunement)',
      desc: 'Al inicio de tu turno puedes gastar 1 Punto de Concentración para imbuirte de energía elemental durante 10 minutos (termina si quedas Incapacitado). Mientras esté activa obtienes: Alcance aumentado (+10 pies en todos tus ataques desarmados, alcanzando 15 pies en total), Golpes Elementales (puedes elegir que tus ataques desarmados inflijan daño de Ácido, Frío, Fuego, Relámpago o Trueno en lugar de su tipo normal), y Empujar o Acercar (al impactar con un golpe desarmado puedes forzar al objetivo una salvación de Fuerza contra tu CD de Concentración o moverlo hasta 10 pies acercándolo o alejándolo de ti).',
    },
    {
      level: 3,
      name: 'Manipular los Elementos (Truco Elementalismo)',
      desc: 'Aprendes el truco Elementalismo (Elementalism) del Manual del Jugador 2024. Sabiduría es tu aptitud mágica para lanzarlo.',
    },
    {
      level: 6,
      name: 'Estallido Elemental (Elemental Burst)',
      desc: 'Como Acción de Magia gastas 2 Puntos de Concentración para hacer estallar energía en una esfera de 20 pies de radio centrada en un punto a hasta 120 pies. Eliges Ácido, Frío, Fuego, Relámpago o Trueno. Cada criatura en el área debe hacer una salvación de Destreza contra tu CD de Concentración: sufre daño igual a 3 tiradas de tu dado de Artes Marciales si falla, o la mitad si tiene éxito.',
    },
    {
      level: 11,
      name: 'Zancada de los Elementos (Stride of the Elements)',
      desc: 'Mientras tu Sintonía Elemental esté activa, obtienes una velocidad de vuelo y una velocidad de nado iguales a tu velocidad terrestre.',
    },
    {
      level: 17,
      name: 'Epítome Elemental (Elemental Epitome)',
      desc: 'Mientras tu Sintonía Elemental esté activa obtienes tres mejoras: Resistencia Elemental (eliges resistencia a Ácido, Frío, Fuego, Relámpago o Trueno, pudiendo cambiar el tipo elegido al inicio de cada turno), Paso Destructivo (cuando usas Paso del Viento, tu velocidad aumenta en +20 pies y cada criatura a 5 pies de ti en cualquier momento del movimiento hace salvación de Destreza o sufre 1 dado de Artes Marciales del tipo elemental elegido), y Golpes Potenciados (una vez por turno al impactar con un golpe desarmado infliges 1 dado extra de Artes Marciales de Ácido, Frío, Fuego, Relámpago o Trueno).',
    },
  ],
  'subclass-2024-warrior-of-the-open-hand': [
    {
      level: 3,
      name: 'Técnica de la Mano Abierta',
      desc: 'Cuando impactas a una criatura con un ataque concedido por Ráfaga de Golpes, aplicas uno de estos efectos: Desconcentrar (no puede realizar ataques de oportunidad hasta el inicio de su siguiente turno), Empujar (salvación de Fuerza o es empujada hasta 15 pies lejos de ti) o Derribar (salvación de Destreza o cae Tumbada).',
    },
    {
      level: 6,
      name: 'Plenitud del Cuerpo (Wholeness of Body 2024)',
      desc: 'Como Acción Adicional tiras un dado de Artes Marciales y recuperas esa cantidad + tu modificador de Sabiduría en puntos de golpe. Puedes usar este rasgo tantas veces como tu modificador de Sabiduría (mínimo 1) por descanso largo.',
    },
    {
      level: 11,
      name: 'Paso Flotante (Fleet Step)',
      desc: 'Cuando haces cualquier Acción Adicional distinta de Paso del Viento, también puedes usar Paso del Viento inmediatamente como parte de la misma Acción Adicional.',
    },
    {
      level: 17,
      name: 'Palma Trémula (Quivering Palm 2024)',
      desc: 'Al impactar con un golpe desarmado puedes gastar 4 Puntos de Concentración para fijar vibraciones letales durante tantos días como tu nivel de Monje. Cuando uses una acción (tuya) para detonarlas a cualquier distancia en el mismo plano, el objetivo hace salvación de Constitución: sufre 10d12 de daño de Fuerza si falla, o la mitad si supera.',
    },
  ],
  'subclass-2024-warrior-of-shadow': [
    {
      level: 3,
      name: 'Artes de las Sombras (Shadow Arts 2024)',
      desc: 'Aprendes el truco Ilusión Menor y obtienes Visión en la Oscuridad de 60 pies (o +60 pies si ya la poseías). Además, gastando solo 1 Punto de Concentración lanzas el conjuro Oscuridad sin componentes ni materiales; puedes ver a través de tu propia Oscuridad y moverla hasta 60 pies al inicio de cada uno de tus turnos sin usar acción.',
    },
    {
      level: 6,
      name: 'Paso de la Sombra (Shadow Step)',
      desc: 'Mientras estés en luz tenue u oscuridad, como Acción Adicional te teletransportas hasta 60 pies a otro espacio en luz tenue u oscuridad que puedas ver y ganas ventaja en tu próximo golpe desarmado antes del final del turno.',
    },
    {
      level: 11,
      name: 'Paso de la Sombra Mejorado',
      desc: 'Cuando usas Paso de la Sombra puedes gastar 1 Punto de Concentración para ignorar el requisito de estar o llegar a luz tenue u oscuridad, y puedes hacer un ataque desarmado inmediatamente después de teletransportarte.',
    },
    {
      level: 17,
      name: 'Capa de Sombras (Cloak of Shadows)',
      desc: 'Como Acción de Magia en luz tenue u oscuridad gastas 3 Puntos de Concentración para volverte Invisible y poder atravesar criaturas y objetos ocupados durante 1 minuto (o hasta luz brillante). Además puedes usar Ráfaga de Golpes sin gastar puntos mientras dure.',
    },
  ],
  'subclass-2024-warrior-of-mercy': [
    {
      level: 3,
      name: 'Manos de Sanación, Manos del Daño e Instrumentos de Misericordia',
      desc: 'Ganas competencia en Perspicacia, Medicina y Útiles de Herborista. Manos de Sanación (Acción de Magia gastando 1 Punto de Concentración, o reemplazando 1 ataque de Ráfaga de Golpes sin gastar puntos extra): tocas a una criatura y curas 1 dado de Artes Marciales + modificador de Sabiduría PG. Manos del Daño (1 vez por turno al impactar con golpe desarmado gastando 1 punto): infliges daño Necrótico adicional igual a 1 dado de Artes Marciales + Sabiduría.',
    },
    {
      level: 6,
      name: 'Toque del Médico (Physician’s Touch)',
      desc: 'Cuando usas Manos de Sanación puedes también eliminar Cegado, Ensordecido, Paralizado, Envenenado o Aturdido. Cuando usas Manos del Daño el objetivo queda Envenenado sin tirada de salvación hasta el final de tu próximo turno.',
    },
    {
      level: 11,
      name: 'Ráfaga de Curación y Daño',
      desc: 'Puedes usar Manos de Sanación reemplazando cualquier ataque de Ráfaga de Golpes sin coste adicional, y usar Manos del Daño con uno de tus golpes de Ráfaga sin gastar puntos extra (1 vez por turno).',
    },
    {
      level: 17,
      name: 'Mano de la Muerte Definitiva',
      desc: 'Como Acción de Magia gastas 5 Puntos de Concentración para devolver a la vida a una criatura muerta hace 24 horas o menos, restaurando 4d10 + Sabiduría PG y curándole Cegado, Ensordecido, Paralizado, Envenenado y Aturdido (1 vez por descanso largo).',
    },
  ],

  // ---------------- BÁRBARO (PHB 2024) ----------------
  'subclass-2024-berserker': [
    { level: 3, name: 'Frenesí (Frenzy 2024)', desc: 'Si usas Ataque Temerario mientras estás en Furia, infliges tantos d6 de daño adicional como tu bonificador de Furia al primer objetivo que golpees en tu turno (sin sufrir Agotamiento).' },
    { level: 6, name: 'Furia Irracional', desc: 'Eres inmune a los estados Hechizado y Asustado mientras tu Furia está activa; si ya los sufrías al entrar en Furia, quedan suprimidos.' },
    { level: 10, name: 'Represalia (Retaliation)', desc: 'Cuando recibes daño de una criatura a 5 pies de ti, puedes usar tu Reacción para hacer un ataque cuerpo a cuerpo contra ella.' },
    { level: 14, name: 'Presencia Intimidante (Intimidating Presence)', desc: 'Como Acción Adicional fuerzas a enemigos a 30 pies a hacer salvación de Sabiduría (CD 8 + Fuerza + Competencia) o quedan Asustados durante 1 minuto (1 vez por descanso largo, o recargable gastando 1 Furia).' },
  ],
  'subclass-2024-wild-heart': [
    { level: 3, name: 'Habla Animal y Furia de lo Salvaje', desc: 'Tienes Hablar con Animales y Sentido de la Bestia como rituales. Al activar Furia eliges espíritu: Oso (resistencia a todo daño excepto Fuerza, Necrótico, Psíquico y Radiante), Águila (Destrabarse y Correr como Acción Adicional) o Lobo (aliados ganan ventaja cuerpo a cuerpo contra enemigos a 5 pies de ti).' },
    { level: 6, name: 'Aspecto de lo Salvaje', desc: 'Eliges aspecto permanente tras cada descanso largo: Búho (Visión Oscura 60/+60 pies), Pantera (velocidad de escalar igual a terrestre) o Salmón (velocidad de nadar igual a terrestre).' },
    { level: 10, name: 'Hablar con la Naturaleza', desc: 'Aprendes el conjuro Comulgar con la Naturaleza como ritual usando Sabiduría.' },
    { level: 14, name: 'Poder de lo Salvaje', desc: 'En Furia eliges poder: Halcón (mientras estés en Furia y no lleves armadura, obtienes velocidad de vuelo igual a tu velocidad terrestre), León (enemigos a 5 pies tienen desventaja atacando a tus aliados) o Carnero (al impactar cuerpo a cuerpo derribas a objetivos Grandes o menores).' },
  ],
  'subclass-2024-world-tree': [
    { level: 3, name: 'Vitalidad del Árbol del Mundo', desc: 'Al entrar en Furia ganas PG temporales iguales a tu nivel de Bárbaro. Además, al inicio de cada uno de tus turnos en Furia puedes otorgar a un aliado a 10 pies 1d6 PG temporales por cada punto de tu bono de Furia (2d6 a nivel 3, 3d6 a nivel 9, 4d6 a nivel 16).' },
    { level: 6, name: 'Ramas del Árbol del Mundo', desc: 'En Furia, cuando una criatura que puedas ver inicia su turno a 30 pies o menos, puedes usar tu Reacción para forzarla a superar una salvación de Fuerza o teletransportarla a un espacio vacío a 5 pies de ti reduciendo su velocidad a 0 hasta el final del turno.' },
    { level: 10, name: 'Raíces Agitadoras del Árbol', desc: 'Tu alcance con armas cuerpo a cuerpo pesadas o versátiles aumenta en +10 pies en tu turno y puedes aplicarles las maestrías Empujar (Push) o Derribar (Topple) al impactar.' },
    { level: 14, name: 'Viaje por el Árbol del Mundo', desc: 'Al iniciar Furia y como Acción Adicional en cada turno puedes teletransportarte hasta 60 pies. Una vez por Furia puedes ampliar el teletransporte a 150 pies y llevar contigo hasta 6 aliados situados a 10 pies de ti.' },
  ],
  'subclass-2024-zealot': [
    { level: 3, name: 'Furia Divina y Guerrero de los Dioses', desc: 'El primer impacto en tu turno en Furia inflige 1d6 + mitad de nivel de Bárbaro de daño Radiante o Necrótico. Además tienes una reserva de curación de 4d12 (sube a 7d12 en nivel 17) que puedes usar como Acción Adicional para curarte.' },
    { level: 6, name: 'Concentración Fanática', desc: 'Una vez por Furia, si fallas una tirada de salvación puedes repetirla sumando tu bonificador de Furia al resultado.' },
    { level: 10, name: 'Presencia Fanática', desc: 'Como Acción Adicional lanzas un grito de guerra otorgando ventaja en tiradas de ataque y salvaciones a hasta 10 aliados a 60 pies hasta el inicio de tu siguiente turno (1 vez por descanso largo o gastando 1 uso de Furia).' },
    { level: 14, name: 'Furia de los Dioses', desc: 'Al activar tu Furia puedes asumir una forma divina durante 1 minuto (1 vez por descanso largo): obtienes velocidad de vuelo con levitación, resistencia a daño Necrótico, Psíquico y Radiante, y como Reacción cuando tú o una criatura a 30 pies vaya a caer a 0 PG puedes gastar 1 uso de Furia para fijar sus PG en tu nivel de Bárbaro.' },
  ],

  // ---------------- BARDO (PHB 2024) ----------------
  'subclass-2024-college-of-dance': [
    { level: 3, name: 'Elegancia Deslumbrante', desc: 'Mientras no lleves armadura ni escudo, tu CA es 10 + Destreza + Carisma. Además, siempre que gastes un uso de Inspiración Bárdica puedes realizar un golpe desarmado como parte de esa misma acción usando Destreza y tu dado de Inspiración Bárdica como daño.' },
    { level: 6, name: 'Movimiento Inspirador y Juego de Pies en Tándem', desc: 'Movimiento Inspirador: como Reacción cuando un enemigo termina su movimiento a 5 pies de ti, gastas Inspiración Bárdica para que tú y un aliado a 30 pies os mováis mitad de velocidad sin ataques de oportunidad. Juego de Pies en Tándem: al tirar Iniciativa puedes gastar un uso de Inspiración Bárdica para sumar el resultado del dado a tu Iniciativa y a la de tus aliados a 30 pies que puedan verte u oírte.' },
    { level: 14, name: 'Evasión Líder (Leading Evasion)', desc: 'Cuando realizas una salvación de Destreza para mitad de daño, no sufres daño si tienes éxito y solo sufres mitad si fallas; además puedes compartir este beneficio con cualquier criatura a 5 pies de ti que realice esa misma salvación (requiere no estar Incapacitado).' },
  ],
  'subclass-2024-college-of-glamour': [
    { level: 3, name: 'Seducción de los Fey y Manto de Inspiración', desc: 'Siempre preparas Encantar Persona e Imagen Espejada; cuando lances Encantamiento o Ilusión fuerzas salvación de Sabiduría o Hechizas/Asustas 1 min. Manto de Inspiración: Acción Adicional gastando Inspiración para otorgar 2 dados de Inspiración en PG temporales a aliados y que puedan moverse su velocidad como Reacción sin oportunidad.' },
    { level: 6, name: 'Manto de Majestad', desc: 'Tienes preparado Orden Imperiosa y puedes lanzarlo sin ranura como Acción Adicional cada turno durante 1 minuto (1 vez por descanso largo o gastando ranura Nv 3+).' },
    { level: 14, name: 'Inquebrantable Majestad', desc: 'Como Acción Adicional durante 1 minuto (1 vez por descanso corto o largo), la primera vez en un turno que una criatura te impacte con una tirada de ataque debe superar una salvación de Carisma contra tu CD de conjuros o el ataque falla en su lugar.' },
  ],
  'subclass-2024-college-of-lore': [
    { level: 3, name: 'Competencias Adicionales y Palabras Cortantes', desc: 'Ganas competencia en tres habilidades cualesquiera. Palabras Cortantes: Reacción a 60 pies restando tu dado de Inspiración Bárdica a un ataque, prueba de característica o tirada de daño enemiga.' },
    { level: 6, name: 'Descubrimientos Mágicos', desc: 'Aprendes dos conjuros cualesquiera de Clérigo, Druida o Mago que puedas lanzar; están siempre preparados y puedes cambiar uno cada vez que subas de nivel de Bardo.' },
    { level: 14, name: 'Habilidad Inigualable', desc: 'Cuando falles una prueba de característica o ataque puedes gastar un uso de Inspiración Bárdica y sumarlo a tu tirada; si aún así fallas, no consumes el uso.' },
  ],
  'subclass-2024-college-of-valor': [
    { level: 3, name: 'Entrenamiento Marcial e Inspiración de Combate', desc: 'Ganas competencia en armaduras medias, escudos y armas marciales (puedes usar tus armas como foco arcano). Tus aliados pueden gastar tu Inspiración Bárdica sumándola a tiradas de daño o como Reacción a su CA contra un ataque.' },
    { level: 6, name: 'Ataque Adicional (Valor 2024)', desc: 'Atacas dos veces cuando usas Atacar y puedes sustituir uno de esos ataques por el lanzamiento de un truco de 1 acción.' },
    { level: 14, name: 'Magia de Batalla', desc: 'Tras usar tu acción para lanzar un conjuro, puedes realizar un ataque de arma como Acción Adicional.' },
  ],

  // ---------------- CLÉRIGO (PHB 2024) ----------------
  'subclass-2024-life-domain': [
    { level: 3, name: 'Discípulo de la Vida y Preservar la Vida', desc: 'Conjuros de Dominio siempre preparados (Bendición, Curar Heridas, Auxilio, Restablecimiento Menor, Palabra de Curación Masiva, Revivir, Aura de Vida, Guarda contra la Muerte, Curar Heridas en Masa y Restablecimiento Mayor según nivel). Al curar con una ranura añades 2 + nivel de conjuro PG extra. Preservar la Vida (Canalizar Divinidad): repartes 5 veces tu nivel de Clérigo en curación hasta la mitad de los PG máximos.' },
    { level: 6, name: 'Sanador Bendito', desc: 'Cuando lanzas un conjuro de curación de nivel 1+ sobre otra criatura, tú mismo recuperas 2 + nivel de conjuro puntos de golpe.' },
    { level: 17, name: 'Curación Suprema', desc: 'En lugar de tirar dados para curar con tus conjuros o con Canalizar Divinidad (como Preservar la Vida), siempre aplicas el valor máximo posible de cada dado.' },
  ],
  'subclass-2024-light-domain': [
    { level: 3, name: 'Destello Protector y Resplandor del Alba', desc: 'Destello Protector (Reacción a 30 pies, usos = Sabiduría): impones desventaja a un ataque contra ti o un aliado. Resplandor del Alba (Canalizar Divinidad): esfera de 30 pies que disipa oscuridad mágica e inflige 2d10 + nivel de Clérigo de daño Radiante (salvación CON mitad). Conjuros de Dominio incluyen Manos Ardientes, Fuego Feérico, Rayo Abrasador, Ver Invisibilidad, Luz del Día y Bola de Fuego.' },
    { level: 6, name: 'Destello Protector Mejorado', desc: 'Recuperas usos de Destello Protector también en descansos cortos, y el objetivo protegido gana 2d6 + Sabiduría en puntos de golpe temporales.' },
    { level: 17, name: 'Corona de Luz', desc: 'Como Acción de Magia emanas luz solar brillante en un radio de 60 pies durante 1 minuto (y luz tenue 30 pies más; usos = Mod. Sabiduría por descanso largo): los enemigos dentro de la luz brillante tienen desventaja en salvaciones contra Resplandor del Alba y cualquier conjuro que inflija daño de Fuego o Radiante.' },
  ],
  'subclass-2024-trickery-domain': [
    { level: 3, name: 'Bendición del Embaucador e Invocar Duplicidad', desc: 'Bendición del Embaucador (sin uso limitado): otorgas ventaja en Sigilo a ti o a un aliado a 30 pies hasta tu próximo descanso largo. Invocar Duplicidad (Acción Adicional con Canalizar Divinidad, sin requerir concentración en 2024): creas un doble ilusorio de 1 min para lanzar conjuros desde él y ganar ventaja cuerpo a cuerpo.' },
    { level: 6, name: 'Transposición del Embaucador', desc: 'Al crear o mover tu duplicado como Acción Adicional puedes teletransportarte intercambiando posiciones con él hasta a 30 pies.' },
    { level: 17, name: 'Duplicidad Mejorada', desc: 'Tus aliados también ganan ventaja al atacar cerca de tu duplicado, y al terminar la ilusión curas tantos PG como tu nivel de Clérigo a ti o un aliado cercano.' },
  ],
  'subclass-2024-war-domain': [
    { level: 3, name: 'Sacerdote de la Guerra y Golpe Guiado', desc: 'Sacerdote de la Guerra: como Acción Adicional (sin necesidad de usar Atacar) realizas un ataque de arma o desarmado (usos = Sabiduría por descanso corto o largo). Golpe Guiado: gastas Canalizar Divinidad (+10 al ataque para ti o aliado a 30 pies).' },
    { level: 6, name: 'Bendición del Dios de la Guerra', desc: 'Gastas Canalizar Divinidad para lanzar Escudo de Fe o Arma Espiritual sin gastar ranura ni requerir concentración.' },
    { level: 17, name: 'Avatar de la Batalla', desc: 'Obtienes resistencia permanente al daño Contundente, Perforante y Cortante.' },
  ],

  // ---------------- DRUIDA (PHB 2024) ----------------
  'subclass-2024-circle-of-the-land': [
    { level: 3, name: 'Conjuros de Tierra y Ayuda de la Tierra', desc: 'Eliges un bioma tras cada descanso largo (Árido, Polar, Templado o Tropical) con su lista preparada. Ayuda de la Tierra (Canalizar Forma Salvaje): esfera de 10 pies a 60 pies donde cada criatura elegida supera salvación de Constitución o sufre 2d6 de daño Necrótico (mitad si supera) y una criatura elegida recupera 2d6 PG (escala a 3d6 en Nv 10 y 4d6 en Nv 14).' },
    { level: 6, name: 'Recuperación Natural', desc: 'Lanzas 1 conjuro de nivel 1+ de tu círculo gratis (1 vez por descanso largo) sin ranura, y tras un descanso corto recuperas ranuras de nivel combinado igual o inferior a la mitad de tu nivel de Druida (ninguna de nivel 6+).' },
    { level: 10, name: 'Custodio de la Naturaleza', desc: 'Eres inmune a Envenenado y ganas resistencia al tipo de daño asociado a tu tierra elegida (Fuego, Frío, Relámpago o Veneno).' },
    { level: 14, name: 'Santuario de la Naturaleza', desc: 'Gastas 1 Forma Salvaje (como Acción de Magia a hasta 120 pies, reubicable 60 pies como Acción Adicional) para invocar un santuario de 15 pies donde aliados tienen Cobertura Media y la resistencia elemental de tu tierra.' },
  ],
  'subclass-2024-circle-of-the-moon': [
    { level: 3, name: 'Formas del Círculo y Conjuros de la Luna', desc: 'Adoptas bestias de VD hasta tu nivel de Druida dividido entre 3 (mínimo VD 1). En Forma Salvaje tu CA mínima es 13 + Sabiduría y ganas 3 veces tu nivel de Druida en PG temporales. Además preparas conjuros lunares (Curar Heridas, Rayo Lunar, Conjurar Animales) lanzables transformado.' },
    { level: 6, name: 'Formas Lunares Mejoradas', desc: 'Tus ataques en Forma Salvaje pueden infligir daño Radiante en lugar de su daño habitual, y sumas tu modificador de Sabiduría a las tiradas de salvación de Constitución.' },
    { level: 10, name: 'Paso Lunar', desc: 'Como Acción Adicional gastas 1 Forma Salvaje para teletransportarte hasta 30 pies y ganar ventaja en tu próximo ataque.' },
    { level: 14, name: 'Forma Lunar', desc: 'Una vez por turno tus ataques en Forma Salvaje infligen +2d10 de daño Radiante y al usar Paso Lunar puedes teletransportar contigo a un aliado dispuesto.' },
  ],
  'subclass-2024-circle-of-the-sea': [
    { level: 3, name: 'Ira del Mar y Conjuros del Mar', desc: 'Como Acción Adicional gastas 1 Forma Salvaje para rodearte de una emanación marina de 5 pies durante 10 min: al activarla y como Acción Adicional en cada turno, un enemigo dentro hace salvación de Constitución o sufre tantos d6 de daño Frío como tu modificador de Sabiduría y es empujado 15 pies.' },
    { level: 6, name: 'Afinidad Acuática', desc: 'La emanación de Ira del Mar crece a 10 pies, respiras bajo el agua y obtienes velocidad de nadar igual a tu velocidad terrestre.' },
    { level: 10, name: 'Nacido de la Tormenta', desc: 'Mientras Ira del Mar está activa tienes velocidad de vuelo igual a tu velocidad terrestre y resistencia a Frío, Relámpago y Trueno.' },
    { level: 14, name: 'Bendición del Océano', desc: 'Puedes proyectar tu emanación de Ira del Mar alrededor de un aliado dispuesto a 60 pies y compartirle todas tus resistencias elementales.' },
  ],
  'subclass-2024-circle-of-the-stars': [
    { level: 3, name: 'Mapa Estelar y Forma Estelar', desc: 'Aprendes Guía y tienes Saeta Guía preparada con usos gratis iguales a Sabiduría por descanso largo. Como Acción Adicional gastas Forma Salvaje para asumir una constelación durante 10 min: Arquero (ataque a distancia 1d8 + Sabiduría radiante como Acción Adicional), Cáliz (+1d8 + Sabiduría al curar con ranura) o Dragón (tirada mínima de 10 en Inteligencia, Sabiduría y concentración).' },
    { level: 6, name: 'Augurio Cósmico', desc: 'Tras un descanso largo tiras un d6 (par = Bienaventuranza, impar = Desdicha): como Reacción a 30 pies sumas o restas 1d6 a cualquier tirada de ataque, prueba o salvación (usos = Sabiduría por descanso largo).' },
    { level: 10, name: 'Constelaciones Centelleantes', desc: 'Los dados de Arquero y Cáliz suben a 2d8 + Sabiduría, Dragón gana velocidad de vuelo de 20 pies y flotación, y al inicio de cada turno puedes cambiar de constelación gratis.' },
    { level: 14, name: 'Lleno de Estrellas', desc: 'Mientras estés en Forma Estelar eres parcialmente incorpóreo y obtienes resistencia al daño Contundente, Perforante y Cortante.' },
  ],

  // ---------------- GUERRERO (PHB 2024) ----------------
  'subclass-2024-champion': [
    { level: 3, name: 'Crítico Mejorado y Atleta Sobresaliente', desc: 'Consigues golpe crítico con 19 o 20 en el d20. Además tienes ventaja en Iniciativa y pruebas de Fuerza (Atletismo), y tras hacer un crítico puedes moverte hasta mitad de velocidad sin ataques de oportunidad.' },
    { level: 7, name: 'Estilo de Combate Adicional', desc: 'Aprendes una segunda Dote de Estilo de Combate a tu elección.' },
    { level: 10, name: 'Guerrero Heroico', desc: 'Al inicio de cada uno de tus turnos en combate, si no tienes Inspiración Heroica, la obtienes automáticamente.' },
    { level: 15, name: 'Crítico Superior', desc: 'Tus ataques con armas y golpes desarmados logran golpe crítico con 18, 19 o 20.' },
    { level: 18, name: 'Superviviente', desc: 'Tienes ventaja en salvaciones contra la muerte (un 18-20 cuenta como 20 natural). Además, al inicio de tu turno con la mitad de PG o menos recuperas 5 + Constitución puntos de golpe.' },
  ],
  'subclass-2024-battle-master': [
    { level: 3, name: 'Superioridad en Combate y Estudiante de la Guerra', desc: 'Obtienes 4 Dados de Superioridad d8 (suben a 5 en Nv 7 y 6 en Nv 15; d10 en Nv 10 y d12 en Nv 18; recarga en descanso corto o largo) y 3 Maniobras tácticas (+2 en Nv 7, 10 y 15). Además ganas competencia con una herramienta artesanal y una habilidad.' },
    { level: 7, name: 'Conoce a tu Enemigo (2024)', desc: 'Como Acción Adicional a 30 pies descubres si un enemigo tiene Inmunidades, Resistencias o Vulnerabilidades (1 vez por descanso largo o recargable con 1 Dado de Superioridad).' },
    { level: 10, name: 'Superioridad en Combate Mejorada', desc: 'Tus Dados de Superioridad aumentan de d8 a d10.' },
    { level: 15, name: 'Implacable (Relentless 2024)', desc: 'Una vez por turno, cuando ejecutas una Maniobra que requiera gastar un Dado de Superioridad, puedes tirar 1d8 en su lugar sin gastar ningún dado de tu reserva.' },
    { level: 18, name: 'Superioridad en Combate Suprema', desc: 'Tus Dados de Superioridad aumentan a d12.' },
  ],
  'subclass-2024-eldritch-knight': [
    { level: 3, name: 'Conjuros de Mago (Sin Restricción) y Vínculo Bélico', desc: 'Aprendes 2 trucos y conjuros de Mago de cualquier escuela usando Inteligencia. Además vinculas hasta 2 armas que no pueden ser desarmadas y convocas a tu mano como Acción Adicional.' },
    { level: 7, name: 'Magia de Guerra (War Magic 2024)', desc: 'Cuando usas la acción de Atacar puedes sustituir uno de tus ataques por el lanzamiento de un truco de Mago con tiempo de 1 acción.' },
    { level: 10, name: 'Golpe Arcano', desc: 'Al impactar a una criatura con un ataque de arma, tiene desventaja en la siguiente tirada de salvación que haga contra un conjuro que lances antes del final de tu siguiente turno.' },
    { level: 15, name: 'Carga Arcana', desc: 'Al activar Oleada de Acción puedes teletransportarte hasta 30 pies antes o después de la acción adicional.' },
    { level: 18, name: 'Magia de Guerra Mejorada', desc: 'Cuando realizas la acción de Atacar puedes sustituir dos de tus ataques por el lanzamiento de un conjuro de Mago de nivel 1 o 2.' },
  ],
  'subclass-2024-psi-warrior': [
    { level: 3, name: 'Poder Psiónico', desc: 'Reserva de Dados Psiónicos d6 igual al doble de tu bono de competencia (suben a d8 en Nv 5, d10 en Nv 11 y d12 en Nv 17) para Campo Protector (reducir daño en dado + INT), Golpe Psiónico (+dado + INT fuerza) y Movimiento Telequinético.' },
    { level: 7, name: 'Adepto Telequinético', desc: 'Acción Adicional: obtienes velocidad de vuelo igual al doble de tu velocidad hasta fin de turno. Además Golpe Psiónico puede empujar 10 pies o derribar en salvación de Fuerza.' },
    { level: 10, name: 'Mente Guardada', desc: 'Obtienes resistencia al daño Psíquico y gastando 1 Dado Psiónico al iniciar tu turno eliminas los estados Hechizado y Asustado sobre ti.' },
    { level: 15, name: 'Baluarte de Fuerza', desc: 'Acción Adicional gastando 1 Dado Psiónico: otorgas Cobertura Media a ti y hasta Inteligencia aliados a 30 pies durante 1 minuto.' },
    { level: 18, name: 'Maestro Telequinético', desc: 'Lanzas Telequinesis gratis (1 vez por descanso largo o por 1 Dado Psiónico) y mientras mantengas concentración haces 1 ataque con arma como Acción Adicional cada turno.' },
  ],

  // ---------------- PALADÍN (PHB 2024) ----------------
  'subclass-2024-devotion': [
    { level: 3, name: 'Arma Sagrada y Conjuros de Devoción', desc: 'Arma Sagrada (Canalizar Divinidad al realizar Atacar, sin consumir acción): tu arma añade tu modificador de Carisma al ataque durante 10 min, emite luz brillante de 20 pies y puede hacer daño Radiante. Conjuros: Protección contra el Bien y el Mal, Escudo de Fe.' },
    { level: 7, name: 'Aura de Devoción', desc: 'Tú y tus aliados dentro de tu Aura de Protección tenéis inmunidad al estado Hechizado.' },
    { level: 15, name: 'Castigo de Protección', desc: 'Cuando usas Castigo Divino tú y los aliados dentro de tu Aura de Protección ganáis Cobertura Media hasta el inicio de tu siguiente turno.' },
    { level: 20, name: 'Nimbus Sagrado', desc: 'Como Acción Adicional emanas luz solar en tu Aura de Protección por 10 minutos: ventaja en salvaciones contra diablos/no muertos y tu modificador de Carisma + tu Bono de Competencia de daño Radiante automático al inicio del turno enemigo.' },
  ],
  'subclass-2024-ancients': [
    { level: 3, name: 'Ira de la Naturaleza y Conjuros de los Antiguos', desc: 'Ira de la Naturaleza (Acción de Magia con Canalizar Divinidad): enredaderas a 15 pies apresan enemigos durante 1 minuto (salvación de Fuerza). Conjuros: Impacto Atrapador (Ensnaring Strike), Hablar con los Animales, Paso Brumoso, Rayo Lunar (Moonbeam).' },
    { level: 7, name: 'Aura de Custodia', desc: 'Tú y tus aliados dentro de tu Aura de Protección obtenéis resistencia al daño Necrótico, Psíquico y Radiante.' },
    { level: 15, name: 'Centinela Inmortal', desc: 'Cuando caes a 0 PG quedas en su lugar con tres veces tu nivel de Paladín en puntos de golpe (1 vez por descanso largo).' },
    { level: 20, name: 'Campeón Anciano', desc: 'Acción Adicional por 1 minuto: regeneras 10 PG por turno, lanzas conjuros de Paladín como Acción Adicional y los enemigos tienen desventaja en salvaciones dentro de tu aura.' },
  ],
  'subclass-2024-vengeance': [
    { level: 3, name: 'Voto de Enemistad (2024) y Conjuros de Venganza', desc: 'Voto de Enemistad (Canalizar Divinidad al realizar Atacar): ganas ventaja en todos los ataques contra esa criatura durante 1 min, y si cae a 0 PG puedes trasladar el voto a otro enemigo a 30 pies sin coste. Conjuros: Perdición, Marca del Cazador, Paso Brumoso, Inmovilizar Persona.' },
    { level: 7, name: 'Vengador Implacable', desc: 'Cuando aciertas un ataque de oportunidad tu velocidad aumenta en +20 pies y puedes moverte hasta la mitad de tu velocidad sin provocar ataques de oportunidad.' },
    { level: 15, name: 'Alma de Venganza', desc: 'Cuando el objetivo de tu Voto de Enemistad realiza o falla un ataque, usas tu Reacción para hacer un ataque cuerpo a cuerpo contra él.' },
    { level: 20, name: 'Ángel Vengador', desc: 'Acción Adicional por 10 min: ganas velocidad de vuelo de 60 pies y emanas un aura de terror de 30 pies con ventaja contra enemigos Asustados.' },
  ],
  'subclass-2024-glory': [
    { level: 3, name: 'Atleta Incomparable y Castigo Inspirador', desc: 'Atleta Incomparable (Canalizar Divinidad 1 hora): ventaja en Atletismo y Acrobacias, salto aumentado en 10 pies y capacidad de carga duplicada. Castigo Inspirador: al usar Castigo Divino repartes 2d8 + nivel de Paladín en PG temporales.' },
    { level: 7, name: 'Aura de Alacridad', desc: 'Tu velocidad base aumenta en +10 pies y cualquier aliado que inicie su turno a 5 pies de ti (10 pies a Nv 18) gana +10 pies de velocidad.' },
    { level: 15, name: 'Defensa Gloriosa', desc: 'Como Reacción sumas tu Carisma a la CA contra un ataque a 10 pies; si hace fallar el ataque haces un contraataque gratis.' },
    { level: 20, name: 'Leyenda Viviente', desc: 'Acción Adicional por 10 min: ganas ventaja en pruebas de Carisma, conviertes un ataque fallado en impacto 1 vez por turno y repites una salvación fallida como Reacción.' },
  ],

  // ---------------- EXPLORADOR (PHB 2024) ----------------
  'subclass-2024-beast-master': [
    { level: 3, name: 'Compañero Primigenio', desc: 'Invocas una Bestia de la Tierra, del Mar o del Cielo (PG = 5 + 5×Nivel Explorador, usa tu bono de competencia). Actúa en tu turno y la comandas como Acción Adicional o sacrificando uno de tus ataques.' },
    { level: 7, name: 'Entrenamiento Excepcional', desc: 'Como Acción Adicional ordenas a tu bestia Correr, Destrabarse, Esquivar o Ayudar; sus ataques cuentan como daño de Fuerza si lo deseas.' },
    { level: 11, name: 'Furia Bestial', desc: 'Cuando ordenas atacar a tu bestia puede ejecutar dos ataques de golpe bestial, y el primero inflige +1d6 extra si el objetivo tiene tu Marca del Cazador.' },
    { level: 15, name: 'Compartir Conjuros', desc: 'Cualquier conjuro de rango Personal que lances sobre ti afecta también a tu compañero bestial si está a 30 pies.' },
  ],
  'subclass-2024-fey-wanderer': [
    { level: 3, name: 'Golpes Pavorosos y Glamour de Otro Mundo', desc: '1 vez por turno al impactar infliges +1d4 daño Psíquico (sube a 1d6 a Nv 11). Sumas Sabiduría a todas las pruebas de Carisma y ganas competencia en Engaño, Interpretación o Persuasión.' },
    { level: 7, name: 'Giro Seductor', desc: 'Tienes ventaja en salvaciones contra Hechizado y Asustado. Como Reacción cuando alguien a 120 pies supera una salvación contra Hechizado o Asustado, fuerzas a otra criatura a hacer salvación de Sabiduría o sufrir ese efecto.' },
    { level: 11, name: 'Refuerzos Feéricos', desc: 'Lanzas Invocar Fey (Summon Fey) sin componentes ni concentración (dura 1 min) una vez al día sin ranura.' },
    { level: 15, name: 'Vagabundo Brumoso', desc: 'Lanzas Paso Brumoso gratis tantas veces como tu modificador de Sabiduría y puedes llevar contigo a un aliado dispuesto a 5 pies.' },
  ],
  'subclass-2024-gloom-stalker': [
    { level: 3, name: 'Golpe Pavoroso y Emboscador Umbrío', desc: 'Ganas +Sabiduría a Iniciativa, +10 pies en tu primer turno y Visión en la Oscuridad 60/+60 pies siendo invisible a criaturas que dependan de ella en oscuridad. 1 vez por turno infliges +2d6 Psíquico (usos = Sabiduría).' },
    { level: 7, name: 'Mente Férrea', desc: 'Obtienes competencia en tiradas de salvación de Sabiduría (o Inteligencia/Carisma si ya la tenías).' },
    { level: 11, name: 'Furia del Acechador', desc: 'El daño de Golpe Pavoroso sube a 2d8 y al usarlo desatas un ataque adicional contra otra criatura cercana o aterras en área de 10 pies.' },
    { level: 15, name: 'Esquiva Sombría', desc: 'Como Reacción impones desventaja a un ataque entrante y luego te teletransportas hasta 30 pies a un espacio desocupado.' },
  ],
  'subclass-2024-hunter': [
    { level: 3, name: 'Sabiduría del Cazador y Presa del Cazador', desc: 'Cuando aplicas Marca del Cazador conoces de inmediato todas las Inmunidades, Resistencias y Vulnerabilidades de la presa. Además eliges Matacolosos (+1d8 si el enemigo está herido) o Rompehordas (ataque extra a enemigo adyacente).' },
    { level: 7, name: 'Tácticas Defensivas', desc: 'Eliges Defensa contra la Horda (desventaja en ataques de oportunidad contra ti) o Defensa contra Ataques Múltiples (+4 CA tras recibir impacto de un mismo atacante).' },
    { level: 11, name: 'Presa del Cazador Superior', desc: 'El daño adicional de Marca del Cazador se aplica también 1 vez por turno a una segunda criatura situada a 30 pies del objetivo principal.' },
    { level: 15, name: 'Defensa Superior del Cazador', desc: 'Cuando recibes daño puedes usar tu Reacción para darte Resistencia a ese daño hasta el final del turno actual.' },
  ],

  // ---------------- PÍCARO (PHB 2024) ----------------
  'subclass-2024-thief': [
    { level: 3, name: 'Manos Rápidas y Trabajo en Altura', desc: 'Usas Juego de Manos o activas la acción de Usar Objeto (incluido activar objetos mágicos con Acción Mágica) como Acción Adicional. Ganas velocidad de escalada igual a tu velocidad terrestre y calculas distancia de salto con Destreza.' },
    { level: 9, name: 'Sigilo Supremo', desc: 'Desbloqueas una nueva opción de Golpe Astuto: Ataque Sigiloso (-1d6 para permanecer escondido tras atacar si terminas tras cobertura) y tienes ventaja en Sigilo al moverte media velocidad.' },
    { level: 13, name: 'Usar Dispositivos Mágicos', desc: 'Sintonizas hasta 4 objetos mágicos, puedes usar cualquier pergamino de conjuros sin restricción de clase usando Inteligencia, y tienes probabilidad 1/6 de no gastar cargas al activar objetos.' },
    { level: 17, name: 'Reflejos de Ladrón', desc: 'Durante la primera ronda de cualquier combate realizas dos turnos completos: uno en tu Iniciativa y el segundo con tu Iniciativa -10.' },
  ],
  'subclass-2024-assassin': [
    { level: 3, name: 'Asesinar y Herramientas de Asesino', desc: 'Ganas ventaja en Iniciativa y en todas las tiradas de ataque contra enemigos que aún no hayan actuado en combate, infligiendo daño adicional igual a tu nivel de Pícaro en el primer impacto de la ronda inicial. Ganas Kits de Disfraz y Veneno.' },
    { level: 9, name: 'Maestría de Infiltración (Mímica Magistral y Puntería Móvil)', desc: 'Puedes imitar con total fidelidad el habla, la escritura o ambas de otra persona tras estudiarla al menos 1 hora, y usar Apuntar con Firmeza (Steady Aim) ya no reduce tu velocidad a 0.' },
    { level: 13, name: 'Armas Envenenadas', desc: 'Cuando usas la opción de Golpe Astuto de Veneno, inflige automáticamente 2d6 daño de Veneno adicional e ignora resistencia al veneno.' },
    { level: 17, name: 'Golpe Letal (Death Strike)', desc: 'En tu primer turno contra un enemigo que no ha actuado, el objetivo supera salvación de Constitución o sufre el doble de todo el daño infligido por ese ataque.' },
  ],
  'subclass-2024-arcane-trickster': [
    { level: 3, name: 'Conjuros de Mago (Sin Restricción) y Mano de Mago Ladrona', desc: 'Lanzas conjuros de Mago de cualquier escuela usando Inteligencia. Tu Mano de Mago es invisible y puede robar bolsillos o usar herramientas de ladrón como Acción Adicional a 30 pies.' },
    { level: 9, name: 'Emboscada Mágica', desc: 'Si estás Escondido cuando lanzas un conjuro contra un enemigo, éste tiene desventaja en cualquier salvación contra ese conjuro.' },
    { level: 13, name: 'Embaucador Versátil', desc: 'Cuando usas el efecto Tropiezo de Golpe Astuto puedes además forzar a otro enemigo a 5 pies de tu Mano de Mago a recibir el mismo efecto de derribo.' },
    { level: 17, name: 'Ladrón de Conjuros', desc: 'Como Reacción robas la fórmula de un conjuro que acabe de afectarte (1 vez por descanso largo).' },
  ],
  'subclass-2024-soulknife': [
    { level: 3, name: 'Poder Psiónico y Cuchillas Psíquicas', desc: 'Reserva de Dados Psiónicos d6->d12 (Espíritu Psíquico +dado en habilidades falladas y Susurros Psíquicos telepáticos). Manifiestas cuchillas psíquicas sutiles y arrojadizas (60 pies, 1d6 Psíquico + 1d4 Psíquico adicional con Acción Adicional) que desaparecen sin dejar huella.' },
    { level: 9, name: 'Cuchillas del Alma', desc: 'Gastas 1 Dado Psiónico para sumar al ataque y convertir un fallo en impacto; o como Acción Adicional lanzas una cuchilla para teletransportarte hasta 10 × dado pies.' },
    { level: 13, name: 'Velo Psíquico', desc: 'Como Acción Invisible durante 1 hora (1 vez por descanso largo o por 1 Dado Psiónico).' },
    { level: 17, name: 'Desgarrar la Mente', desc: 'Si usas Ataque Furtivo con tu cuchilla psíquica gastas 1 Dado Psiónico y fuerzas salvación de Sabiduría o Aturdes al objetivo durante 1 minuto.' },
  ],

  // ---------------- HECHICERO (PHB 2024) ----------------
  'subclass-2024-aberrant-sorcery': [
    { level: 3, name: 'Conjuros Psiónicos y Mente Telepática', desc: 'Conjuros siempre preparados (Dardo Desesperado, Susurros Disonantes, Calmar Emociones, Detectar Pensamientos, Hambre de Hadar, Enviar). Hablas telepáticamente a 30 pies con una criatura durante minutos iguales a tu nivel.' },
    { level: 6, name: 'Hechicería Psiónica y Defensas Psíquicas', desc: 'Lanzas tus conjuros psiónicos gastando Puntos de Hechicería iguales a su nivel sin componentes verbales ni somáticos; ganas resistencia Psíquica y ventaja contra Hechizado y Asustado.' },
    { level: 14, name: 'Revelación en Carne', desc: 'Gastas 1+ Puntos de Hechicería por 10 min para ganar velocidad de vuelo con flotación, nadar, escurrirte por 1 pulgada o ver criaturas invisibles.' },
    { level: 18, name: 'Implosión Deformante', desc: 'Acción de Magia para teletransportarte hasta 120 pies dejando una anomalía de 30 pies que atrae y aplasta enemigos causando 3d10 de fuerza.' },
  ],
  'subclass-2024-clockwork-sorcery': [
    { level: 3, name: 'Conjuros Mecánicos y Restaurar Equilibrio', desc: 'Conjuros preparados (Alarma, Protección contra el Bien y el Mal, Auxilio, Restablecimiento Menor, Disipar Magia, Protección contra la Energía, Libertad de Movimiento, Invocar Constructo, Restablecimiento Mayor y Muro de Fuerza). Como Reacción (usos = Carisma) anulas cualquier ventaja o desventaja en una tirada d20 a 60 pies.' },
    { level: 6, name: 'Bastión de Ley', desc: 'Gastas 1 a 5 Puntos de Hechicería para crear un escudo protector de 1d8 por punto sobre ti o un aliado, absorbiendo daño entrante.' },
    { level: 14, name: 'Trance de Orden', desc: 'Acción Adicional por 1 minuto: tus tiradas d20 para ataques no pueden sufrir desventaja y cualquier resultado de 9 o menos cuenta como 10.' },
    { level: 18, name: 'Cabalgata Mecánica', desc: 'Acción de Magia en cubo de 30 pies: curas 100 PG repartidos, reparas objetos dañados y terminas conjuros de nivel 6 o inferior.' },
  ],
  'subclass-2024-draconic-sorcery': [
    { level: 3, name: 'Resiliencia Dracónica y Conjuros Dracónicos', desc: '+3 PG máximos al nivel 3 y +1 PG adicional por cada nivel de Hechicero superior, y tu CA sin armadura es 10 + Destreza + Carisma. Conjuros siempre preparados (Alterar el Propio Aspecto, Orbe Cromático, Orden Imperiosa, Aliento de Dragón, Miedo, Volar, Ojo Arcano, Encantar Monstruo, Conocimiento de Leyendas e Invocar Dragón) y hablas Dracónico.' },
    { level: 6, name: 'Afinidad Elemental', desc: 'Ganas resistencia permanente al daño elemental de tu ancestro dracónico y sumas tu Carisma al daño de cualquier conjuro de ese mismo elemento.' },
    { level: 14, name: 'Alas de Dragón', desc: 'Como Acción Adicional manifiestas alas dracónicas durante 1 hora ganando velocidad de vuelo de 60 pies (1 vez al día gratis o gastando 3 Puntos de Hechicería).' },
    { level: 18, name: 'Compañero Dragón', desc: 'Tienes Invocar Dragón (Summon Dragon) siempre preparado, puedes lanzarlo sin componentes ni concentración (1 minuto) y una vez gratis por descanso largo.' },
  ],
  'subclass-2024-wild-magic-sorcery': [
    { level: 3, name: 'Oleada de Magia Salvaje y Mareas del Caos', desc: 'Activa Mareas del Caos para darte ventaja en cualquier tirada d20; tu siguiente conjuro de Hechicero de nivel 1+ desencadena automáticamente una tabla renovada de Magia Salvaje y recarga el uso.' },
    { level: 6, name: 'Doblar la Suerte', desc: 'Como Reacción gastas 1 Punto de Hechicería (reducido a 1 en 2024!) para sumar o restar 1d4 a cualquier tirada de ataque, prueba o salvación cercana.' },
    { level: 14, name: 'Caos Controlado', desc: 'Siempre que lances un dado en la tabla de Magia Salvaje puedes tirar dos veces y elegir cuál de los dos efectos ocurre.' },
    { level: 18, name: 'Oleada Domada (Tamed Surge)', desc: '1 vez por descanso largo puedes elegir exactamente qué efecto de la tabla de Magia Salvaje ocurre al lanzar un conjuro.' },
  ],

  // ---------------- BRUJO (PHB 2024) ----------------
  'subclass-2024-archfey-patron': [
    { level: 3, name: 'Pasos de los Fey y Conjuros Archifey', desc: 'Siempre preparas Paso Brumoso y puedes lanzarlo sin ranura tantas veces como tu Carisma por descanso largo. Al lanzarlo eliges un efecto extra: Paso Refrescante (+1d10 PG temp a ti o a una criatura a 10 pies) o Paso Provocador (salvación SAB o desventaja enemiga al atacar a otros).' },
    { level: 6, name: 'Escape Brumoso', desc: 'Puedes lanzar Paso Brumoso como Reacción sin gastar ranura cuando sufres daño, y desbloqueas dos nuevas opciones para Pasos de los Fey: Paso Desaparecido (Invisible hasta inicio del siguiente turno o ataque/daño/conjuro) y Paso Temible (salvación SAB o 2d10 daño Psíquico al salir o aparecer).' },
    { level: 10, name: 'Defensas Seductoras', desc: 'Eres inmune al estado Hechizado. Además, cuando una criatura visible te impacta con un ataque puedes usar tu Reacción para reducir ese daño a la mitad y forzar salvación de Sabiduría o infligirle ese mismo daño Psíquico (1 vez por descanso largo o gastando ranura de Pacto).' },
    { level: 14, name: 'Magia Embrujadora', desc: 'Siempre que lances un conjuro de Encantamiento o Ilusión con una ranura puedes lanzar Paso Brumoso gratis como parte del mismo lanzamiento.' },
  ],
  'subclass-2024-celestial-patron': [
    { level: 3, name: 'Luz Sanadora y Conjuros Celestiales', desc: 'Reserva de (1 + nivel Brujo) dados d6 para curar como Acción Adicional a 60 pies (gastando hasta tantos dados como Carisma por uso). Aprendes Luz y Llama Sagrada más conjuros radiantes y de curación.' },
    { level: 6, name: 'Alma Radiante', desc: 'Obtienes resistencia al daño Radiante y una vez por turno sumas tu Carisma al daño Radiante o de Fuego de cualquier conjuro que lances.' },
    { level: 10, name: 'Resistencia Celestial', desc: 'Tras cada descanso corto o largo tú ganas nivel + Carisma en PG temporales y hasta 5 aliados ganan mitad de nivel + Carisma.' },
    { level: 14, name: 'Venganza Abrasadora', desc: 'Cuando tú o un aliado a 60 pies hace salvación contra la muerte, estallas en fuego celestial levantándolo con mitad de sus PG máximos y cegando enemigos cercanos con 2d8 + Carisma Radiante.' },
  ],
  'subclass-2024-fiend-patron': [
    { level: 3, name: 'Bendición del Oscuro y Conjuros Fiéndicos', desc: 'Cuando reduces un enemigo a 0 PG o cualquier enemigo cae a 10 pies de ti, ganas Carisma + nivel de Brujo en PG temporales. Conjuros incluyen Manos Ardientes, Orden Imperiosa, Bola de Fuego.' },
    { level: 6, name: 'Suerte Propia del Oscuro', desc: 'Al hacer una prueba o salvación sumas 1d10 al resultado (usos iguales a Carisma por descanso largo).' },
    { level: 10, name: 'Resistencia Fiéndica', desc: 'Tras cada descanso corto o largo eliges cualquier tipo de daño (excepto Fuerza) al que ganas resistencia.' },
    { level: 14, name: 'Arrojar a los Infiernos (Hurl Through Hell 2024)', desc: 'Al impactar con un ataque, el objetivo supera salvación de Carisma o desaparece por los Planos Inferiores hasta el final de tu siguiente turno sufriendo 8d10 de daño Psíquico.' },
  ],
  'subclass-2024-great-old-one-patron': [
    { level: 3, name: 'Mente Despierta y Conjuros Psíquicos', desc: 'Telepatía bidireccional a 30 pies. Conjuros siempre preparados incluyen Susurros Disonantes, Detectar Pensamientos, Hambre de Hadar. Además puedes lanzar tus conjuros de Encantamiento e Ilusión sin componentes verbales ni somáticos.' },
    { level: 6, name: 'Combate Clarividente (Clairvoyant Combatant)', desc: 'Al formar un vínculo telepático con Mente Despierta puedes forzar salvación de Sabiduría: si falla, la criatura tiene desventaja al atacarte y tú tienes ventaja al atacarla mientras dure el vínculo (1 vez por descanso corto o largo, o gastando ranura de Pacto).' },
    { level: 10, name: 'Maleficio Sobrenatural y Escudo de Pensamiento', desc: 'Tienes Maleficio (Hex) siempre preparado y el objetivo sufre desventaja en salvaciones de la característica elegida. Además eres inmune a la lectura mental, tienes resistencia a daño Psíquico y quien te inflige daño Psíquico sufre ese mismo daño.' },
    { level: 14, name: 'Crear Siervo (Create Thrall)', desc: 'Cuando lanzas Invocar Aberración puedes eliminar su Concentración (dura 1 minuto) otorgándole PG temporales iguales a tu nivel de Brujo + Carisma y haciendo que su primer impacto por turno contra tu objetivo bajo Maleficio inflija daño Psíquico adicional.' },
  ],

  // ---------------- MAGO (PHB 2024) ----------------
  'subclass-2024-abjurer': [
    { level: 3, name: 'Sabio de la Abjuración y Guardián Arcano', desc: 'Copias gratis conjuros de Abjuración al subir nivel. Guardián Arcano: al lanzar Abjuración de nivel 1+ creas un escudo mágico con PG iguales al doble de tu nivel + Inteligencia que absorbe daño antes que tú.' },
    { level: 6, name: 'Guardián Proyectado', desc: 'Como Reacción cuando un aliado a 30 pies recibe daño, tu Guardián Arcano absorbe todo ese daño en su lugar.' },
    { level: 10, name: 'Rompedor de Conjuros', desc: 'Tienes Contrahechizo y Disipar Magia siempre preparados, puedes lanzar Disipar Magia como Acción Adicional, añades tu bono de competencia a la prueba y no consumes ranura si el conjuro falla en detener otro conjuro.' },
    { level: 14, name: 'Resistencia a Conjuros', desc: 'Tienes ventaja en todas las tiradas de salvación contra conjuros y resistencia al daño infligido por conjuros.' },
  ],
  'subclass-2024-evoker': [
    { level: 3, name: 'Sabio de la Evocación y Truco Potente (Nivel 3 en 2024)', desc: 'Copias gratis conjuros de Evocación al subir nivel. Truco Potente ahora desbloquea en nivel 3: cuando una criatura supera la salvación de tu truco (o fallas un ataque de truco), sigue sufriendo la mitad del daño!' },
    { level: 6, name: 'Moldear Conjuros (Sculpt Spells)', desc: 'Al lanzar Evocación de área proteges a 1 + nivel del conjuro aliados para que superen automáticamente su salvación y reciban 0 daño.' },
    { level: 10, name: 'Evocación Potenciada', desc: 'Sumas tu modificador de Inteligencia a una tirada de daño de cualquier conjuro de Evocación de Mago que lances.' },
    { level: 14, name: 'Sobrecarga (Overchannel)', desc: 'Lanzas un conjuro de Mago de nivel 1 a 5 infligiendo daño máximo en lugar de tirar dados (gratis 1 vez al día; usos extra infligen daño necrótico progresivo).' },
  ],
  'subclass-2024-diviner': [
    { level: 3, name: 'Sabio de la Adivinación y Presagio', desc: 'Copias gratis conjuros de Adivinación al subir nivel. Tras cada descanso largo tiras dos d20 (Presagios) y puedes sustituir cualquier d20 tirado por ti o una criatura visible por uno de esos valores.' },
    { level: 6, name: 'Adivinación Experta', desc: 'Cuando lanzas un conjuro de Adivinación de nivel 2+ con ranura, recuperas una ranura gastada de nivel inferior (hasta nivel 5).' },
    { level: 10, name: 'El Tercer Ojo', desc: 'Acción Adicional: ganas Visión en la Oscuridad 120 pies, Visión Etérea 60 pies, Ver Invisibilidad 10 pies o Comprender Idiomas hasta tu próximo descanso.' },
    { level: 14, name: 'Presagio Mayor', desc: 'Al terminar cada descanso largo tiras tres dados de Presagio en lugar de dos.' },
  ],
  'subclass-2024-illusionist': [
    { level: 3, name: 'Sabio de la Ilusión e Ilusión Menor Mejorada', desc: 'Copias gratis conjuros de Ilusión al subir nivel. Aprendes Ilusión Menor (Acción Adicional!) pudiendo crear imagen y sonido simultáneos.' },
    { level: 6, name: 'Criaturas Fantasmales', desc: 'Tienes Invocar Bestia e Invocar Fey siempre preparados, puedes lanzarlos como conjuros de Ilusión sin gastar ranura (manteniendo Concentración, con la mitad de PG) y 1 vez gratis cada uno por descanso largo.' },
    { level: 10, name: 'Ser Ilusorio (Illusory Self)', desc: 'Como Reacción cuando un ataque te impacte, haces que falle automáticamente creando un doble ilusorio (1 vez por descanso corto o largo o gastando ranura nivel 2+).' },
    { level: 14, name: 'Realidad Ilusoria', desc: 'Como Acción Adicional vuelves real y sólido un objeto inanimado de una ilusión de Mago nivel 1+ durante 1 minuto.' },
  ],

  // ---------------- ARTÍFICE (EBERRON / 2024) ----------------
  'subclass-2024-alchemist': [
    { level: 3, name: 'Elixir Experimental y Conjuros de Alquimista', desc: 'Fabricación gratuita tras descanso largo (o gastando ranuras) de elixires mágicos curativos, de agilidad, vuelo, resiliencia, audacia o transformación.' },
    { level: 5, name: 'Reactivos Alquímicos', desc: 'Al lanzar conjuros con herramientas de alquimista sumas tu modificador de Inteligencia a tiradas de curación o daño de ácido, fuego o veneno.' },
    { level: 9, name: 'Reactivos Restauradores', desc: 'Quien bebe tus elixires gana además 2d6 + Inteligencia en puntos de golpe temporales; lanzas Restablecimiento Menor gratis sin ranura (usos = Inteligencia por descanso largo).' },
    { level: 15, name: 'Maestría Química', desc: 'Al lanzar un conjuro de Artífice de ácido, fuego o veneno infliges +2d8 de Fuerza extra (1/turno), ganas resistencia a Ácido y Veneno más inmunidad a Envenenado, y lanzas Caldero Burbujeante de Tasha gratis 1 vez por descanso largo.' },
  ],
  'subclass-2024-armorer': [
    { level: 3, name: 'Armadura Arcana (Guardián / Infiltrador / Acorazado)', desc: 'Transformas una armadura pesada o ligera en armadura mágica sin requisito de Fuerza y usas Inteligencia para ataques con sus armas integradas (Guanteletes de Trueno, Lanzarrayos o Bola Demolidora 1d10 de Fuerza con Alcance).' },
    { level: 5, name: 'Ataque Adicional', desc: 'Atacas dos veces cuando realizas la acción de Atacar.' },
    { level: 9, name: 'Armero Mejorado (Improved Armorer)', desc: 'Aprendes +1 plano adicional de Replicar Objeto Mágico obligatorio de categoría Armadura y puedes crear +1 armadura mágica adicional; además ganas +1 a ataque y daño con el arma especial de tu Armadura Arcana.' },
    { level: 15, name: 'Armadura Perfeccionada', desc: 'Desbloqueas mejoras definitivas según tu modelo de armadura (Guardián atrae enemigos, Infiltrador ilumina objetivos con ventaja, o Acorazado sube su Demolidor a 2d6 Fuerza y +5 pies de Alcance).' },
  ],
  'subclass-2024-artillerist': [
    { level: 3, name: 'Cañón Sobrenatural', desc: 'Despliegas cañón portátil o con patas (Lanzallamas 2d8 fuego en cono, Balista de Fuerza 2d8 empujando 5 pies o Protector 1d8 + INT PG temporales) disparándolo como Acción Adicional.' },
    { level: 5, name: 'Arma de Fuego Arcana', desc: 'Conviertes una varita, bastón o vara en foco que suma +1d8 de daño extra a todos tus conjuros de Artillero.' },
    { level: 9, name: 'Cañón Explosivo', desc: 'Los cañones aumentan a 3d8 y pueden autodestruirse causando 3d10 fuerza en área de 20 pies.' },
    { level: 15, name: 'Posición Fortificada', desc: 'Invocas dos cañones simultáneamente y otorgas Cobertura Media a todos los aliados a 10 pies de ellos.' },
  ],
  'subclass-2024-battle-smith': [
    { level: 3, name: 'Defensor de Acero y Listo para la Batalla', desc: 'Usas Inteligencia para ataques y daño con armas mágicas y ganas competencia en armas marciales. Tu compañero Defensor de Acero te protege impidiendo impactos con su Reacción y ataca como tu Acción Adicional.' },
    { level: 5, name: 'Ataque Adicional', desc: 'Atacas dos veces cuando usas la acción de Atacar.' },
    { level: 9, name: 'Sacudida Arcana (Arcane Jolt)', desc: 'Al impactar con arma o Defensor infliges +2d6 fuerza o curas 2d6 PG a un aliado a 30 pies (usos = Inteligencia).' },
    { level: 15, name: 'Defensor Mejorado', desc: 'Sacudida Arcana sube a 4d6, el Defensor gana +2 CA e inflige daño de Fuerza adicional cuando usa Desviar Ataque.' },
  ],
};
