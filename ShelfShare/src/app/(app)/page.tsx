export default function Page() {
  return (
    <div className="flex-1 min-w-0 flex flex-col">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-800">
        <h1 className="text-lg font-semibold tracking-wide">Your Library</h1>
      </div>
      <div className="p-5 grid grid-cols-3 md:grid-cols-6 lg:grid-cols-7 gap-4 overflow-auto">
        {Array.from({ length: 21 }).map((_, i) => (
          <div key={i} className="aspect-[2/3] w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-900" />
        ))}
      </div>
    </div>
  );
}