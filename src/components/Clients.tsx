import { ClientsData } from '@/types/type';
import Image from 'next/image';

import cl1 from '@/svgs/CL1.svg';
import cl2 from '@/svgs/CL2.svg';
import cl3 from '@/svgs/CL3.svg';
import cl4 from '@/svgs/CL4.svg';
import cl5 from '@/svgs/CL5.svg';
import cl6 from '@/svgs/CL6.svg';
import cl7 from '@/svgs/CL7.svg';

const clientLogos = [cl1, cl2, cl3, cl4, cl5, cl6, cl7];
interface ClientsProps {
  data: ClientsData;
}

export default function Clients({ data }: ClientsProps) {
  return (
    <section className="py-10 px-6 md:px-16 bg-white">
      <div className="max-w-7xl mx-auto text-center space-y-4">
        <h2 className="text-4xl font-semibold text-[#4D4D4D]">{data.title}</h2>
        <p className="text-[#717171] text-sm md:text-base">{data.subtitle}</p>
        
        <div className="flex flex-wrap items-center justify-around gap-8 pt-6">
          {clientLogos.map((logo, idx) => (
            <div key={idx} className="relative w-12 h-12 flex items-center justify-center p-2">
              <Image
                src={logo}
                alt={`Client ${idx + 1}`}
                width={48}
                height={48}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}