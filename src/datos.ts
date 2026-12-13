export const AYUDAS: Record<string, string> = {N: 'as', P: 'sota', C: 'caballero', A: 'reina', T: 'comodin'};
export const ORDEN = [1, 2, 3, 4, 5, 6];
export type Info = {nombre: string; personajes: string[]; corto: string; marcador: [number, number]};
export const INFO: Record<number, Info> = {
	1: {nombre: 'AS DE ESPADAS', personajes: ['as'], corto: 'Al comer se planta en esa casilla: intocable salvo por un caballo, pero no vuelve a moverse', marcador: [1, 0]},
	2: {nombre: 'SOTA DE OROS', personajes: ['sota'], corto: 'Al comer estalla un farol y arrasa alrededor; luego queda aturdida un turno', marcador: [2, 0]},
	3: {nombre: 'CABALLERO DE BASTOS', personajes: ['caballero'], corto: 'Apuesta un envite 3 turnos; solo un envite activo a la vez', marcador: [2, 1]},
	4: {nombre: 'REINA DE COPAS', personajes: ['reina'], corto: 'Se juega el todo por una pieza en peligro una vez por partida; luego queda aturdida', marcador: [3, 1]},
	5: {nombre: 'EL COMODIN', personajes: ['comodin'], corto: 'Reparte otra vez: revive hasta 2 piezas caídas; ese turno no ataca', marcador: [3, 2]},
	6: {nombre: 'LA BARAJA ENTERA', personajes: ['as', 'sota', 'caballero', 'reina', 'comodin'], corto: '', marcador: [4, 2]},
};
export const NOMBRE: Record<string, string> = {as: 'AS DE ESPADAS', sota: 'SOTA DE OROS', caballero: 'CABALLERO DE BASTOS', reina: 'REINA DE COPAS', comodin: 'EL COMODÍN'};
/** epitafio de una frase (usuario, 9-dic: "mira la competencia" -- Peon Enmascarado/Gambito Loco cierran
 * cada ronda con una frase corta tipo "Jaula uno. Extinto." en vez de una pantalla de resultado aparte). */
export const EPITAFIO: Record<number, string> = {
	1: 'El As, plantado. No se vuelve a mover jamás.',
	2: 'El farol, reventado. La Sota, aturdida en su propio humo.',
	3: 'El envite, deshecho. Otra carta atada.',
	4: 'La Reina se jugó el todo. No hubo una segunda vez.',
	5: 'El Comodín reparte otra vez. La baraja, completa.',
};
export const etiqueta = (r: number) => (r <= 5 ? ['PRIMERA', 'SEGUNDA', 'TERCERA', 'CUARTA', 'QUINTA'][r - 1] + ' CARTA' : 'EL ASALTO FINAL');
export const previo = (r: number): [number, number] => { const i = ORDEN.indexOf(r); return i > 0 ? INFO[ORDEN[i - 1]].marcador : [0, 0]; };
