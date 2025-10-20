
import React, { useState } from 'react';
import type { Page } from '../types';
import { PhoneIcon, MenuIcon, XIcon, HammerIcon } from './Icons';

interface HeaderProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, setActivePage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems: Page[] = ['Home', 'Services', 'About', 'Gallery', 'Contact'];

  const NavLink: React.FC<{ page: Page }> = ({ page }) => (
    <button
      onClick={() => {
        setActivePage(page);
        setIsMenuOpen(false);
      }}
      className={`px-4 py-2 text-sm font-medium transition-colors duration-300 ${
        activePage === page 
          ? 'text-amber-400' 
          : 'text-white hover:text-amber-300'
      }`}
    >
      {page}
    </button>
  );

  return (
    <header className="bg-slate-800 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => setActivePage('Home')}
          >
            <HammerIcon className="h-8 w-8 text-amber-400 mr-2" />
            <div className="flex flex-col">
              <span className="text-white text-xl font-bold tracking-tight">New Era Construction</span>
              <span className="text-gray-300 text-xs font-light">Great Falls, MT</span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => <NavLink key={item} page={item} />)}
          </nav>

          <div className="hidden md:flex items-center">
            <a href="tel:+14062318799" className="flex items-center bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300 shadow-md">
              <PhoneIcon className="h-4 w-4 mr-2" />
              (406) 231-8799
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
              {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-slate-700">
          <nav className="flex flex-col items-center px-2 pt-2 pb-4 space-y-1">
            {navItems.map((item) => <NavLink key={item} page={item} />)}
            <a href="tel:+14062318799" className="mt-4 flex items-center bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded-full transition-colors duration-300 shadow-md">
              <PhoneIcon className="h-4 w-4 mr-2" />
              Call for a Free Estimate
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
