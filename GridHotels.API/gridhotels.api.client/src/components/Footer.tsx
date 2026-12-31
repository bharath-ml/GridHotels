// This file allows you to configure ESLint according to your project's needs, so that you
// can control the strictness of the linter, the plugins to use, and more.

// For more information about configuring ESLint, visit https://eslint.org/docs/user-guide/configuring/


import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import { gridApi } from '../services/api';
import type { PropertyItem } from '../types/grid';
import { GridLogo } from './Navbar';

const FALLBACK_PROPERTIES: PropertyItem[] = [
    { id: 1, cityName: 'Sricity', address: '', googleMapsUrl: 'https://maps.google.com/?q=Sri+City+Andhra+Pradesh' },
    { id: 2, cityName: 'Chennai', address: '', googleMapsUrl: 'https://maps.google.com/?q=Chennai+Tamil+Nadu' },
    { id: 3, cityName: 'Krishnapatnam', address: '', googleMapsUrl: 'https://maps.google.com/?q=Nellore+Andhra+Pradesh' },
    { id: 4, cityName: 'Tirupathi', address: '', googleMapsUrl: 'https://maps.google.com/?q=Tirupati+Andhra+Pradesh' },
];

export const Footer: React.FC = () => {
    const [properties, setProperties] = useState<PropertyItem[]>(FALLBACK_PROPERTIES);

    useEffect(() => {
        gridApi
            .getProperties()
            .then((data) => {
                if (data?.length) setProperties(data);
            })
            .catch(() => { });
    }, []);

    return (
        <footer className="bg-[#141518] text-zinc-300 border-t border-zinc-800">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
                {/* Brand */}
                <div className="space-y-3">
                    <Link to="/">
                        <GridLogo dark={false} />
                    </Link>
                    <p className="text-xs text-zinc-400 max-w-xs leading-relaxed pt-2">
                        Turnkey corporate apartments & long-term serviced residences designed to make you feel at home anywhere.
                    </p>
                </div>

                {/* Our Properties */}
                <div>
                    <h4 className="text-white font-semibold text-base mb-4 tracking-wide">Our Properties</h4>
                    <ul className="space-y-2.5 text-sm">
                        {properties.map((prop) => (
                            <li key={prop.id}>
                                <a
                                    href={prop.googleMapsUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
                                >
                                    <MapPin className="w-3.5 h-3.5 text-[#B93829]" />
                                    <span>{prop.cityName}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Us */}
                <div>
                    <h4 className="text-white font-semibold text-base mb-4 tracking-wide">Contact Us</h4>
                    <ul className="space-y-2.5 text-sm">
                        <li>
                            <a
                                href="tel:+917901333331"
                                className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
                            >
                                <Phone className="w-3.5 h-3.5 text-[#B93829]" />
                                <span>+91 7901333331</span>
                            </a>
                        </li>
                        <li>
                            <a
                                href="tel:+917901333332"
                                className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
                            >
                                <Phone className="w-3.5 h-3.5 text-[#B93829]" />
                                <span>+91 7901333332</span>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-zinc-800/80 py-4 text-center text-xs text-zinc-500">
                © {new Date().getFullYear()} Grid Hotels. All rights reserved.
            </div>
        </footer>
    );
};