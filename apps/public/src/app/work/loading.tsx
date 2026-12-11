export default function WorkLoading() {
  return (
    <div className="min-h-screen flex flex-col animate-pulse">
      <div className="h-20 border-b border-outline-subtle/50 dark:border-dark-surface-container px-gutter-lg lg:px-page-margin flex items-center justify-between">
        <div className="w-9 h-9 rounded-DEFAULT bg-surface-container dark:bg-dark-surface-container" />
        <div className="w-10 h-10 rounded-full bg-surface-container dark:bg-dark-surface-container" />
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-lg lg:px-page-margin pt-section-sm pb-section-md space-y-gutter-xl">
        <div className="space-y-gutter-sm">
          <div className="w-32 h-5 rounded-full bg-surface-container dark:bg-dark-surface-container" />
          <div className="w-1/2 h-14 rounded-xl bg-surface-container dark:bg-dark-surface-container" />
        </div>
        <div className="flex gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="w-20 h-9 rounded-full bg-surface-container dark:bg-dark-surface-container" />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-[4/3] rounded-lg bg-surface-container dark:bg-dark-surface-container" />
              <div className="w-2/3 h-5 rounded bg-surface-container dark:bg-dark-surface-container" />
              <div className="w-1/3 h-3 rounded bg-surface-container dark:bg-dark-surface-container" />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
