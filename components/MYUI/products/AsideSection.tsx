import FilterPanel from "./FilterPanel";

function AsideSection() {
  return (
    <div className="hidden h-196 w-[20%] shrink-0 rounded-xl bg-muted p-2 lg:block">
      <h3 className="m-4 text-xl font-bold">فیلتر ها</h3>

      <FilterPanel />
    </div>
  );
}

export default AsideSection;
