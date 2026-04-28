import Link from "next/link";
import { slugify } from "@/utils/slugify";

type Props = {
  item: any;
};

export default function ProductCard({ item }: Props) {
  return (
    <Link
      href={`/item/${slugify(item.itemname)}`}
      className="block w-full flex justify-center"
    >
      <div
        className="
          group

          w-full max-w-[260px] sm:max-w-[280px]
          mx-auto

          bg-[#0f172a]
          border border-white/10
          rounded-2xl
          overflow-hidden

          shadow-md
          hover:shadow-2xl
          hover:border-white/20
          hover:-translate-y-1

          transition-all duration-300
          cursor-pointer
        "
      >
        
        <div
          className="
            relative
            w-full
            h-28 sm:h-32 md:h-36 lg:h-44
            bg-[#0b0f17]
            overflow-hidden
          "
        >
          <img
            src={item.image}
            alt={item.itemname}
            className="
              w-full h-full
              object-cover
              group-hover:scale-110
              transition-transform duration-500
            "
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>

        <div className="p-3 sm:p-4 text-center">
          <p className="text-xs sm:text-sm font-medium text-white truncate">
            {item.itemname}
          </p>

        </div>
      </div>
    </Link>
  );
}