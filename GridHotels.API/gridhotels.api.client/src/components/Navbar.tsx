// This file allows you to configure ESLint according to your project's needs, so that you
// can control the strictness of the linter, the plugins to use, and more.

// For more information about configuring ESLint, visit https://eslint.org/docs/user-guide/configuring/

import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
    { label: 'ABOUT US', path: '/' },
    { label: 'CORPORATE TRAVELS', path: '/corporate-travels' },
    { label: 'PROPERTY OWNERS', path: '/property-owners' },
    { label: 'CONTACT US', path: '/contact-us' },
];

export const GridLogo: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
    <div className="flex items-center gap-2.5 select-none">
        <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-sm transition-colors duration-300 ${dark ? 'bg-[#B93829] text-white' : 'bg-white/20 backdrop-blur-md text-white border border-white/30'
                }`}
        >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 3.2 3.5 3.1v3.7h-2.3v-2.4h-2.4V12H8.5V8.3L12 5.2z" />
            </svg>
        </div>
        <div className="flex flex-col leading-none">
            <span
                className={`text-sm sm:text-base font-extrabold tracking-[0.18em] transition-colors duration-300 ${dark ? 'text-[#B93829]' : 'text-white'
                    }`}
            >
                GRID HOTELS
            </span>
            <span
                className={`text-[9px] tracking-[0.22em] uppercase mt-0.5 transition-colors duration-300 ${dark ? 'text-zinc-500' : 'text-white/75'
                    }`}
            >
                Serviced Residences
            </span>
        </div>
    </div>
);

export const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { pathname } = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    return (
        <header
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled
                    ? 'bg-white/92 backdrop-blur-lg shadow-[0_4px_24px_rgba(0,0,0,0.06)] py-3 border-b border-zinc-200/70'
                    : 'bg-gradient-to-b from-black/55 via-black/25 to-transparent py-4'
                }`}
        >
            <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
                <Link to="/" className="focus:outline-none">
                    <GridLogo dark={scrolled} />
                </Link>

                {/* Desktop Button-Like Navigation */}
                <nav className="hidden md:flex items-center gap-2">
                    {NAV_ITEMS.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            className={({ isActive }) =>
                                `px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-250
                 transform hover:-translate-y-0.5 active:scale-95 border ${isActive
                                    ? 'bg-[#B93829] text-white border-[#B93829] shadow-md shadow-[#B93829]/25'
                                    : scrolled
                                        ? 'text-zinc-700 border-transparent hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 hover:shadow-sm'
                                        : 'text-white/95 border-transparent hover:border-white/35 hover:bg-white/18 hover:backdrop-blur-md hover:shadow-sm'
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                {/* Mobile Menu Trigger */}
                <button
                    type="button"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    aria-label="Toggle Menu"
                    className={`md:hidden p-2.5 rounded-xl transition-colors ${scrolled
                            ? 'text-zinc-800 bg-zinc-100 hover:bg-zinc-200'
                            : 'text-white bg-white/15 backdrop-blur-md hover:bg-white/25'
                        }`}
                >
                    {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            {/* Mobile Dropdown Drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="md:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-b border-zinc-200 shadow-xl"
                    >
                        <div className="px-5 py-4 flex flex-col gap-2">
                            {NAV_ITEMS.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.path === '/'}
                                    className={({ isActive }) =>
                                        `px-4 py-3 rounded-xl text-xs font-bold tracking-wider transition-all ${isActive
                                            ? 'bg-[#B93829] text-white shadow-sm'
                                            : 'text-zinc-700 hover:bg-zinc-100'
                                        }`
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};