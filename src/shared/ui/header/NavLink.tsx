import Link from 'next/link';

const NavLink = ({text, href, onClick}: {text: string; href: string; onClick?: () => void}) => {
  return (
    <Link
      href={href}
      className='text-gray-600 no-underline text-[16px] font-medium hover:text-black transition-colors duration-200'
      onClick={onClick}
    >
      {text}
    </Link>
  );
};

export default NavLink;
