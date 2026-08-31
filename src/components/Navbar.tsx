import { motion } from 'motion/react';

const Navbar = () => {
  const links = [
    { name: 'Home', href: '#hero' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        ease: 'easeOut',
      }}
      className="sticky top-8 z-50 w-[clamp(200px,40vw,300px)] mx-auto rounded-lg border border-[#4d4d4d] bg-[#1A1A1A]/70 backdrop-blur-md shadow-md"
    >
      <div className="px-[clamp(1rem,2vw,1.5rem)] py-4.5">
        <div className="flex items-center justify-around">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[clamp(0.75rem,2vw,1rem)] font-medium text-white hover:text-gray-300 transition"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
