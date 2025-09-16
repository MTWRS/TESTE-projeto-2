import type { RowData } from "@tanstack/react-table";

declare module "@tanstack/react-table" {
  interface ColumnMeta<TData extends RowData, TValue>
    //FilterableColumnMeta,
    extends IdentifiersColumnMeta,
      ClassNameColumnMeta {
    row?: TData;
    value?: TValue;
  }
}

export interface IdentifiersColumnMeta {
  /** The declared name for this column, to be used whenever possible */
  name?: string;
}

export interface ClassNameColumnMeta {
  className?: string;
}
