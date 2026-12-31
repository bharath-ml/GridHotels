// This file allows you to configure ESLint according to your project's needs, so that you
// can control the strictness of the linter, the plugins to use, and more.

// For more information about configuring ESLint, visit https://eslint.org/docs/user-guide/configuring/


import React, { createContext, useContext, useEffect, useState } from 'react';
import { gridApi } from '../services/api';
import type { RotatedImagesMap } from '../types/grid';

const FALLBACK_IMAGES: RotatedImagesMap = {
    AboutUs: {
        Hero: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
        WhyGrid: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
        ShowcaseBanner: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80',
        Collage1: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80',
        Collage2: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
        Collage3: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=900&q=80',
    },
    CorporateTravels: {
        Hero: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1600&q=80',
    },
    PropertyOwners: {
        Hero: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80',
        TeamIntro: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    },
    ContactUs: {
        Hero: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1600&q=80',
    },
};

interface SiteImagesContextValue {
    images: RotatedImagesMap;
    getSlot: (page: string, slot: string) => string;
    loaded: boolean;
}

const SiteImagesContext = createContext<SiteImagesContextValue>({
    images: FALLBACK_IMAGES,
    getSlot: (page, slot) => FALLBACK_IMAGES[page]?.[slot] ?? '',
    loaded: false,
});

const STORAGE_KEY = 'grid_hotels_last_session_images';

export const SiteImagesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [images, setImages] = useState<RotatedImagesMap>(FALLBACK_IMAGES);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        let active = true;

        async function loadRotatedImages() {
            try {
                const rawPrev = localStorage.getItem(STORAGE_KEY);
                const prevMap: Record<string, string> = rawPrev ? JSON.parse(rawPrev) : {};

                const fresh = await gridApi.rotateImages(prevMap);
                if (!active) return;

                // Flatten for next login avoidance
                const flatForNext: Record<string, string> = {};
                Object.entries(fresh).forEach(([page, slots]) => {
                    Object.entries(slots).forEach(([slot, url]) => {
                        flatForNext[`${page}_${slot}`] = url;
                    });
                });

                localStorage.setItem(STORAGE_KEY, JSON.stringify(flatForNext));
                setImages((prev) => ({ ...prev, ...fresh }));
            } catch {
                // Silently keep fallback images if server isn't reachable yet
            } finally {
                if (active) setLoaded(true);
            }
        }

        loadRotatedImages();
        return () => {
            active = false;
        };
    }, []);

    const getSlot = (page: string, slot: string) =>
        images[page]?.[slot] || FALLBACK_IMAGES[page]?.[slot] || '';

    return (
        <SiteImagesContext.Provider value={{ images, getSlot, loaded }}>
            {children}
        </SiteImagesContext.Provider>
    );
};

export const useSiteImages = () => useContext(SiteImagesContext);