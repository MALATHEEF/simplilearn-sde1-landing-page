import Link from 'next/link';
import Image from 'next/image';
import { FooterData } from '@/types/type';
import { svgMap } from '@/svgs/index';

export default function Footer({ data }: { data: FooterData }) {
  return (
    <footer className="bg-[#263238] text-white py-16 px-6 md:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12">
        <div className="md:col-span-2 space-y-8">
          <div className="flex items-center gap-2">
            {/* <span className="text-[#4CAF4F] text-2xl font-black">❖</span> */}
            {svgMap['logoMain'] && (
              <Image src={svgMap['logoMain']} alt="Logo" width={40} height={40} />
            )}
            <span className="text-2xl font-bold">{data.logoText}</span>
          </div>
          <p className="text-[#F5F7FA] text-xs leading-relaxed whitespace-pre-line">
            {data.copyrightText}
          </p>
          <div className="flex gap-4 text-sm text-gray-300">
            {svgMap['socialIcon2'] && (
              <Image src={svgMap['socialIcon2']} alt="Dribbble" width={24} height={24} className="cursor-pointer hover:opacity-80" />
            )}
            {svgMap['path1'] && (
              <Image src={svgMap['path1']} alt="Twitter" width={24} height={24} className="cursor-pointer hover:opacity-80" />
            )}
            {svgMap['socialIcon1'] && (
              <Image src={svgMap['socialIcon1']} alt="Instagram" width={24} height={24} className="cursor-pointer hover:opacity-80" />
            )}
            {svgMap['path2'] && (
              <Image src={svgMap['path2']} alt="YouTube" width={24} height={24} className="cursor-pointer hover:opacity-80" />
            )}
          </div>
        </div>
        {data.columns?.map((col, idx) => (
          <div key={idx} className="space-y-4">
            <h4 className="font-semibold text-lg">{col.title}</h4>
            <ul className="space-y-3">
              {col.links.map((link, linkIdx) => (
                <li key={linkIdx}>
                  <Link
                    href={link.href}
                    className="text-[#F5F7FA] text-xs hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="space-y-4">
          <h4 className="font-semibold text-lg">{data.newsletterTitle}</h4>
          <div className="relative">
            <input
              type="email"
              placeholder={data.newsletterPlaceholder}
              className="bg-[#515B60] text-xs text-white placeholder-gray-300 px-4 py-3 rounded-md w-full focus:outline-none"
            />
            <button className="absolute right-3 top-3 text-xs text-white">
              {svgMap['send'] && (
                <Image src={svgMap['send']} alt="Send" width={16} height={16} />
              )}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}