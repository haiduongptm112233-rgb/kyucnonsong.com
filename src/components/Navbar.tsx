import { useState } from 'react';
import { Feather, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#tu-lieu', label: 'Tư liệu' },
  { href: '#ban-do', label: 'Bản đồ' },
  { href: '#diem-den', label: 'Di tích' },
  { href: '#ung-xu', label: 'Ứng xử' },
  { href: '#luu-but', label: 'Lưu bút' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E2DACB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#231E1A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B3E26]"
        >
          Ký Ức Non Sông
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Điều hướng chính">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-[#635950] hover:text-[#231E1A] border-b border-transparent hover:border-[#6B3E26] py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B3E26]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#luu-but"
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-[#FAF7F2] bg-[#6B3E26] hover:bg-[#55301D] transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B3E26]"
          >
            <Feather className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ghi lưu bút</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#231E1A] border border-[#E2DACB] hover:bg-[#F1EBE0] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B3E26]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Menu di động"
          className="md:hidden border-t border-[#E2DACB] bg-[#FAF7F2] px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="block py-2.5 px-3 text-sm text-[#231E1A] hover:bg-[#F1EBE0] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
