import { BlogData } from '@/types/type';
import Image from 'next/image';
import blog1 from '@/images/blog1.jpg';
import blog2 from '@/images/blog2.jpg';
import blog3 from '@/images/blog3.jpg';

const blogImages = [blog1, blog2, blog3];

export default function Blog({ data }: { data: BlogData }) {
  return (
    <section className="py-16 px-6 md:px-24 bg-white text-center">
      <div className="max-w-2xl mx-auto space-y-3">
        <h2 className="text-4xl font-semibold text-[#4D4D4D]">{data.title}</h2>
        <p className="text-[#717171] text-sm">{data.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 max-w-7xl mx-auto">
        {data.articles.map((article) => (
          <div key={article.id} className="relative flex flex-col items-center">
            <div className="w-full h-56 bg-slate-200 rounded-lg">
              <Image
                src={blogImages[article.id - 1]}
                alt={article.title}
                width={368}
                height={286}
              />
            </div>
            <div className="bg-[#F5F7FA] p-6 rounded-lg shadow-md max-w-[85%] -mt-16 text-center space-y-4 border border-gray-100">
              <h3 className="text-[#717171] font-semibold text-sm leading-snug">
                {article.title}
              </h3>
              <button className="text-[#4CAF4F] font-semibold text-sm flex items-center justify-center gap-2 mx-auto hover:underline">
                {article.readMoreText} →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}