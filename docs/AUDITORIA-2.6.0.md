# MythWeaver Standalone 2.6.0

Auditoría funcional de la web y del paquete portable para Windows x64, 15 de diciembre de 2026. La referencia anterior de la web es el commit `0cb25ba`. El ZIP anterior corresponde a la publicación `v1.0.0`.

## Cuidado de las partidas

La actualización mantiene la clave local de personajes, admite el JSON anterior y no escribe en la colección al abrirla. Antes de cambiar una colección existente, el programa guarda en IndexedDB el primer estado disponible y el estado anterior al último cambio. Se pueden descargar en **Copias de seguridad locales**. Son copias de la colección completa y la segunda va rotando.

Para pasar de un dispositivo o navegador a otro, exportá los personajes a JSON y el catálogo personalizado por separado. En el destino usá **Importar JSON**. Un ID repetido crea una copia. Si aparece un conflicto o falta espacio, descargá la versión pendiente antes de cerrar. Si vas a recuperar una colección antigua, probá la importación en un perfil vacío.

El PDF editable sirve como hoja de juego. El botón **ZIP** de cada ficha incluye la hoja y el JSON completo, con posibles datos privados. Extraé e importá el JSON para conservar la partida. La importación de un PDF por sí solo depende de los campos presentes. Los escaneos sin campos válidos se rechazan.

Los datos locales dependen del origen y del perfil. Borrar los datos de la aplicación puede eliminar también sus copias automáticas. Cerrá pestañas de versiones anteriores antes de empezar a jugar con la nueva. Conservá fuera del navegador un respaldo fechado.

## Pruebas de integridad

Se usaron personajes ficticios y perfiles independientes. No se accedió a partidas particulares. En las pruebas de navegador se verificaron los resultados tras guardar o recargar.

| Riesgo | Prueba | Resultado |
| --- | --- | --- |
| Edición destructiva | Importar un bárbaro de nivel 4, cambiar solo el nombre y guardar | Se conservaron los 20 de 32 PG, 5 temporales, Furia 1/3, dos dados gastados, un nivel de agotamiento, notas y mochila |
| ID repetido en el mismo archivo | Importar dos fichas con igual ID y borrar una | Quedó la otra |
| Importación individual sobre una ficha existente | Importar una versión de 1 PG sobre un ID con 20 PG | Quedaron dos versiones independientes |
| Pestañas simultáneas | Crear dos fichas distintas y después editar una misma ficha desde dos pestañas | Las altas coexistieron. El conflicto dejó 18 PG guardados y permitió descargar la otra edición de 16 PG |
| Falta de espacio | Agotar la cuota de un perfil temporal e importar una ficha con notas extensas | Se mostró el bloqueo y la descarga de recuperación, sin aviso de éxito |
| JSON dañado | Abrir la app con una colección truncada | El contenido original quedó intacto y disponible para descargar |

Se restauró el respaldo anterior en otro perfil y se comparó con la ficha de partida. También se comprobó el rechazo de JSON incompleto, la creación de borradores, la subida 4 → 5, la descarga del ZIP de ficha, el rechazo de escaneos y el ancho móvil de 390 píxeles. La vista previa comienza plegada en pantallas angostas.

En Windows se abrió la versión anterior con un perfil temporal y luego se abrió el ejecutable nuevo extraído de su ZIP. El valor almacenado al abrir coincidió byte por byte. La nueva versión exportó un PDF y lo reimportó. Al cerrar y volver a abrir, la ficha original seguía intacta y la importación estaba disponible.

## Reglas de juego

La aplicación identifica 2014 como 5e y 2024 como 5.5e. La matriz de referencia cubre 12 clases base × 20 niveles × 2 ediciones. Las comprobaciones numéricas de [progresión](../tests/progression.json) contrastan con las tablas públicas de [clases de 2014](https://www.dndbeyond.com/sources/dnd/basic-rules-2014/classes) y [clases de 2024](https://www.dndbeyond.com/sources/dnd/br-2024/character-classes). Se controlan los valores indicados en la tabla siguiente, además de competencia, ataque adicional base, dado de golpe, nivel de subclase y límites de recursos.

| Clase | Controles específicos |
| --- | --- |
| Bárbaro | Usos y daño de Furia, movimiento y recuperación por descanso. A nivel 20 la edición de 2024 limita los usos a seis |
| Bardo | Inspiración, usos por Carisma, trucos, conjuros conocidos o preparados y espacios |
| Clérigo | Canalizar Divinidad, trucos y espacios. Se corrigió la detección de nombres con tilde |
| Druida | Usos de Forma Salvaje, restricciones de natación y vuelo, trucos y espacios |
| Guerrero | Segundo Aliento, Oleada de Acción y número de ataques |
| Monje | Dado de Artes Marciales, Ki o concentración y movimiento sin armadura |
| Paladín | Imposición de Manos, Canalizar Divinidad, espacios y nivel inicial de lanzamiento |
| Explorador | Espacios, conjuros conocidos o preparados y usos de Enemigo Predilecto en 2024 |
| Pícaro | Dados de Ataque Furtivo y acceso a la progresión de lanzamiento de subclase |
| Hechicero | Puntos, trucos, conjuros y espacios. Restauración de 2024 opcional con consumo del uso disponible |
| Brujo | Número y nivel de espacios de pacto, trucos, conjuros y separación de los espacios normales |
| Mago | Espacios, trucos y preparación diaria de 2024, diferenciando el grimorio |

### Casos transversales

- Con 20 PG y 5 temporales, aplicar 7 de daño dejó 18 y 0 tanto desde la tarjeta como desde la ficha. Restar 5 dejó 20 y 0. [Combate de 2014](https://www.dndbeyond.com/sources/dnd/basic-rules-2014/combat) y [juego de 2024](https://www.dndbeyond.com/sources/dnd/br-2024/playing-the-game).
- Con cero dados en descanso corto, el contador quedó en dos gastados y la Furia de 2024 subió de 1 a 2. En descanso largo, a nivel 4 con cuatro gastados, se recuperaron dos en 2014 y cuatro en 2024. [Descansos de 2014](https://www.dndbeyond.com/sources/dnd/basic-rules-2014/adventuring) y [glosario de 2024](https://www.dndbeyond.com/sources/dnd/br-2024/rules-glossary).
- Se separaron referencias de condiciones, concentración y acciones. Se comprobaron ambos recorridos de velocidad por agotamiento de 0 a 6. [Condiciones de 2014](https://www.dndbeyond.com/sources/dnd/basic-rules-2014/appendix-a-conditions) y [glosario de 2024](https://www.dndbeyond.com/sources/dnd/br-2024/rules-glossary).
- Se comprobó la progresión de un solo lanzador junto a otra clase, el redondeo al combinar paladín y mago, y la separación del pacto. [Multiclase de 2014](https://www.dndbeyond.com/sources/dnd/basic-rules-2014/customization-options) y [creación de 2024](https://www.dndbeyond.com/sources/dnd/br-2024/creating-a-character).

### Alcance y límites

Ejecutar `npm ci`, `npm test` y `npm run build`. El despliegue de Pages usa estas pruebas antes de publicar. La ejecución de referencia tuvo 13.380 comprobaciones, incluidas aserciones de forma, límites e identificadores. Esa cifra no representa reglas distintas.

- Se recorrieron 162 entradas de subclases de las clases base entre ambas ediciones. Se comprobaron rangos de nivel de sus rasgos e identificadores y límites de recursos generados. Esto no determina si cada rasgo narrativo se ejecuta correctamente.
- Se comprobaron los identificadores y campos básicos de los 522 registros de conjuros de 2014 y 532 de 2024. Las listas se solapan. Las dotes, especies, trasfondos y condiciones tienen controles de catálogo. No se cotejó cada descripción con libros licenciados ni se simuló cada efecto, objeto, monstruo o interacción en combate.
- Artífice, Pugilista y contenido adicional no forman parte de las 480 combinaciones base. Las combinaciones multiclase se probaron por casos. El reparto de dados de golpe de tamaños diferentes, los efectos situacionales y excepciones de la mesa requieren revisión adicional.
- La compilación sigue avisando por el tamaño de los módulos principales. El compendio visual y el exportador ZIP se cargan a demanda, pero el creador sigue usando parte de los datos compartidos al iniciar.
- El ZIP de Windows es portable, sin instalador ni firma de código. No se probaron otras plataformas ni la migración de cada perfil real.
