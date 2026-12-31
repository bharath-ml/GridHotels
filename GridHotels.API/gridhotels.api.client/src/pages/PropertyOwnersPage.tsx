// This file allows you to configure ESLint according to your project's needs, so that you
// can control the strictness of the linter, the plugins to use, and more.

// For more information about configuring ESLint, visit https://eslint.org/docs/user-guide/configuring/

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    Briefcase,
    Camera,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Compass,
    CreditCard,
    Hammer,
    Hand,
    Home,
    Plus,
    Quote,
    Ruler,
    ShieldCheck,
    User,
    X,
} from 'lucide-react';
import { useSiteImages } from '../context/SiteImagesContext';
import { gridApi } from '../services/api';
import type { FaqDataItem, GalleryItem, TestimonialItem } from '../types/grid';
import { TiltCard3D } from '../components/TiltCard3D';
import { AnimatedCounter } from '../components/AnimatedCounter';

const WHAT_WE_DO = [
    {
        icon: Hand,
        title: 'FREE YOU OF HASSLES AND WORRIES.',
        desc: 'We take all the hassle out of letting your property, so you can sit back, relax, and let us do all the hard work.',
    },
    {
        icon: Briefcase,
        title: 'MAXIMIZE REVENUES',
        desc: 'We cater to both leisure guests and business travellers, with an industry-leading average length of stay.',
    },
    {
        icon: Ruler,
        title: 'FURNISHING AND STYLING',
        desc: 'Furnish your property with smart, transformable furniture and linens.',
    },
    {
        icon: CreditCard,
        title: 'GUARANTEED PAYMENTS',
        desc: 'We guarantee zero void in rental payments, no matter what. You can rely on us to pay your rent on time, every month.',
    },
    {
        icon: ShieldCheck,
        title: 'CARE FOR YOUR HOME',
        desc: 'An in-house maintenance team, weekly cleaners, and dedicated care managers look after your property 24/7.',
    },
];

const STYLING_STEPS = [
    {
        icon: Ruler,
        title: 'MEET & MEASURE',
        desc: 'We will meet you at your property, measure up, and help you choose the best furnishing option.',
    },
    {
        icon: Compass,
        title: 'STYLE CONCEPT',
        desc: 'We will develop a unique concept to turn your property into an amazing short-term rental home.',
    },
    {
        icon: Hammer,
        title: 'SET UP',
        desc: 'We will organise and set up everything—no need for you to lift a finger.',
    },
    {
        icon: Camera,
        title: 'PHOTOGRAPHY READY',
        desc: 'We will layer, style, and add finishing touches to make your property picture perfect.',
    },
];

const FALLBACK_TESTIMONIALS: TestimonialItem[] = [
    { id: 1, landlordName: 'Saurabh Petkar', quote: 'The services provided by Grid Hotels are exceptional. Zero hassle with tenants and guaranteed rent right on schedule every month.' },
    { id: 2, landlordName: 'Vignesh Kumar', quote: 'Grid Hotels transformed my unfurnished flat into an executive suite. Their maintenance team looks after the home like their own.' },
    { id: 3, landlordName: 'Ananya Reddy', quote: 'Partnering with Grid Hotels gave me complete peace of mind. Corporate guests keep the apartment spotless and payments never miss a date.' },
    { id: 4, landlordName: 'Karthik Subramanian', quote: 'From styling to photography and tenant screening, Grid Hotels handled everything seamlessly within days.' },
];

const FALLBACK_FURNISHING: GalleryItem[] = [
    { id: 1, section: 'OwnerFurnishing', category: 'Furnishing', title: 'Bespoke Hardwood Living Set', imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80' },
    { id: 2, section: 'OwnerFurnishing', category: 'Furnishing', title: 'Architectural Accent Lounge Chair', imageUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80' },
    { id: 3, section: 'OwnerFurnishing', category: 'Furnishing', title: 'Warm Linen & Oak Dining', imageUrl: 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1000&q=80' },
    { id: 4, section: 'OwnerFurnishing', category: 'Furnishing', title: 'Turnkey Executive Bedroom', imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80' },
];

const FALLBACK_FAQS: FaqDataItem[] = [
    {
        id: 1,
        question: 'Why should I trust my property to Grid Hotels? What makes Grid Hotels different?',
        answer:
            'Quite simply, Grid Hotels will be your perfect tenant. We ensure maximum yield, steady cash-flow of your rental payments, and at the same time we raise the value of your real estate investment.\n\nOur offering is differentiated in the following ways:\n• We do not just manage your property. We actually rent the apartment from you for the long-run\n• We will be paying you the rent every month for the duration of our agreement\n• We work with large multinational companies and host their business professionals for at least one month with an average period of five months\n• We help coordinate maintenance and handle client communication\n• Our contracts are flexible, giving you the option to take your property back for other uses, within a short-term notice\n\nAll of the above reasons have helped us to gain the trust of more than 2,000 property owners across the many cities we operate.',
    },
    {
        id: 2,
        question: 'How long will Grid Hotels rent my property for?',
        answer:
            'Our aim is to hold each property for at least three years; our minimum contract duration is 1 year. We want to have a steady list of properties for the long-run, so we build happy, long-term partnerships with our property owners.',
    },
    {
        id: 3,
        question: 'Who will stay in my apartment?',
        answer:
            'Grid Hotels offers corporate accommodation services to more than 80 large multinational companies across major industrial and global hubs. Thus, the typical Grid Hotels guest is a senior business executive who needs accommodation on a medium and long-term stay basis (one month or longer). The average stay period of our guests is five months. Outside of corporate guests, we also host embassy staff, freelancers, and individual business travelers.',
    },
    {
        id: 4,
        question: 'What happens when there is no tenant?',
        answer:
            'Keeping the apartments under rent is our responsibility. As far as you are concerned, your property is occupied 100% of the time. So, even if there is no tenant during a specific period, you have nothing to worry about, as Grid Hotels guarantees to pay the rent.',
    },
    {
        id: 5,
        question: 'Should my apartment be furnished or unfurnished in order for Grid Hotels to lease it?',
        answer:
            'In most cases we prefer to take unfurnished properties and furnish them. With that said, we do examine each property on a case-by-case basis. If your property is furnished, we will need to review the furniture and discuss the available options.',
    },
];

export const PropertyOwnersPage: React.FC = () => {
    const { getSlot } = useSiteImages();
    const [testimonials, setTestimonials] = useState<TestimonialItem[]>(FALLBACK_TESTIMONIALS);
    const [furnishingPhotos, setFurnishingPhotos] = useState<GalleryItem[]>(FALLBACK_FURNISHING);
    const [faqs, setFaqs] = useState<FaqDataItem[]>(FALLBACK_FAQS);

    // Side-by-side carousel indices
    const [testimonialPairIdx, setTestimonialPairIdx] = useState(0);
    const [testimonialPaused, setTestimonialPaused] = useState(false);

    const [furnishingPairIdx, setFurnishingPairIdx] = useState(0);
    const [furnishingPaused, setFurnishingPaused] = useState(false);

    // FAQ open state
    const [openFaqId, setOpenFaqId] = useState<number | null>(1);

    // Submit Property modal state
    const [submitModalOpen, setSubmitModalOpen] = useState(false);
    const [ownerName, setOwnerName] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [email, setEmail] = useState('');
    const [city, setCity] = useState('Chennai');
    const [propertyType, setPropertyType] = useState('2BHK');
    const [furnishedStatus, setFurnishedStatus] = useState('Unfurnished');
    const [submitting, setSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
    const [submitError, setSubmitError] = useState<string | null>(null);

    useEffect(() => {
        gridApi.getTestimonials().then((d) => d?.length && setTestimonials(d)).catch(() => { });
        gridApi.getGallery('OwnerFurnishing').then((d) => d?.length && setFurnishingPhotos(d)).catch(() => { });
        gridApi.getFaqs().then((d) => d?.length && setFaqs(d)).catch(() => { });
    }, []);

    const testimonialPages = Math.max(1, Math.ceil(testimonials.length / 2));
    const furnishingPages = Math.max(1, Math.ceil(furnishingPhotos.length / 2));

    useEffect(() => {
        if (testimonialPaused || testimonialPages <= 1) return;
        const timer = setInterval(() => {
            setTestimonialPairIdx((prev) => (prev + 1) % testimonialPages);
        }, 5000);
        return () => clearInterval(timer);
    }, [testimonialPaused, testimonialPages]);

    useEffect(() => {
        if (furnishingPaused || furnishingPages <= 1) return;
        const timer = setInterval(() => {
            setFurnishingPairIdx((prev) => (prev + 1) % furnishingPages);
        }, 4500);
        return () => clearInterval(timer);
    }, [furnishingPaused, furnishingPages]);

    const handlePropertySubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitError(null);
        setSubmitting(true);
        try {
            const res = await gridApi.submitProperty({
                ownerName,
                mobileNumber,
                email,
                city,
                propertyType,
                furnishedStatus,
            });
            setSubmitSuccess(res.message);
            setOwnerName('');
            setMobileNumber('');
            setEmail('');
        } catch (err) {
            setSubmitError(err instanceof Error ? err.message : 'Unable to submit property right now.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="w-full overflow-hidden">
            {/* 1. Split Hero Banner */}
            <section className="relative bg-[#1B2A4E] text-white min-h-[600px] grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-14 lg:px-20 pt-32 pb-16 z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="max-w-xl space-y-5"
                    >
                        <h1 className="text-3xl sm:text-5xl font-light tracking-wide leading-tight">
                            WE’RE YOUR PERFECT TENANT
                        </h1>
                        <p className="text-sm sm:text-base text-blue-100/90 tracking-wide leading-relaxed uppercase">
                            WE GUARANTEE LONG TERM RENT AND TAKE CARE OF YOUR PROPERTY LIKE IT’S OUR HOME
                        </p>
                        <div className="pt-3 flex flex-col items-start gap-3">
                            <motion.button
                                type="button"
                                whileHover={{ scale: 1.03, y: -2 }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() => {
                                    setSubmitSuccess(null);
                                    setSubmitError(null);
                                    setSubmitModalOpen(true);
                                }}
                                className="px-7 py-3.5 rounded-xl bg-[#F5C518] hover:bg-[#E5B408] text-zinc-900 font-bold text-sm shadow-lg cursor-pointer transition-colors"
                            >
                                Submit Your Property
                            </motion.button>
                            <span className="text-sm font-medium text-blue-100/90">
                                We make an offer within 24 hours
                            </span>
                        </div>
                    </motion.div>
                </div>

                <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-full overflow-hidden">
                    <img
                        src={getSlot('PropertyOwners', 'Hero')}
                        alt="Grid Hotels styled property interior"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#1B2A4E] via-transparent to-transparent opacity-60 lg:opacity-35" />
                </div>
            </section>

            {/* 2. Landlord Peace-of-Mind Intro */}
            <section className="bg-white py-20">
                <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-5">
                        <TiltCard3D intensity={5} className="rounded-2xl overflow-hidden shadow-lg">
                            <div className="aspect-[4/3] w-full">
                                <img
                                    src={getSlot('PropertyOwners', 'TeamIntro')}
                                    alt="Grid Hotels property management professionals"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </TiltCard3D>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-7 text-zinc-600 text-base sm:text-lg leading-relaxed font-light"
                    >
                        Being a landlord is great until you need to find a new tenant or deal with a faulty AC. We take care of everything—from screening new tenants and collecting rent to carrying out maintenance and everything in between. Our comprehensive property management service gives landlords complete peace of mind. Whether you own a single unit or an entire building, let our professionals shoulder the responsibility while you reap the rewards.
                    </motion.div>
                </div>
            </section>

            {/* 3. What We Do For You (5 Cards) */}
            <section className="bg-[#FAF9F6] py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-2xl sm:text-3xl font-medium text-zinc-700 mb-10">
                        What we do for you
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                        {WHAT_WE_DO.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.05 }}
                                >
                                    <TiltCard3D className="bg-white rounded-2xl p-6 border border-zinc-200/80 shadow-xs hover:shadow-lg transition-shadow text-center flex flex-col items-center">
                                        <div className="w-12 h-12 rounded-xl bg-[#B93829]/10 text-[#B93829] flex items-center justify-center mb-4">
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-xs font-bold tracking-wide text-zinc-800 uppercase mb-3">
                                            {item.title}
                                        </h3>
                                        <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{item.desc}</p>
                                    </TiltCard3D>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 4. How Does Our Property Styling Work */}
            <section className="bg-white py-20">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <h2 className="text-2xl sm:text-3xl font-medium text-zinc-700">
                            How does our property styling work
                        </h2>
                        <p className="text-zinc-600 mt-4 text-sm sm:text-base">
                            We will take care of everything from purchasing and installing the right furniture to decorating your home. Here is how it works:
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {STYLING_STEPS.map((step, idx) => {
                            const Icon = step.icon;
                            return (
                                <TiltCard3D
                                    key={step.title}
                                    className="bg-[#FAF9F6] rounded-2xl p-6 border border-zinc-200/80 text-center flex flex-col items-center shadow-xs hover:shadow-md transition-shadow"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-[#B93829] text-white flex items-center justify-center mb-4 shadow-sm">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <span className="text-[11px] font-bold text-[#B93829] tracking-widest mb-1">
                                        STEP 0{idx + 1}
                                    </span>
                                    <h3 className="text-sm font-bold text-zinc-800 mb-2">{step.title}</h3>
                                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{step.desc}</p>
                                </TiltCard3D>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 5. Side-by-Side Sliding Landlord Testimonials */}
            <section
                className="bg-[#9E9E9E]/25 py-20"
                onMouseEnter={() => setTestimonialPaused(true)}
                onMouseLeave={() => setTestimonialPaused(false)}
            >
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl font-medium text-zinc-700">
                            Hear from some of the more than 2,000 landlords we’ve partnered with already
                        </h2>
                        <div className="w-24 h-0.5 bg-[#B93829] mx-auto mt-3" />
                    </div>

                    <div className="relative overflow-hidden">
                        <motion.div
                            animate={{ x: `-${testimonialPairIdx * 100}%` }}
                            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                            className="flex"
                        >
                            {Array.from({ length: testimonialPages }).map((_, pageIdx) => {
                                const pair = testimonials.slice(pageIdx * 2, pageIdx * 2 + 2);
                                return (
                                    <div
                                        key={pageIdx}
                                        className="w-full shrink-0 grid grid-cols-1 md:grid-cols-2 gap-6 px-1"
                                    >
                                        {pair.map((item) => (
                                            <div
                                                key={item.id}
                                                className="bg-white rounded-2xl p-8 shadow-md border border-zinc-200/70 flex flex-col gap-4"
                                            >
                                                <div className="flex items-center justify-center gap-3">
                                                    <div className="w-11 h-11 rounded-full bg-[#B93829]/10 text-[#B93829] flex items-center justify-center">
                                                        <User className="w-6 h-6" />
                                                    </div>
                                                    <h3 className="text-lg font-semibold text-zinc-700">
                                                        {item.landlordName}
                                                    </h3>
                                                </div>
                                                <div className="flex items-start gap-3 text-zinc-600 text-sm sm:text-base leading-relaxed">
                                                    <Quote className="w-6 h-6 text-zinc-300 shrink-0 rotate-180" />
                                                    <p>{item.quote}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                );
                            })}
                        </motion.div>

                        {/* Controls & Dots */}
                        {testimonialPages > 1 && (
                            <div className="flex items-center justify-center gap-4 mt-8">
                                <button
                                    type="button"
                                    aria-label="Previous testimonials"
                                    onClick={() =>
                                        setTestimonialPairIdx((p) => (p - 1 + testimonialPages) % testimonialPages)
                                    }
                                    className="p-2 rounded-full bg-white shadow-sm hover:bg-zinc-100 text-zinc-700 cursor-pointer"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                </button>

                                <div className="flex items-center gap-2">
                                    {Array.from({ length: testimonialPages }).map((_, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            aria-label={`Testimonial slide ${i + 1}`}
                                            onClick={() => setTestimonialPairIdx(i)}
                                            className={`h-2.5 rounded-full transition-all cursor-pointer ${testimonialPairIdx === i ? 'w-6 bg-[#B93829]' : 'w-2.5 bg-zinc-400/50'
                                                }`}
                                        />
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    aria-label="Next testimonials"
                                    onClick={() => setTestimonialPairIdx((p) => (p + 1) % testimonialPages)}
                                    className="p-2 rounded-full bg-white shadow-sm hover:bg-zinc-100 text-zinc-700 cursor-pointer"
                                >
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* 6. Side-by-Side Sliding Furnishing Showcase */}
            <section
                className="bg-white py-20"
                onMouseEnter={() => setFurnishingPaused(true)}
                onMouseLeave={() => setFurnishingPaused(false)}
            >
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl font-medium text-zinc-700">
                            Grid Hotels designs and furnishes your apartment to bring out its very best qualities
                        </h2>
                        <div className="w-24 h-0.5 bg-[#B93829] mx-auto mt-3" />
                    </div>

                    <div className="relative overflow-hidden">
                        <motion.div
                            animate={{ x: `-${furnishingPairIdx * 100}%` }}
                            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
                            className="flex"
                        >
                            {Array.from({ length: furnishingPages }).map((_, pageIdx) => {
                                const pair = furnishingPhotos.slice(pageIdx * 2, pageIdx * 2 + 2);
                                return (
                                    <div
                                        key={pageIdx}
                                        className="w-full shrink-0 grid grid-cols-1 md:grid-cols-2 gap-4 px-1"
                                    >
                                        {pair.map((photo) => (
                                            <div
                                                key={photo.id}
                                                className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-md group"
                                            >
                                                <img
                                                    src={photo.imageUrl}
                                                    alt={photo.title}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                />
                                                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                                    {photo.title}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                );
                            })}
                        </motion.div>

                        {furnishingPages > 1 && (
                            <div className="flex items-center justify-center gap-4 mt-8">
                                <button
                                    type="button"
                                    aria-label="Previous design photos"
                                    onClick={() =>
                                        setFurnishingPairIdx((p) => (p - 1 + furnishingPages) % furnishingPages)
                                    }
                                    className="p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 cursor-pointer"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                </button>
                                <div className="flex items-center gap-2">
                                    {Array.from({ length: furnishingPages }).map((_, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            aria-label={`Design slide ${i + 1}`}
                                            onClick={() => setFurnishingPairIdx(i)}
                                            className={`h-2.5 rounded-full transition-all cursor-pointer ${furnishingPairIdx === i ? 'w-6 bg-[#B93829]' : 'w-2.5 bg-zinc-300'
                                                }`}
                                        />
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    aria-label="Next design photos"
                                    onClick={() => setFurnishingPairIdx((p) => (p + 1) % furnishingPages)}
                                    className="p-2 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-700 cursor-pointer"
                                >
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* 7. By The Numbers + In The News */}
            <section className="bg-[#FAF9F6] py-20">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h2 className="text-xl sm:text-2xl tracking-[0.35em] text-zinc-600 font-medium uppercase">
                        BY THE NUMBERS
                    </h2>
                    <div className="w-20 h-0.5 bg-[#B93829] mx-auto mt-3 mb-12" />

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div>
                            <div className="text-3xl sm:text-4xl font-bold text-[#B93829]">
                                <AnimatedCounter target={120} suffix="+" />
                            </div>
                            <p className="text-xs sm:text-sm text-zinc-600 mt-2 tracking-wider uppercase">HOMES</p>
                        </div>
                        <div>
                            <div className="text-3xl sm:text-4xl font-bold text-[#B93829]">
                                <AnimatedCounter target={20} suffix=" Million" />
                            </div>
                            <p className="text-xs sm:text-sm text-zinc-600 mt-2 tracking-wider uppercase">
                                ANNUAL RENT PAYMENTS
                            </p>
                        </div>
                        <div>
                            <div className="text-3xl sm:text-4xl font-bold text-[#B93829]">
                                <AnimatedCounter target={100} suffix="%" />
                            </div>
                            <p className="text-xs sm:text-sm text-zinc-600 mt-2 tracking-wider uppercase">
                                PAYMENT ON TIME
                            </p>
                        </div>
                        <div>
                            <div className="text-3xl sm:text-4xl font-bold text-[#B93829]">
                                <AnimatedCounter target={7} />
                            </div>
                            <p className="text-xs sm:text-sm text-zinc-600 mt-2 tracking-wider uppercase">
                                INDUSTRIAL CLUSTERS
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#232323] text-white py-20">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h2 className="text-2xl sm:text-3xl font-medium">Grid Hotels in the news</h2>
                    <div className="w-20 h-0.5 bg-[#B93829] mx-auto mt-3 mb-12" />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
                        <div className="space-y-6">
                            <p className="text-zinc-300 leading-relaxed text-sm sm:text-base">
                                “Grid Hotels offers more transparency — listing the address and unit numbers of all its apartments — and allowing users to lease, pay rent and order services online.”
                            </p>
                            <div className="text-xl tracking-widest font-semibold text-white">THE WALL JOURNAL</div>
                        </div>
                        <div className="space-y-6">
                            <p className="text-zinc-300 leading-relaxed text-sm sm:text-base">
                                “Grid Hotels is the go-to option for individuals moving or traveling to a city for as little as a month, or any duration longer.”
                            </p>
                            <div className="text-xl tracking-widest font-semibold text-white">TECH CRUNCH</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. FAQ Accordion ("You have questions, we have answers") */}
            <section className="bg-[#FAF9F6] py-20 sm:py-24">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-3xl font-medium text-zinc-700">
                            You have questions, we have answers
                        </h2>
                        <div className="w-20 h-0.5 bg-[#B93829] mx-auto mt-3" />
                    </div>

                    <div className="bg-white rounded-2xl border border-zinc-200 shadow-xs divide-y divide-zinc-200 overflow-hidden">
                        {faqs.map((faq) => {
                            const isOpen = openFaqId === faq.id;
                            return (
                                <div key={faq.id}>
                                    <button
                                        type="button"
                                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                                        className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-zinc-50/80 transition-colors cursor-pointer"
                                    >
                                        <span className="text-sm sm:text-base font-medium text-zinc-700">
                                            {faq.question}
                                        </span>
                                        <motion.span
                                            animate={{ rotate: isOpen ? 45 : 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="text-zinc-500 shrink-0"
                                        >
                                            <Plus className="w-5 h-5" />
                                        </motion.span>
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.28, ease: 'easeInOut' }}
                                                className="overflow-hidden"
                                            >
                                                <div className="px-6 pb-6 pt-1 text-sm text-zinc-600 leading-relaxed whitespace-pre-line border-t border-zinc-100 bg-zinc-50/50">
                                                    {faq.answer}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Submit Your Property Modal */}
            <AnimatePresence>
                {submitModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSubmitModalOpen(false)}
                        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl relative"
                        >
                            <button
                                type="button"
                                onClick={() => setSubmitModalOpen(false)}
                                className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2.5 rounded-xl bg-[#F5C518]/20 text-amber-700">
                                    <Home className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-zinc-800">Submit Your Property</h3>
                                    <p className="text-xs text-zinc-500">We make an offer within 24 hours</p>
                                </div>
                            </div>

                            {submitSuccess ? (
                                <div className="text-center py-6 space-y-4">
                                    <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                                    <p className="text-zinc-700 font-medium">{submitSuccess}</p>
                                    <button
                                        type="button"
                                        onClick={() => setSubmitModalOpen(false)}
                                        className="px-8 py-3 rounded-xl bg-[#B93829] text-white font-semibold cursor-pointer"
                                    >
                                        Close
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handlePropertySubmit} className="space-y-4">
                                    <input
                                        type="text"
                                        required
                                        placeholder="Owner Full Name"
                                        value={ownerName}
                                        onChange={(e) => setOwnerName(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:border-[#B93829] outline-none text-sm"
                                    />
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <input
                                            type="tel"
                                            required
                                            placeholder="Mobile Number"
                                            value={mobileNumber}
                                            onChange={(e) => setMobileNumber(e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:border-[#B93829] outline-none text-sm"
                                        />
                                        <input
                                            type="email"
                                            required
                                            placeholder="Email Address"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:border-[#B93829] outline-none text-sm"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        <input
                                            type="text"
                                            required
                                            placeholder="City"
                                            value={city}
                                            onChange={(e) => setCity(e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:border-[#B93829] outline-none text-sm"
                                        />
                                        <select
                                            value={propertyType}
                                            onChange={(e) => setPropertyType(e.target.value)}
                                            className="w-full px-3 py-3 rounded-xl border border-zinc-200 focus:border-[#B93829] outline-none text-sm bg-white"
                                        >
                                            <option value="1BHK">1BHK</option>
                                            <option value="2BHK">2BHK</option>
                                            <option value="3BHK">3BHK</option>
                                            <option value="Entire Building">Entire Building</option>
                                        </select>
                                        <select
                                            value={furnishedStatus}
                                            onChange={(e) => setFurnishedStatus(e.target.value)}
                                            className="w-full px-3 py-3 rounded-xl border border-zinc-200 focus:border-[#B93829] outline-none text-sm bg-white"
                                        >
                                            <option value="Unfurnished">Unfurnished</option>
                                            <option value="Semi-Furnished">Semi-Furnished</option>
                                            <option value="Fully Furnished">Fully Furnished</option>
                                        </select>
                                    </div>

                                    {submitError && <p className="text-xs text-[#B93829] font-medium">{submitError}</p>}

                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="w-full py-3.5 rounded-xl bg-[#F5C518] hover:bg-[#E5B408] text-zinc-900 font-bold text-sm shadow-md cursor-pointer transition-colors"
                                    >
                                        {submitting ? 'Submitting...' : 'Submit Property for 24-Hour Offer'}
                                    </button>
                                </form>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};