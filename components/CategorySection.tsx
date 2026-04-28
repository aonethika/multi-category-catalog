import ProductCard from "./ProductCard";

type Props = {
  category: string;
  items: any[];
};

export default function CategorySection({ category, items }: Props) {
  return (
    <div id={category} className="scroll-mt-20">

      <div className="relative mb-6">

        <div className="
          flex items-center justify-center
          py-3 px-4
          rounded-2xl

          bg-white/5
          border border-white/10
          backdrop-blur-md
        ">

          <h2 className="text-base sm:text-lg font-semibold text-gray-200 text-center">
            {category}
            <span className="text-gray-500 font-normal ml-2">
              ({items.length})
            </span>
          </h2>

        </div>

      </div>

      <div className="
  grid
  grid-cols-1
  sm:grid-cols-3
  md:grid-cols-3
  lg:grid-cols-4
  xl:grid-cols-4

  gap-4
">
        {items.map((item, index) => (
          <ProductCard key={index} item={item} />
        ))}
      </div>

    </div>
  );
}