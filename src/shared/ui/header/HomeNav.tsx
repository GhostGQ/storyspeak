'use client';

import {useEffect, useRef, useState} from 'react';
import {navHomeLinks, resourceLinks} from '../../lib/nav-links';
import Link from 'next/link';
import NavLink from './NavLink';

const HomeNav = () => {
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsResourcesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <nav className='md:flex hidden gap-8 items-center font-semibold'>
      {navHomeLinks.map(({text, href}) => (
        <NavLink key={href} text={text} href={href} />
      ))}
      <div className='relative' ref={dropdownRef}>
        <button
          onClick={() => setIsResourcesOpen(!isResourcesOpen)}
          className='flex items-center gap-1 text-gray-600 hover:text-[#00D9A3] transition-colors cursor-pointer'
        >
          Resources
          <svg
            className='w-4 h-4'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M19 9l-7 7-7-7'
            />
          </svg>
        </button>
        {isResourcesOpen && (
          <div className='absolute top-full right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg min-w-[150px]'>
            {resourceLinks.map(({text, href}) => (
              <Link
                key={href}
                href={href}
                className={`block px-4 py-2 text-gray-600 hover:text-black hover:bg-gray-50 transition-colors cursor-pointer ${
                  text === 'Home' && 'hidden'
                }`}
                onClick={() => setIsResourcesOpen(false)}
              >
                {text}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default HomeNav;
