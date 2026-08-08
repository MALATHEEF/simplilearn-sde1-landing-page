import { TestimonialData } from '@/types/type';
import Image from 'next/image';
import teslaLogo from '@/images/TimName.jpg';
import t1 from '@/svgs/Tesla1.svg';
import t2 from '@/svgs/Tesla2.svg';
import t3 from '@/svgs/Tesla3.svg';
import t4 from '@/svgs/Tesla4.svg';
import t5 from '@/svgs/Tesla5.svg';
import t6 from '@/svgs/Tesla6.svg';

const clientLogos = [t1, t2, t3, t4, t5, t6];

export default function Testimonial({ data }: { data: TestimonialData }) {
  return (
    <section className="bg-[#F5F7FA] py-16 px-6 md:px-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">
        <div className="w-64 h-64 mr-4 ml-10 flex items-center justify-center">
          <Image src={teslaLogo} alt="Client Logo" width={326} height={326} />
        </div>

        <div className="flex-1 space-y-6">
          <p className="text-[#717171] text-sm md:text-base leading-relaxed">
            {data.quote}
          </p>
          <div>
            <h4 className="text-[#4CAF4F] font-semibold text-lg">{data.author}</h4>
            <p className="text-[#89939E] text-xs md:text-sm">{data.role}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-6 opacity-70 text-xl font-bold text-gray-700">
              {clientLogos.map((logo, idx) => (
                <div key={idx} className="relative w-8 h-8 flex items-center justify-center p-1">
                  <Image
                    src={logo}
                    alt={`Client Logo ${idx + 1}`}
                    width={48}
                    height={48}
                  />
                </div>
              ))}
            <button className="text-[#4CAF4F] font-semibold text-sm flex items-center gap-2 hover:underline">
              {data.ctaText} →
            </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}