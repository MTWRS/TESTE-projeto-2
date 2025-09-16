import { TableSelectionData } from "@/types/table";
import { createContext } from "react";

export const ReactTableSelectionContext = createContext<TableSelectionData>({
  getSelectedData: () => [],
  clearSelection: () => undefined,
  getOnRowSelectionChange: () => ({}),
  getRowSelection: () => ({}),
})