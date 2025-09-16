import { ReactTableSelectionContext } from "@/contexts/react-table-selection-context";
import { TableSelectionData } from "@/types/table";
import { useContext } from "react";

export function useReactTableSelectionContext<T>() {
  return useContext(ReactTableSelectionContext) as TableSelectionData<T>
}