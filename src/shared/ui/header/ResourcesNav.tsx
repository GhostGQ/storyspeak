import {resourceLinks} from '../../lib/nav-links';
import NavLink from './NavLink';

const ResourcesNav = () => {
  return (
    <nav className='md:flex hidden gap-8 items-center font-semibold'>
      {resourceLinks.map(({text, href}) => (
        <NavLink key={href} text={text} href={href} />
      ))}
    </nav>
  );
};

export default ResourcesNav;
