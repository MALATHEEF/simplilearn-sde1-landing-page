import Link from 'next/link';
import Image from 'next/image';
import { HeaderData } from '@/types/type';
import logoImage from '@/svgs/logoMain.svg';

interface HeaderProps {
  data: HeaderData;
}

export default function Header({ data }: HeaderProps) {
  return (
    <header className="w-full bg-[#F5F7FA] py-4 px-6 md:px-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div>
          <Image src={logoImage} alt="Logo" className="w-6 h-6" />
        </div>
        <span className="text-3xl font-bold text-[#263238]">{data.logoText}</span>
      </div>

      <nav className="hidden md:flex items-center gap-8">
        {data.navLinks.map((link, idx) => (
          <Link
            key={idx}
            href={link.href}
            className="text-[#18191F] hover:text-[#4CAF4F] text-sm font-medium transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <button className="text-[#4CAF4F] text-sm font-medium hover:underline px-3 py-2">
          {data.loginText}
        </button>
        <button className="bg-[#4CAF4F] hover:bg-[#388E3C] text-white text-sm font-medium px-4 py-2 rounded transition-colors">
          {data.signupText}
        </button>
      </div>
    </header>
  );
}