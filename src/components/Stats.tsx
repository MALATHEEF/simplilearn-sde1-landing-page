import { StatsData } from '@/types/type';
import Image from 'next/image';
import stat1 from '@/svgs/stats1.svg';
import stat2 from '@/images/stats2.jpg';
import stat3 from '@/svgs/stats3.svg';
import stat4 from '@/svgs/stats4.svg';

const statIcons = [stat1, stat2, stat3, stat4];

export default function Stats({ data }: { data: StatsData }) {
  return (
    <section className="bg-[#F5F7FA] py-16 px-6 md:px-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="space-y-2">
          <h2 className="text-4xl md:text-4xl font-semibold text-[#4D4D4D]">
            {data.titleLine1} <br />
            <span className="text-[#4CAF4F]">{data.titleHighlight}</span>
          </h2>
          <p className="text-[#717171] text-sm">{data.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 gap-8 md:gap-12">
          {data.stats.map((stat, idx) => (
            <div key={idx} className="flex items-center gap-4">
              <Image src={statIcons[idx]} alt={stat.label} width={48} height={48} />
              <div>
                <h3 className="text-2xl font-bold text-[#4D4D4D]">{stat.number}</h3>
                <p className="text-[#717171] text-xs md:text-sm">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}