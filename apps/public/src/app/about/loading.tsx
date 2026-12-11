export default function AboutLoading() {
  return (
    <div className="min-h-screen flex flex-col animate-pulse">
      <div className="h-20 border-b border-outline-subtle/50 dark:border-dark-surface-container px-gutter-lg lg:px-page-margin flex items-center justify-between">
        <div className="w-9 h-9 rounded-DEFAULT bg-surface-container dark:bg-dark-surface-container" />
        <div className="w-10 h-10 rounded-full bg-surface-container dark:bg-dark-surface-container" />
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-lg lg:px-page-margin pt-section-sm pb-section-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 space-y-gutter-md">
            <div className="w-28 h-5 rounded-full bg-surface-container dark:bg-dark-surface-container" />
            <div className="w-3/4 h-12 rounded-xl bg-surface-container dark:bg-dark-surface-container" />
            <div className="w-full h-4 rounded bg-surface-container dark:bg-dark-surface-container" />
            <div className="w-5/6 h-4 rounded bg-surface-container dark:bg-dark-surface-container" />
            <div className="w-2/3 h-4 rounded bg-surface-container dark:bg-dark-surface-container" />
          </div>
          <div className="lg:col-span-5">
            <div className="w-full max-w-[460px] h-[380px] mx-auto lg:ml-auto rounded-xl bg-surface-container dark:bg-dark-surface-container" />
          </div>
        </div>
      </main>
    </div>
  );
}
