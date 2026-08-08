import { HeroData } from '@/types/type';
import Image from 'next/image';
import heroImage from '@/images/Illustration.jpg';

interface HeroProps {
  data: HeroData;
}

export default function Hero({ data }: HeroProps) {
  return (
    <section className="bg-[#F5F7FA] py-16 px-6 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        
        <div className="flex-1 space-y-6">
          <h1 className="w-full max-w-[657px] min-h-[152px] text-4xl md:text-5xl font-bold text-[#4D4D4D] leading-tight">
            {data.title} <br />
            <span className="text-[#4CAF4F]">{data.titleHighlight}</span>
          </h1>

          <p className="text-[#717171] text-base w-full max-w-[657px] min-h-[24px]">
            {data.subtitle}
          </p>

          <button className="bg-[#4CAF4F] hover:bg-[#388E3C] text-white font-medium px-8 py-3 rounded transition-colors">
            {data.ctaText}
          </button>
        </div>

        <div className="flex-1 flex justify-center">
          <Image src={heroImage}alt="Hero Illustration"width={391}height={407}className="w-[391px] h-[407px] object-cover rounded-2xl"/>
        </div>

      </div>
    </section>
  );
}