import * as React from 'react';
export interface DataColumn {
  key: string;
  header: React.ReactNode;
  align?: 'left' | 'right' | 'center';
  /** Render as tabular mono (for numbers/codes). */
  mono?: boolean;
  width?: number | string;
  /** Custom cell renderer; receives the row object. */
  render?: (row: any) => React.ReactNode;
}
export interface DataTableProps {
  columns: DataColumn[];
  rows: any[];
  zebra?: boolean;
  dense?: boolean;
  /** Click headers to sort client-side (default true). */
  sortable?: boolean;
  style?: React.CSSProperties;
}
/**
 * Dense sortable data table; numeric columns render tabular mono, right-aligned.
 * @startingPoint section="Data" subtitle="Sortable data table" viewport="700x300"
 */
export function DataTable(props: DataTableProps): JSX.Element;
