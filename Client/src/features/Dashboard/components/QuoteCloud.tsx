export default function QuoteCloud({ quote }: { quote: string }) {
  return (
    <div className="pointer-events-none absolute right-0 top-0  hidden h-[100px] w-[250px] lg:block ">
      {/* shape only */}
      <svg
        viewBox="0 0 900 350"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full fill-[#e8f2fe]"
        aria-hidden="true"
      >
        <path d="M0 400 V400 C20 280 100 172 300 154 C300 160 300 150 1000 150 V390 Z" />
        <path d="M2000 700 C100 500 200 20 800 8 H1200 Q100 0 1000 10 V100 Z" />
      </svg>

      {/* text is real HTML on top */}
      <div className="relative  h-full flex-col flex  justify-center items-end w-48">
        <p className="font-serif text-base italic text-[#4671ab] leading-5">
          “ {quote} ”
        </p>
        <div className=" w-full flex items-center justify-center">
          <div className="mt-3 h-0.5 w-12 rounded bg-[#3a64d8]" />
        </div>
      </div>
    </div>
  );
}
