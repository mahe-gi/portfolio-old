import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { path: "/", name: "Home" },
  { path: "/#about", name: "About" },
  { path: "/courses", name: "Courses" },
  { path: "/projects", name: "Projects" },
  { path: "/#contact", name: "Contact" },
];

const Nav = ({ containerStyles, linkStyles, underlineStyles }) => {
  const pathname = usePathname();
  
  return (
    <nav className={containerStyles} role="navigation" aria-label="Main navigation">
      {links.map((link, index) => {
        const isActive = link.path === pathname || 
          (link.path === "/" && pathname === "/") ||
          (link.path.includes("#") && pathname === "/");
        
        return (
          <Link
            href={link.path}
            key={index}
            className={`${linkStyles} ${isActive ? 'text-blue-900' : ''}`}
            aria-current={isActive ? 'page' : undefined}
          >
            <span className="relative">
              {link.name}
              {isActive && underlineStyles && (
                <span className={underlineStyles.replace('group-hover:scale-x-100', 'scale-x-100')} />
              )}
              {!isActive && underlineStyles && (
                <span className={underlineStyles} />
              )}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};

export default Nav;
