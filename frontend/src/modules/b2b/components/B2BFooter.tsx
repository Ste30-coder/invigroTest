import React from 'react';
import Link from 'next/link';

export function B2BFooter() {
  return (
    <footer className="mt-auto py-8 px-8 border-t border-gray-100 bg-[#FAFAFA] flex flex-col md:flex-row justify-between items-center gap-4">
      <div>
        <h4 className="text-sm font-black text-brand-maroon-dark mb-1">Invigro B2B</h4>
        <p className="text-[10px] text-gray-400 font-medium">© 2024 Invigro B2B. All rights reserved.</p>
      </div>
      <div className="flex flex-wrap gap-6 text-xs font-bold text-gray-500">
        <Link href="#" className="hover:text-brand-maroon-dark transition-colors">Terms of Sale</Link>
        <Link href="#" className="hover:text-brand-maroon-dark transition-colors">Privacy Policy</Link>
        <Link href="#" className="hover:text-brand-maroon-dark transition-colors">Wholesale FAQ</Link>
        <Link href="#" className="hover:text-brand-maroon-dark transition-colors">Contact Support</Link>
      </div>
    </footer>
  );
}
