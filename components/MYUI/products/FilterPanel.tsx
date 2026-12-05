import { Suspense } from "react";
import CategoriesFilter from "./CategoriesFilter";
import PriceRangeFilter from "./PriceFilter";
import TargetFilter from "./TargetFilter";
import SwitchFilters from "./SwitchFilters";
import LoadingSpinner from "../LoadingSpinner";

function FilterPanel() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <CategoriesFilter />
      <PriceRangeFilter />
      <TargetFilter />
      <SwitchFilters />
    </Suspense>
  );
}

export default FilterPanel;
