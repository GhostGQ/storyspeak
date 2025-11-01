'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import HomeNav from './HomeNav';
import ResourcesNav from './ResourcesNav';

const Header = () => {
  const pathname = usePathname();
  const isHome = pathname === '/';

  return (
    <header className='sticky top-0 bg-white/95 backdrop-blur-[10px] border-b border-gray-200 z-1000 py-4'>
      <div className='max-w-7xl mx-auto px-6 flex justify-between items-center'>
        <div className='text-3xl font-bold text-black'>
          <Link href='/'>
            Story<span className='text-[#00D9A3]'>Speak</span>
          </Link>
        </div>
        {isHome && <HomeNav />}
        <div className='flex gap-5'>
          {!isHome && <ResourcesNav />}
          <Link href='#start' className='btn-primary'>
            Start Free
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
