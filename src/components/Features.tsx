import Image from 'next/image';
import { FeaturesData } from '@/types/type';
import { svgMap } from '@/svgs/index';

interface FeaturesProps {
  data: FeaturesData;
}

export default function Features({ data }: FeaturesProps) {
  return (
    <section className="py-16 px-6 md:px-24 bg-white text-center">
      <div className="max-w-xl mx-auto space-y-2">
        <h2 className="text-4xl font-semibold text-[#4D4D4D]">{data.title}</h2>
        <p className="text-[#717171] text-sm">{data.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 max-w-7xl mx-auto">
        {data.cards.map((card, idx) => {
          const iconAsset = svgMap[card.iconSrc];

          return (
            <div
              key={idx}
              className="p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 flex items-center justify-center rounded-lg p-3">
                {iconAsset ? (
                  <Image
                    src={iconAsset}
                    alt={card.title}
                    width={65}
                    height={56}
                    className="object-contain"
                  />
                ) : (
                  <span className="text-xs text-red-500">Missing SVG</span>
                )}
              </div>

              <h3 className="text-3xl font-bold text-[#4D4D4D]">{card.title}</h3>
              <p className="text-[#717171] text-sm leading-relaxed">{card.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}