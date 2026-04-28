import data from "@/data/data.json";
import { slugify } from "@/utils/slugify";

export default async function ItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const item = data.find((i: any) => slugify(i.itemname) === id);

  if (!item) {
    return (
      <div className="min-h-screen bg-[#0b0f17] text-white flex items-center justify-center">
        Item not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0f17] text-white px-4 sm:px-6 py-4 sm:py-8">

      <div className="max-w-5xl mx-auto">

        {/* TITLE */}
        <div className="mb-3 text-center md:text-left">

          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            {item.itemname}
          </h1>

          <p className="text-gray-400 text-sm sm:text-base mt-1">
            {item.category}
          </p>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

          {/* IMAGE */}
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0f172a] flex items-center justify-center p-3 sm:p-4">

            <img
              src={item.image}
              alt={item.itemname}
              className="w-full h-56 sm:h-72 md:h-[380px] object-contain"
            />

          </div>

          {/* SPECIFICATIONS */}
          <div className="pt-0 md:pt-1">

            <h2 className="text-xs uppercase tracking-widest text-gray-500 mb-4">
              Specifications
            </h2>

            <div className="divide-y divide-white/10 border-t border-white/10">

              {item.itemprops.map((prop: any, index: number) => (
                <div
                  key={index}
                  className="flex justify-between py-3"
                >
                  <span className="text-gray-400 text-sm">
                    {prop.label}
                  </span>

                  <span className="text-white text-sm font-medium text-right">
                    {prop.value}
                  </span>
                </div>
              ))}

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}