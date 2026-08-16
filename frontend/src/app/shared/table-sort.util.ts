/**
 * Herbruikbare helpers om HTML-tabellen sorteerbaar te maken.
 * Bedoeld voor gebruik in élke admin-tabel (producten, bestellingen, contact, ...
 * en toekomstige tabellen) zodat sorteerlogica niet telkens opnieuw geschreven wordt.
 */

export type SortDirection = 'asc' | 'desc' | null;

export interface SortState<TColumn extends string = string> {
  column: TColumn | null;
  direction: SortDirection;
}

/** Startwaarde: geen enkele kolom is gesorteerd. */
export function initialSortState<TColumn extends string = string>(): SortState<TColumn> {
  return { column: null, direction: null };
}

/**
 * Wordt aangeroepen wanneer op een kolomkop geklikt wordt.
 * Cyclus per klik: oplopend (asc) -> aflopend (desc) -> geen sortering -> oplopend -> ...
 * Klikken op een andere kolom start altijd opnieuw bij oplopend.
 */
export function toggleSort<TColumn extends string>(
  state: SortState<TColumn>,
  column: TColumn,
): SortState<TColumn> {
  if (state.column !== column) {
    return { column, direction: 'asc' };
  }
  if (state.direction === 'asc') return { column, direction: 'desc' };
  if (state.direction === 'desc') return { column: null, direction: null };
  return { column, direction: 'asc' };
}

/** Geeft het pijltje voor in de kolomkop terug op basis van de huidige sorteerstatus. */
export function sortIcon<TColumn extends string>(state: SortState<TColumn>, column: TColumn): string {
  if (state.column !== column || !state.direction) return '';
  return state.direction === 'asc' ? '▲' : '▼';
}

/** Vergelijkt twee willekeurige waarden: cijfers/datums numeriek, tekst alfabetisch (case-insensitive). */
function compareValues(a: unknown, b: unknown): number {
  if (a == null && b == null) return 0;
  if (a == null) return -1;
  if (b == null) return 1;

  if (a instanceof Date && b instanceof Date) {
    return a.getTime() - b.getTime();
  }
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b;
  }
  if (typeof a === 'boolean' && typeof b === 'boolean') {
    return (a === b) ? 0 : (a ? 1 : -1);
  }
  return String(a).localeCompare(String(b), 'nl', { numeric: true, sensitivity: 'base' });
}

/**
 * Sorteert een array op basis van de huidige SortState.
 * `accessor` haalt voor een gegeven kolomnaam de te vergelijken waarde uit een item.
 * Retourneert een nieuwe array (de originele blijft ongewijzigd) — geeft `items` zelf
 * terug als er geen kolom geselecteerd is.
 */
export function applySort<T, TColumn extends string>(
  items: T[],
  state: SortState<TColumn>,
  accessor: (item: T, column: TColumn) => unknown,
): T[] {
  if (!state.column || !state.direction) return items;
  const column = state.column;
  const factor = state.direction === 'asc' ? 1 : -1;
  return [...items].sort((a, b) => factor * compareValues(accessor(a, column), accessor(b, column)));
}

/** Simpele helper voor een globale zoekbalk: true als de tekst in minstens één van de velden voorkomt. */
export function matchesSearch(term: string, ...fields: (string | null | undefined)[]): boolean {
  const needle = term.trim().toLowerCase();
  if (!needle) return true;
  return fields.some((field) => (field ?? '').toLowerCase().includes(needle));
}
