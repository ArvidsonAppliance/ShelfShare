export default function AddBook() {
  return (
    <div className="flex-1 min-w-0 flex flex-col">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 dark:border-gray-800">
        <h1 className="text-lg font-semibold tracking-wide">Add Book</h1>
      </div>
      <div className="p-6 grid grid-cols-12 gap-6 overflow-auto">
        <div className="col-span-12 md:col-span-4">
          <div className="aspect-[2/3] w-full rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 flex items-center justify-center text-gray-500">Upload Cover</div>
          <div className="mt-4 flex gap-2">
            <button className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700">Barcode Scan</button>
            <button className="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-700">OCR Assist</button>
          </div>
        </div>
        <div className="col-span-12 md:col-span-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {['ISBN','Title','Author','Publisher'].map((l) => (
              <div key={l} className="space-y-1">
                <div className="text-sm text-gray-600 dark:text-gray-300">{l}</div>
                <div className="h-10 rounded-lg border border-gray-300 dark:border-gray-700" />
              </div>
            ))}
          </div>
          <div className="space-y-1">
            <div className="text-sm text-gray-600 dark:text-gray-300">Description (OpenLibrary)</div>
            <div className="h-24 rounded-lg border border-gray-300 dark:border-gray-700" />
          </div>
        </div>
      </div>
    </div>
  );
}