"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [activePage, setActivePage] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Load theme preference from localStorage on component mount
  useEffect(() => {
    setMounted(true);
    
    if (typeof window !== 'undefined') {
      // Set active page based on current pathname
      const currentPath = window.location.pathname;
      setActivePage(currentPath);
      
      // Listen for navigation changes
      const handleLocationChange = () => {
        const newPath = window.location.pathname;
        setActivePage(newPath);
      };
      
      // Listen for popstate (back/forward navigation)
      window.addEventListener('popstate', handleLocationChange);
      
      // Theme detection
      const savedTheme = localStorage.getItem('theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        setIsDarkMode(true);
        document.documentElement.classList.add('dark');
        document.documentElement.style.setProperty('--background', '#1F2020');
        document.documentElement.style.setProperty('--foreground', '#ffffff');
      } else {
        setIsDarkMode(false);
        document.documentElement.classList.remove('dark');
        document.documentElement.style.setProperty('--background', '#ffffff');
        document.documentElement.style.setProperty('--foreground', '#171717');
      }
      
      // Cleanup listener
      return () => {
        window.removeEventListener('popstate', handleLocationChange);
      };
    }
  }, []);

  // Toggle theme function
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      document.documentElement.style.setProperty('--background', '#1F2020');
      document.documentElement.style.setProperty('--foreground', '#ffffff');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      document.documentElement.style.setProperty('--background', '#ffffff');
      document.documentElement.style.setProperty('--foreground', '#171717');
    }
  };

  // Helper function to get active link classes
  const getActiveLinkClass = (path: string) => {
    if (!mounted) {
      return 'py-2 px-3 rounded-xl transition-colors duration-200 hover:bg-gray-200 dark:hover:bg-gray-600';
    }
    
    const isActive = activePage === path;
    const activeClass = isActive ? (isDarkMode ? 'bg-[#4a4a4a]' : 'bg-white') : 'hover:bg-gray-200 dark:hover:bg-gray-600';
    return `py-2 px-3 rounded-xl transition-colors duration-200 ${activeClass}`;
  };

  // Helper function specifically for center navigation with white hover
  const getCenterNavLinkClass = (path: string) => {
    if (!mounted) {
      return 'py-2 px-3 rounded-xl transition-colors duration-200 hover:bg-white dark:hover:bg-gray-600';
    }
    
    const isActive = activePage === path;
    const activeClass = isActive ? (isDarkMode ? 'bg-[#4a4a4a]' : 'bg-white') : 'hover:bg-white dark:hover:bg-gray-600';
    return `py-2 px-3 rounded-xl transition-colors duration-200 ${activeClass}`;
  };

  // Mobile nav links
  const mobileNavLinks = [
    { href: '/', label: 'Home', icon: '/home.png' },
    { href: '/picture', label: 'Gallery', icon: '/image.png' },
    { href: '/video', label: 'Video', icon: '/video.png' },
    { href: '/enhancer', label: 'Enhancer', icon: '/enhancer.png' },
    { href: '/realtime', label: 'Realtime', icon: '/realtime.png' },
    { href: '/edit', label: 'Edit', icon: '/edit.png' },
    { href: '/assets', label: 'Assets', icon: '/assets.png' },
    { href: '/gallerie', label: 'Gallery', icon: '/gallerie.png' },
    { href: '/support', label: 'Support', icon: '/support.png' },
    { href: '/bell', label: 'Notifications', icon: '/bell.png' },
    { href: '/profile', label: 'Profile', icon: '/avatar.svg' },
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="w-full bg-white shadow-md py-4 px-4 flex items-center justify-between transition-colors duration-200
        sm:flex hidden"
        style={mounted && isDarkMode ? {backgroundColor: '#1F2020'} : {}}
      >
        <div className="flex items-center space-x-4">
          <Link href="/">
            <Image 
              src="/Krealogo.png" 
              alt="KreaAI Logo" 
              width={30} 
              height={30}
              style={mounted && isDarkMode ? { filter: 'brightness(0) invert(1)' } : {}}
             />
          </Link>
          
          {/* User Profile Section */}
          <div className="flex items-center space-x-3 cursor-pointer ">
            <Image 
              src="/avatar.svg" 
              alt="User Avatar" 
              width={28} 
              height={28}
              className="rounded-full"
            />
            <span className={`text-sm font-medium ${mounted ? (isDarkMode ? 'text-white' : 'text-black') : 'text-black'}`}>
              idowutimothyabimbola
            </span>
            {/* Dropdown Arrow */}
            <svg 
              className={`w-4 h-4 ${mounted ? (isDarkMode ? 'text-gray-400' : 'text-black') : 'text-black'}`}
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        {/* center navbar */}
        <div className={`flex items-center space-x-3 rounded-xl p-2 ${mounted ? (isDarkMode ? 'bg-[#6b6b6b]' : 'bg-[#F5F5F5]') : 'bg-[#F5F5F5]'}`}>
          <Link href="/" className={getCenterNavLinkClass('/')}>
            <Image 
              src="/home.png" 
              alt="Home" 
              width={20} 
              height={20}
              className={mounted && isDarkMode ? 'filter brightness-0 invert' : ''}
            />
          </Link>
          <Link href="/picture" className={getCenterNavLinkClass('/picture')}>
            <Image 
              src="/image.png" 
              alt="Gallery" 
              width={20} 
              height={20}
              className={mounted && isDarkMode ? 'filter brightness-0 invert' : ''}
            />
          </Link>
          <Link href="/video" className={getCenterNavLinkClass('/video')}>
            <Image 
              src="/video.png" 
              alt="Video" 
              width={20} 
              height={20}
              className={mounted && isDarkMode ? 'filter brightness-0 invert' : ''}
            />
          </Link>
          <Link href="/enhancer" className={getCenterNavLinkClass('/enhancer')}>
            <Image 
              src="/enhancer.png" 
              alt="Enhancer" 
              width={20} 
              height={20}
              className={mounted && isDarkMode ? 'filter brightness-0 invert' : ''}
            />
          </Link>
          <Link href="/realtime" className={getCenterNavLinkClass('/realtime')}>
            <Image 
              src="/realtime.png" 
              alt="Realtime" 
              width={20} 
              height={20}
              className={mounted && isDarkMode ? 'filter brightness-0 invert' : ''}
            />
          </Link>
          <Link href="/edit" className={getCenterNavLinkClass('/edit')}>
            <Image 
              src="/edit.png" 
              alt="Edit" 
              width={20} 
              height={20}
              className={mounted && isDarkMode ? 'filter brightness-0 invert' : ''}
            />
          </Link>
          <Link href="/assets" className={getCenterNavLinkClass('/assets')}>
            <Image 
              src="/assets.png" 
              alt="Assets" 
              width={20} 
              height={20}
              className={mounted && isDarkMode ? 'filter brightness-0 invert' : ''}
            />
          </Link>
        </div>


        {/* right navbar */}
        <div className='flex items-center space-x-4 '>
          <Link href="/gallerie" className={`flex items-center rounded-xl p-2 ${mounted ? (isDarkMode ? 'bg-[#6b6b6b]' : 'bg-[#F5F5F5]') : 'bg-[#F5F5F5]'}`}>
            <Image 
              src="/gallerie.png" 
              alt="Galleries" 
              width={20} 
              height={20}
              className={mounted && isDarkMode ? 'filter brightness-0 invert' : ''}
            />
            <span className={`ml-2 text-sm font-medium ${mounted ? (isDarkMode ? 'text-white' : 'text-black') : 'text-black'}`}>Gallery
            
            </span>
          </Link>
          <Link href="/support" className={`flex items-center rounded-xl p-2 ${mounted ? (isDarkMode ? 'bg-[#6b6b6b]' : 'bg-[#F5F5F5]') : 'bg-[#F5F5F5]'}`}>
            <Image 
              src="/support.png" 
              alt="Support" 
              width={20} 
              height={20}
              className={mounted && isDarkMode ? 'filter brightness-0 invert' : ''}
            />
            <span className={`ml-2 text-sm font-medium ${mounted ? (isDarkMode ? 'text-white' : 'text-black') : 'text-black'}`}>Support</span>
          </Link>

          {/* Theme Toggle Button - positioned before bell */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
            aria-label="Toggle theme"
          >
            <Image 
              src="/brightness.png" 
              alt="Theme Toggle" 
              width={20} 
              height={20}
              className={mounted && isDarkMode ? 'filter brightness-0 invert' : ''}
            />
          </button>
            {/* Bell Icon */}
          <Link href="/bell"className={`flex items-center rounded-xl p-2 ${mounted ? (isDarkMode ? 'bg-[#6b6b6b]' : 'bg-[#F5F5F5]') : 'bg-[#F5F5F5]'}`}>
            <Image 
              src="/bell.png" 
              alt="Bell" 
              width={20} 
              height={20}
              className={mounted && isDarkMode ? 'filter brightness-0 invert' : ''}
            />
          </Link>

          {/* User Avatar */}
          <Link href="/profile" className="flex items-center">
            <Image 
              src="/avatar.svg" 
              alt="User Avatar" 
              width={30} 
              height={30}
              className="rounded-full"
            />
          </Link>
           
        </div>
      </nav>

      {/* Mobile Navbar */}
      <nav className="w-full py-3 px-4 flex items-center justify-between sm:hidden">
        {/* Logo left */}
        <Link href="/">
          <Image 
            src="/Krealogo.png" 
            alt="KreaAI Logo" 
            width={30} 
            height={30}
            style={mounted && isDarkMode ? { filter: 'brightness(0) invert(1)' } : {}}
          />
        </Link>
        {/* Right side: theme toggle & menu button */}
        <div className="flex items-center space-x-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg transition-colors duration-200"
            aria-label="Toggle theme"
            style={{ background: 'none' }}
          >
            <Image 
              src="/brightness.png" 
              alt="Theme Toggle" 
              width={22} 
              height={22}
              className={mounted && isDarkMode ? 'filter brightness-0 invert' : ''}
            />
          </button>
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-lg transition-colors duration-200"
            aria-label="Open menu"
            style={{ background: 'none' }}
          >
            <Image src="/menuIcon.svg" alt="Menu" width={26} height={26} />
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col px-6 py-6 transition-all duration-300"
          style={{
            background: mounted && isDarkMode ? '#1F2020' : '#fff',
            color: mounted && isDarkMode ? '#fff' : '#171717',
          }}
        >
          {/* Top bar: exit button right */}
          <div className="flex items-center justify-between mb-6">
            <Link href="/">
              <Image 
                src="/Krealogo.png" 
                alt="KreaAI Logo" 
                width={30} 
                height={30}
                style={mounted && isDarkMode ? { filter: 'brightness(0) invert(1)' } : {}}
              />
            </Link>
            <div className="flex items-center space-x-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg transition-colors duration-200"
                aria-label="Toggle theme"
                style={{ background: 'none' }}
              >
                <Image 
                  src="/brightness.png" 
                  alt="Theme Toggle" 
                  width={22} 
                  height={22}
                  className={mounted && isDarkMode ? 'filter brightness-0 invert' : ''}
                />
              </button>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg transition-colors duration-200"
                aria-label="Close menu"
                style={{ background: 'none' }}
              >
                <Image src="/x.svg" alt="Close" width={26} height={26} />
              </button>
            </div>
          </div>
          {/* Nav links */}
          <div className="flex flex-col space-y-4">
            {mobileNavLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center space-x-3 py-2 px-2 rounded-xl transition-colors duration-200
                  ${activePage === link.href ? (isDarkMode ? 'bg-[#4a4a4a]' : 'bg-gray-100') : ''}
                  hover:bg-gray-200 dark:hover:bg-gray-600`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Image
                  src={link.icon}
                  alt={link.label}
                  width={22}
                  height={22}
                  className={mounted && isDarkMode ? 'filter brightness-0 invert' : ''}
                />
                <span className="text-base font-medium">{link.label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
