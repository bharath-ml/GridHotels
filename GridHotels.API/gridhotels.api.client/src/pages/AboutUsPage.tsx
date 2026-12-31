// This file allows you to configure ESLint according to your project's needs, so that you
// can control the strictness of the linter, the plugins to use, and more.

// For more information about configuring ESLint, visit https://eslint.org/docs/user-guide/configuring/


import React from 'react';
import { motion } from 'framer-motion';
import { Award, Clock, Eye, HeartHandshake } from 'lucide-react';
import { useSiteImages } from '../context/SiteImagesContext';
import { TiltCard3D } from '../components/TiltCard3D';
import { AnimatedCounter } from '../components/AnimatedCounter';

const VALUES = [
    {
        icon: Clock,
        title: 'TIME IS EVERYTHING. CHERISH IT.',
        paragraphs: [
            'We believe time is of the utmost importance and the greatest gift we can give ourselves, clients & others.',
            'This belief manifests itself in three ways:',
        ],
        highlights: [
            'No time wasted, save time, hustle for time.',
            'Allocate time where it matters most: prioritize, focus on building and creating.',
        ],
    },
    {
        icon: HeartHandshake,
        title: 'WE CARE ABOUT OUR CLIENTS & COLLEAGUES.',
        paragraphs: [
            'Our goal is to create a product that people love. We invest time in understanding what our clients want, and exceeding their expectations is what we strive to do.',
            'We work hard every day to earn our clients’ respect and trust.',
        ],
        highlights: [],
    },
    {
        icon: Award,
        title: 'EXCELLENCE IS OUR EPIC JOURNEY.',
        paragraphs: [
            'We view excellence as a guiding light towards where we want to take our product, our relationships, and the quality of our work. We’re never done being better and accepting that is essential to our growth and development.',
        ],
        highlights: ['For us, excellence isn’t simply a standard. It’s an exciting way to look at life.'],
    },
    {
        icon: Eye,
        title: 'TRANSPARENCY, ONCE EMBRACED, MAKES EVERYTHING EASIER.',
        paragraphs: [
            'Transparency is a fair, honest, rewarding, and time-saving approach to communication. It establishes trust and cultivates meaningful relationships.',
        ],
        highlights: [
            'At Grid Hotels, we strive to be crystal clear about our booking flow, policies, how we charge, and the caliber of service we strive to deliver for all our guests.',
        ],
    },
];

export const AboutUsPage: React.FC = () => {
    const { getSlot } = useSiteImages();

    return (
        <div className="w-full overflow-hidden">
            {/* 1. Dynamic Hero Section (fixed height, rotates per login/load) */}
            <section className="relative h-[92vh] min-h-[580px] w-full flex items-center justify-center">
                <motion.img
                    key={getSlot('AboutUs', 'Hero')}
                    src={getSlot('AboutUs', 'Hero')}
                    alt="Grid Hotels interior living space"
                    initial={{ opacity: 0.3, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/60" />

                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.85, delay: 0.15 }}
                    className="relative z-10 max-w-5xl mx-auto px-6 text-center"
                >
                    <h1 className="text-white text-2xl sm:text-4xl md:text-5xl font-light tracking-[0.06em] leading-tight drop-shadow-md">
                        WE HELP PEOPLE FEEL AT HOME WHEREVER THEY CHOOSE TO LIVE.
                    </h1>
                </motion.div>
            </section>

            {/* 2. How We Do It */}
            <section className="bg-[#FAF9F6] py-20 sm:py-24 border-b border-zinc-200/70">
                <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="md:col-span-5 md:border-r md:border-zinc-300 md:pr-8"
                    >
                        <h2 className="text-2xl sm:text-3xl font-semibold tracking-wider text-zinc-700">
                            HOW WE DO IT
                        </h2>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="md:col-span-7 md:pl-4"
                    >
                        <p className="text-lg sm:text-xl text-zinc-600 leading-relaxed font-light">
                            We then offer these turnkey apartments for stays of <strong className="font-semibold text-zinc-800">1 week, 15 days, or 30 days</strong>.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* 3. Why Grid Hotels (Dynamic Dark Banner) */}
            <section className="relative py-24 sm:py-32 bg-[#141518] text-white overflow-hidden">
                <img
                    src={getSlot('AboutUs', 'WhyGrid')}
                    alt="Why Grid Hotels lounge"
                    className="absolute inset-0 w-full h-full object-cover opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/60" />

                <div className="relative z-10 max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65 }}
                        className="md:col-span-7 md:border-r md:border-white/30 md:pr-10"
                    >
                        <p className="text-base sm:text-xl leading-relaxed text-zinc-200 font-light">
                            Today’s world moves at the speed of a few clicks, and yet finding, furnishing, and setting up a new place to call home can still take up to{' '}
                            <strong className="font-bold text-white">4 weeks</strong> or more.{' '}
                            <span className="text-[#E06D5E] font-medium">Grid Hotels</span> was built to do all the legwork for you — so you can simply show up and start living.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65, delay: 0.1 }}
                        className="md:col-span-5 md:pl-6"
                    >
                        <h2 className="text-2xl sm:text-4xl font-bold tracking-wider text-white">
                            WHY GRID HOTELS
                        </h2>
                    </motion.div>
                </div>
            </section>

            {/* 4. By The Numbers */}
            <section className="bg-white py-20">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h2 className="text-xl sm:text-2xl tracking-[0.35em] text-zinc-600 font-medium uppercase">
                        BY THE NUMBERS
                    </h2>
                    <div className="w-20 h-0.5 bg-[#B93829] mx-auto mt-3 mb-14" />

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="p-4">
                            <div className="text-3xl sm:text-4xl font-bold text-[#B93829]">
                                <AnimatedCounter target={11500} suffix="+" />
                            </div>
                            <p className="text-sm text-zinc-600 mt-2">Happy Customers</p>
                        </div>
                        <div className="p-4">
                            <div className="text-3xl sm:text-4xl font-bold text-[#B93829]">
                                <AnimatedCounter target={3} prefix="₹" suffix="+ Cr" />
                            </div>
                            <p className="text-sm text-zinc-600 mt-2">Savings made on brokerage</p>
                        </div>
                        <div className="p-4">
                            <div className="text-3xl sm:text-4xl font-bold text-[#B93829]">
                                <AnimatedCounter target={125} />
                            </div>
                            <p className="text-sm text-zinc-600 mt-2">Beautiful Houses</p>
                        </div>
                        <div className="p-4">
                            <div className="text-3xl sm:text-4xl font-bold text-[#B93829]">
                                <AnimatedCounter target={7} />
                            </div>
                            <p className="text-sm text-zinc-600 mt-2">Industrial clusters</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Wide Showcase Banner (Fixed Ratio, Dynamic Image) */}
            <section className="w-full">
                <div className="relative w-full h-[340px] sm:h-[480px] overflow-hidden">
                    <img
                        src={getSlot('AboutUs', 'ShowcaseBanner')}
                        alt="Modern furnished Grid Hotels apartment"
                        className="w-full h-full object-cover"
                    />
                </div>
            </section>

            {/* 6. Our Values (2x2 3D-Tilt Cards) */}
            <section className="bg-[#FAF9F6] py-20 sm:py-24">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-2xl sm:text-3xl font-semibold tracking-wider text-zinc-700 uppercase">
                            OUR VALUES
                        </h2>
                        <div className="w-20 h-0.5 bg-[#B93829] mx-auto mt-3" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {VALUES.map((val, idx) => {
                            const Icon = val.icon;
                            return (
                                <motion.div
                                    key={val.title}
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                                >
                                    <TiltCard3D className="bg-white rounded-2xl p-8 border border-zinc-200/80 shadow-sm hover:shadow-xl transition-shadow duration-300">
                                        <div className="flex items-start gap-4 mb-5">
                                            <div className="p-3 rounded-xl bg-[#B93829]/10 text-[#B93829] shrink-0">
                                                <Icon className="w-7 h-7 stroke-[1.75]" />
                                            </div>
                                            <h3 className="text-xl sm:text-2xl font-medium tracking-wide text-zinc-700 leading-snug">
                                                {val.title}
                                            </h3>
                                        </div>

                                        <div className="space-y-4 text-zinc-600 text-sm sm:text-base leading-relaxed pl-1">
                                            {val.paragraphs.map((p) => (
                                                <p key={p}>{p}</p>
                                            ))}
                                            {val.highlights.map((h) => (
                                                <p key={h} className="font-semibold text-zinc-800">
                                                    {h}
                                                </p>
                                            ))}
                                        </div>
                                    </TiltCard3D>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 7. Who We Are (Dynamic Collage + Founders Story) */}
            <section className="bg-[#F3F1EC] py-20 sm:py-24">
                <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Left Column: Photo + Who We Are Text */}
                    <div className="lg:col-span-6 space-y-10">
                        <TiltCard3D intensity={5} className="overflow-hidden rounded-2xl shadow-lg">
                            <div className="aspect-[16/10] w-full">
                                <img
                                    src={getSlot('AboutUs', 'Collage1')}
                                    alt="Grid Hotels residence lounge"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </TiltCard3D>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="space-y-5"
                        >
                            <h2 className="text-2xl sm:text-3xl font-semibold tracking-wider text-zinc-700">
                                WHO WE ARE
                            </h2>
                            <p className="text-zinc-600 leading-relaxed text-base">
                                Grid Hotels is a growing global team of real estate experts, designers, engineers, travelers, operations specialists, hospitality professionals, and locals with a vision of making people
                            </p>
                            <div className="inline-block bg-indigo-100/90 text-zinc-800 font-semibold px-4 py-2 rounded-lg -skew-x-3 shadow-xs">
                                feel at home wherever they choose to live.
                            </div>
                            <p className="text-zinc-600 leading-relaxed text-base pt-2">
                                Each and every one of us has experienced the pains of moving or relocating. In fact{' '}
                                <strong className="text-zinc-800">Kalpana and Bhargav</strong>, our founders, started Grid Hotels after living in 7 different cities in just 10 years and were determined to find a better way to experience city living.
                            </p>
                        </motion.div>
                    </div>

                    {/* Right Column: Stacked 2 Dynamic Photos */}
                    <div className="lg:col-span-6 space-y-8">
                        <TiltCard3D intensity={5} className="overflow-hidden rounded-2xl shadow-lg">
                            <div className="aspect-[16/10] w-full">
                                <img
                                    src={getSlot('AboutUs', 'Collage2')}
                                    alt="Guests working comfortably at Grid Hotels"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </TiltCard3D>

                        <TiltCard3D intensity={5} className="overflow-hidden rounded-2xl shadow-lg">
                            <div className="aspect-[16/10] w-full">
                                <img
                                    src={getSlot('AboutUs', 'Collage3')}
                                    alt="Modern Grid Hotels apartment living"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </TiltCard3D>
                    </div>
                </div>
            </section>
        </div>
    );
};