type Props = {
  categories: string[];
};

export default function CategoryNav({ categories }: Props) {
  return (
    <div className="w-full flex justify-center">

      <div className="
        flex flex-wrap justify-center gap-2 sm:gap-3

        px-2 sm:px-3 py-2

        bg-white/5
        border border-white/10
        rounded-2xl
        backdrop-blur-md
        shadow-lg
      ">

        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() =>
              document.getElementById(cat)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              })
            }
            className="
              flex items-center justify-center

              text-[10px] sm:text-xs md:text-sm
              text-gray-300

              px-2 sm:px-3 md:px-4
              h-8 sm:h-9

              bg-white/5
              border border-white/10
              rounded-xl

              hover:bg-white/10
              hover:text-white
              hover:border-white/20
              hover:scale-[1.02]

              active:scale-95
              transition-all duration-200

              whitespace-nowrap
            "
          >
            {cat}
          </button>
        ))}

      </div>

    </div>
  );
}