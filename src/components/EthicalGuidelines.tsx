import { ETHICAL_PRINCIPLES } from '../data/heritageData';

export function EthicalGuidelines() {
  return (
    <section id="ung-xu" className="py-16 lg:py-24 border-b border-[#E2DACB] bg-[#FAF7F2]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wide text-[#9E2A2B] mb-2">
              Chuẩn mực nhân văn
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231E1A] text-balance">
              Ứng xử văn minh tại di tích
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#635950]">
              Bốn nguyên tắc tối giản giúp giữ gìn sự tôn nghiêm cho không gian tưởng niệm lịch sử.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {ETHICAL_PRINCIPLES.map((item) => (
              <div key={item.number} className="border-t border-[#D5CCB9] pt-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-xl font-semibold text-[#B58938] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#231E1A]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#635950]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
