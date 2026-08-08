import { CTAData } from '@/types/type';

export default function CTA({ data }: { data: CTAData }) {
  return (
    <section className="bg-[#F5F7FA] py-16 px-6 text-center space-y-8">
      <h2 className="text-4xl md:text-5xl font-bold text-[#263238] leading-tight">
        {data.titleLine1} <br />
        {data.titleLine2}
      </h2>
      <button className="bg-[#4CAF4F] hover:bg-[#388E3C] text-white font-medium px-8 py-3.5 rounded transition-colors inline-flex items-center gap-2">
        {data.buttonText} →
      </button>
    </section>
  );
}