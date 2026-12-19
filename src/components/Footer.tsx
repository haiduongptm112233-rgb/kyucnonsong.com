export function Footer() {
  return (
    <footer className="bg-[#FAF7F2] py-12 text-[#231E1A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-8">
          <blockquote className="font-serif text-xl italic leading-relaxed text-[#231E1A]">
            “Lịch sử không phải để mắc kẹt trong nỗi đau, mà để soi sáng lòng nhân ái và giữ gìn hòa bình cho ngày mai.”
          </blockquote>
        </div>

        <div className="pt-6 border-t border-[#E2DACB] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#635950]">
          <p>© 2026 Ký Ức Non Sông</p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#ban-do" className="hover:text-[#231E1A] transition-colors">
              Bản đồ
            </a>
            <a href="#diem-den" className="hover:text-[#231E1A] transition-colors">
              Di tích
            </a>
            <a href="#ung-xu" className="hover:text-[#231E1A] transition-colors">
              Ứng xử
            </a>
            <a href="#luu-but" className="hover:text-[#231E1A] transition-colors">
              Lưu bút
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
