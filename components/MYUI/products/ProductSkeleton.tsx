import { Skeleton } from "@heroui/react/skeleton";

function ProductSkeleton() {
  return (
    <div
      className="w-full"
      role="status"
      aria-label="در حال بارگذاری جزئیات محصول"
    >
      <span className="sr-only">در حال بارگذاری جزئیات محصول...</span>

      <div aria-hidden="true" className="flex w-full flex-col items-center">
        <div className="grid w-[93%] grid-cols-1 items-start gap-10 xl:grid-cols-[minmax(0,1fr)_370px]">
          <div className="flex min-w-0 flex-col items-start gap-3 lg:flex-row lg:items-start lg:gap-10 xl:col-start-1 xl:row-start-1">
            <div className="flex w-full justify-center lg:w-[40%] lg:justify-start">
              <div className="w-full max-w-[420px]">
                <Skeleton
                  animationType="none"
                  className="aspect-square w-full animate-pulse rounded-2xl bg-muted"
                />

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  {Array.from({ length: 4 }, (_, index) => (
                    <Skeleton
                      key={index}
                      animationType="none"
                      className="size-16 animate-pulse rounded-xl bg-muted"
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex min-w-0 flex-1 flex-col">
              <Skeleton
                animationType="none"
                className="h-9 w-4/5 animate-pulse rounded-lg bg-muted"
              />
              <Skeleton
                animationType="none"
                className="mt-2 h-9 w-3/5 animate-pulse rounded-lg bg-muted"
              />

              <div className="mt-4 space-y-2.5">
                <Skeleton
                  animationType="none"
                  className="h-4 w-full animate-pulse rounded-md bg-muted"
                />
                <Skeleton
                  animationType="none"
                  className="h-4 w-11/12 animate-pulse rounded-md bg-muted"
                />
                <Skeleton
                  animationType="none"
                  className="h-4 w-3/5 animate-pulse rounded-md bg-muted"
                />
              </div>

              <div className="my-6 h-px bg-border" />

              <div className="h-fit space-y-2.5 rounded-2xl border border-border bg-muted/30 p-3">
                {Array.from({ length: 3 }, (_, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-4 rounded-xl px-3 py-2.5"
                  >
                    <Skeleton
                      animationType="none"
                      className="h-4 w-24 animate-pulse rounded-md bg-muted"
                    />
                    <Skeleton
                      animationType="none"
                      className="h-7 w-16 animate-pulse rounded-full bg-muted"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="w-full max-w-[370px] self-start xl:col-start-2 xl:row-span-2 xl:top-24 xl:justify-self-end">
            <div className="rounded-xl border border-border bg-card p-4 shadow-lg shadow-primary/30">
              <Skeleton
                animationType="none"
                className="mb-8 h-4 w-3/4 animate-pulse rounded-md bg-muted"
              />
              <Skeleton
                animationType="none"
                className="h-4 w-20 animate-pulse rounded-md bg-muted"
              />
              <Skeleton
                animationType="none"
                className="mt-3 h-8 w-2/3 animate-pulse rounded-lg bg-muted"
              />
              <Skeleton
                animationType="none"
                className="mt-6 h-12 w-full animate-pulse rounded-lg bg-muted"
              />
            </div>
          </aside>

          <div className="min-w-0 [&>section]:w-full xl:col-start-1 xl:row-start-2">
            <section className="mt-16 w-full space-y-8 border-t border-border pt-10">
              <div className="flex items-center gap-3">
                <Skeleton
                  animationType="none"
                  className="size-11 animate-pulse rounded-lg bg-muted"
                />
                <Skeleton
                  animationType="none"
                  className="h-8 w-52 animate-pulse rounded-lg bg-muted"
                />
              </div>

              <div className="space-y-5 md:w-full">
                <div className="space-y-3">
                  <Skeleton
                    animationType="none"
                    className="h-5 w-full animate-pulse rounded-md bg-muted"
                  />
                  <Skeleton
                    animationType="none"
                    className="h-5 w-11/12 animate-pulse rounded-md bg-muted"
                  />
                </div>

                <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                  <Skeleton
                    animationType="none"
                    className="h-6 w-40 animate-pulse rounded-lg bg-muted"
                  />
                  <div className="mt-4 space-y-3">
                    <Skeleton
                      animationType="none"
                      className="h-4 w-full animate-pulse rounded-md bg-muted"
                    />
                    <Skeleton
                      animationType="none"
                      className="h-4 w-full animate-pulse rounded-md bg-muted"
                    />
                    <Skeleton
                      animationType="none"
                      className="h-4 w-2/3 animate-pulse rounded-md bg-muted"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="mt-16 w-full space-y-8 border-t border-border pt-10">
              <div className="flex items-center gap-3">
                <Skeleton
                  animationType="none"
                  className="size-11 animate-pulse rounded-lg bg-muted"
                />
                <Skeleton
                  animationType="none"
                  className="h-8 w-64 animate-pulse rounded-lg bg-muted"
                />
              </div>

              <div className="mt-5 flex w-full flex-col gap-5 md:w-full md:flex-row">
                <div className="h-60 w-full rounded-xl border border-muted p-4 md:w-[30%]">
                  <div className="space-y-4 border-b border-border py-3">
                    <Skeleton
                      animationType="none"
                      className="h-9 w-28 animate-pulse rounded-lg bg-muted"
                    />
                    <Skeleton
                      animationType="none"
                      className="h-7 w-36 animate-pulse rounded-md bg-muted"
                    />
                    <Skeleton
                      animationType="none"
                      className="h-4 w-40 animate-pulse rounded-md bg-muted"
                    />
                  </div>
                  <Skeleton
                    animationType="none"
                    className="mt-5 h-4 w-full animate-pulse rounded-md bg-muted"
                  />
                  <Skeleton
                    animationType="none"
                    className="mt-5 h-12 w-full animate-pulse rounded-lg bg-muted"
                  />
                </div>

                <div className="w-full space-y-3 md:w-[70%]">
                  {Array.from({ length: 2 }, (_, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-muted p-4"
                    >
                      <div className="flex items-center gap-2">
                        <Skeleton
                          animationType="none"
                          className="size-8 animate-pulse rounded-xl bg-muted"
                        />
                        <Skeleton
                          animationType="none"
                          className="h-4 w-28 animate-pulse rounded-md bg-muted"
                        />
                      </div>
                      <Skeleton
                        animationType="none"
                        className="mt-3 h-4 w-full animate-pulse rounded-md bg-muted"
                      />
                      <Skeleton
                        animationType="none"
                        className="mt-2 h-4 w-4/5 animate-pulse rounded-md bg-muted"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductSkeleton;
