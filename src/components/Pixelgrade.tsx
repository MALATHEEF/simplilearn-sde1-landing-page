import { SectionDetailsData } from '@/types/type';
import Image from 'next/image';
import pixelgradeImage from '@/images/rafiki.jpg';

export default function Pixelgrade({ data }: { data: SectionDetailsData }) {
  return (
    <section className="py-16 px-6 md:px-24 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1 flex justify-center">
          <Image src={pixelgradeImage} alt="Pixelgrade Illustration" />
        </div>
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-[#4D4D4D] leading-tight">
            {data.title}
          </h2>
          <p className="text-[#717171] text-sm leading-relaxed">{data.description}</p>
          <button className="bg-[#4CAF4F] hover:bg-[#388E3C] text-white font-medium px-8 py-3 rounded transition-colors">
            {data.ctaText}
          </button>
        </div>
      </div>
    </section>
  );
}