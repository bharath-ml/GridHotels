// This file allows you to configure ESLint according to your project's needs, so that you
// can control the strictness of the linter, the plugins to use, and more.

// For more information about configuring ESLint, visit https://eslint.org/docs/user-guide/configuring/


import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BedDouble, CheckCircle2, PlayCircle, Sparkles, Tv, Wifi, X, ZoomIn } from 'lucide-react';
import { useSiteImages } from '../context/SiteImagesContext';
import { gridApi } from '../services/api';
import type { GalleryItem, PropertyItem } from '../types/grid';
import { TiltCard3D } from '../components/TiltCard3D';

const AMENITIES = [
    { icon: BedDouble, label: 'BEDSHEET AND TOWEL REPLACEMENT' },
    { icon: Sparkles, label: 'DAILY HOUSEKEEPING' },
    { icon: Wifi, label: 'WIFI' },
    { icon: Tv, label: 'DTH SERVICE' },
    { icon: PlayCircle, label: 'NETFLIX' },
];

const FALLBACK_GALLERY: GalleryItem[] = [
    { id: 1, section: 'CorporateGallery', category: '2BHK', title: 'Executive Master Suite', imageUrl: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=80' },
    { id: 2, section: 'CorporateGallery', category: '2BHK', title: '2BHK Living & Dining', imageUrl: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80' },
    { id: 3, section: 'CorporateGallery', category: '2BHK', title: 'Guest Bedroom', imageUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80' },
    { id: 4, section: 'CorporateGallery', category: '3BHK', title: 'Spacious 6-Seater Dining', imageUrl: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80' },
    { id: 5, section: 'CorporateGallery', category: '3BHK', title: '3BHK Executive Lounge', imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80' },
    { id: 6, section: 'CorporateGallery', category: '3BHK', title: 'King Bedroom Suite', imageUrl: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=80' },
];

const FALLBACK_PROPERTIES: PropertyItem[] = [
    { id: 1, cityName: 'Sricity', address: '', googleMapsUrl: '' },
    { id: 2, cityName: 'Chennai', address: '', googleMapsUrl: '' },
    { id: 3, cityName: 'Krishnapatnam', address: '', googleMapsUrl: '' },
    { id: 4, cityName: 'Tirupathi', address: '', googleMapsUrl: '' },
];

export const CorporateTravelsPage: React.FC = () => {
    const { getSlot } = useSiteImages();
    const [gallery, setGallery] = useState<GalleryItem[]>(FALLBACK_GALLERY);
    const [properties, setProperties] = useState<PropertyItem[]>(FALLBACK_PROPERTIES);
    const [activeFilter, setActiveFilter] = useState<'All' | '2BHK' | '3BHK'>('All');
    const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

    // Booking modal state
    const [modalOpen, setModalOpen] = useState(false);
    const [fullName, setFullName] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [email, setEmail] = useState('');
    const [propertyId, setPropertyId] = useState<number>(0);
    const [guestCount, setGuestCount] = useState<string>('1');
    const [submitting, setSubmitting] = useState(false);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    useEffect(() => {
        gridApi
            .getGallery('CorporateGallery')
            .then((data) => {
                if (data?.length) setGallery(data);
            })
            .catch(() => { });

        gridApi
            .getProperties()
            .then((data) => {
                if (data?.length) setProperties(data);
            })
            .catch(() => { });
    }, []);

    const filteredGallery =
        activeFilter === 'All' ? gallery : gallery.filter((g) => g.category === activeFilter);

    const handleBookSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg(null);

        if (!propertyId) {
            setErrorMsg('Please select a property.');
            return;
        }

        setSubmitting(true);
        try {
            const res = await gridApi.submitBooking({
                fullName,
                mobileNumber,
                email,
                propertyId,
                guestCount: Math.max(1, parseInt(guestCount || '1', 10)),
            });
            setSuccessMsg(res.message);
            setFullName('');
            setMobileNumber('');
            setEmail('');
            setPropertyId(0);
            setGuestCount('1');
        } catch (err) {
            setErrorMsg(err instanceof Error ? err.message : 'Unable to submit booking. Please check your details.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="w-full overflow-hidden">
            {/* 1. Dynamic Hero Banner */}
            <section className="relative h-[78vh] min-h-[480px] w-full flex items-center justify-center">
                <motion.img
                    key={getSlot('CorporateTravels', 'Hero')}
                    src={getSlot('CorporateTravels', 'Hero')}
                    alt="Corporate Travels Residence"
                    initial={{ opacity: 0.3, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/55" />
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 text-center px-6 max-w-4xl"
                >
                    <span className="inline-block px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white text-xs tracking-[0.2em] uppercase mb-4 border border-white/25">
                        Corporate Travels
                    </span>
                    <h1 className="text-white text-3xl sm:text-5xl font-light tracking-wide leading-tight">
                        Turnkey Executive Residences
                    </h1>
                </motion.div>
            </section>

            {/* 2. Common Amenities We Offer */}
            <section className="bg-white py-20">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-14">
                        <h2 className="text-2xl sm:text-3xl font-medium text-zinc-700">
                            Common Amenities We Offer
                        </h2>
                        <div className="w-24 h-0.5 bg-[#B93829] mx-auto mt-3" />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
                        {AMENITIES.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <motion.div
                                    key={item.label}
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.06 }}
                                >
                                    <TiltCard3D className="bg-[#FAF9F6] border border-zinc-200/80 rounded-2xl p-6 flex flex-col items-center text-center justify-center gap-4 shadow-xs hover:shadow-lg transition-shadow">
                                        <div className="w-14 h-14 rounded-2xl bg-white border border-zinc-200 flex items-center justify-center text-zinc-800 shadow-2xs">
                                            <Icon className="w-7 h-7 stroke-[1.6]" />
                                        </div>
                                        <span className="text-xs font-semibold tracking-wider text-zinc-700 leading-snug">
                                            {item.label}
                                        </span>
                                    </TiltCard3D>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 3. Interactive Photo Gallery */}
            <section className="bg-[#FAF9F6] py-20">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl sm:text-3xl font-medium text-zinc-700">Photo Gallery</h2>
                        <div className="w-20 h-0.5 bg-[#B93829] mx-auto mt-3" />

                        {/* Filter Tabs */}
                        <div className="inline-flex items-center gap-2 mt-8 bg-white p-1.5 rounded-full border border-zinc-200 shadow-xs">
                            {(['All', '2BHK', '3BHK'] as const).map((tab) => {
                                const active = activeFilter === tab;
                                return (
                                    <button
                                        key={tab}
                                        type="button"
                                        onClick={() => setActiveFilter(tab)}
                                        className={`relative px-6 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${active ? 'text-white' : 'text-zinc-600 hover:text-zinc-900'
                                            }`}
                                    >
                                        {active && (
                                            <motion.span
                                                layoutId="galleryFilterPill"
                                                transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                                                className="absolute inset-0 bg-[#B93829] rounded-full shadow-sm"
                                            />
                                        )}
                                        <span className="relative z-10">{tab}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Photo Grid */}
                    <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        <AnimatePresence mode="popLayout">
                            {filteredGallery.map((photo) => (
                                <motion.div
                                    key={photo.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.92 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.92 }}
                                    transition={{ duration: 0.3 }}
                                    onClick={() => setLightboxUrl(photo.imageUrl)}
                                    className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-200 shadow-sm hover:shadow-xl cursor-pointer"
                                >
                                    <img
                                        src={photo.imageUrl}
                                        alt={photo.title}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                                        <div>
                                            <span className="text-[10px] font-bold uppercase tracking-wider bg-[#B93829] text-white px-2 py-0.5 rounded-full">
                                                {photo.category}
                                            </span>
                                            <p className="text-white text-sm font-medium mt-1">{photo.title}</p>
                                        </div>
                                        <ZoomIn className="w-5 h-5 text-white/90 shrink-0" />
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    {/* Book Now CTA */}
                    <div className="text-center mt-14">
                        <motion.button
                            type="button"
                            whileHover={{ scale: 1.03, y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => {
                                setSuccessMsg(null);
                                setErrorMsg(null);
                                setModalOpen(true);
                            }}
                            className="px-12 py-4 rounded-xl bg-[#B93829] hover:bg-[#9E2D20] text-white font-semibold text-base tracking-wide shadow-lg shadow-[#B93829]/25 cursor-pointer transition-colors"
                        >
                            Book Now
                        </motion.button>
                    </div>
                </div>
            </section>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {lightboxUrl && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setLightboxUrl(null)}
                        className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        <button
                            type="button"
                            onClick={() => setLightboxUrl(null)}
                            className="absolute top-6 right-6 p-2.5 rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
                        >
                            <X className="w-6 h-6" />
                        </button>
                        <motion.img
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            src={lightboxUrl}
                            alt="Apartment preview"
                            onClick={(e) => e.stopPropagation()}
                            className="max-w-4xl w-full max-h-[82vh] object-contain rounded-2xl shadow-2xl"
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Booking Modal ("Enter Your Details") */}
            <AnimatePresence>
                {modalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setModalOpen(false)}
                        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: 20 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-3xl max-w-lg w-full p-8 sm:p-10 shadow-2xl relative"
                        >
                            <button
                                type="button"
                                onClick={() => setModalOpen(false)}
                                className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            <div className="text-center mb-8">
                                <h3 className="text-2xl sm:text-3xl font-medium text-zinc-700">Enter Your Details</h3>
                                <div className="w-12 h-0.5 bg-[#B93829] mx-auto mt-3" />
                            </div>

                            {successMsg ? (
                                <div className="text-center py-6 space-y-4">
                                    <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                                    <p className="text-zinc-700 font-medium">{successMsg}</p>
                                    <button
                                        type="button"
                                        onClick={() => setModalOpen(false)}
                                        className="mt-2 px-8 py-3 rounded-xl bg-[#B93829] text-white font-semibold cursor-pointer"
                                    >
                                        Done
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleBookSubmit} className="space-y-5">
                                    <input
                                        type="text"
                                        required
                                        placeholder="Enter Your Name"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className="w-full border-b border-zinc-300 focus:border-[#B93829] py-2.5 text-sm outline-none transition-colors bg-transparent"
                                    />
                                    <input
                                        type="tel"
                                        required
                                        placeholder="Enter Your Mobile Number"
                                        value={mobileNumber}
                                        onChange={(e) => setMobileNumber(e.target.value)}
                                        className="w-full border-b border-zinc-300 focus:border-[#B93829] py-2.5 text-sm outline-none transition-colors bg-transparent"
                                    />
                                    <input
                                        type="email"
                                        required
                                        placeholder="Enter Your Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full border-b border-zinc-300 focus:border-[#B93829] py-2.5 text-sm outline-none transition-colors bg-transparent"
                                    />
                                    <select
                                        required
                                        value={propertyId}
                                        onChange={(e) => setPropertyId(Number(e.target.value))}
                                        className="w-full border-b border-zinc-300 focus:border-[#B93829] py-2.5 text-sm outline-none transition-colors bg-transparent text-zinc-700"
                                    >
                                        <option value={0}>Select Property</option>
                                        {properties.map((p) => (
                                            <option key={p.id} value={p.id}>
                                                {p.cityName}
                                            </option>
                                        ))}
                                    </select>
                                    <input
                                        type="number"
                                        min={1}
                                        max={50}
                                        required
                                        placeholder="Number Of Guests"
                                        value={guestCount}
                                        onChange={(e) => setGuestCount(e.target.value)}
                                        className="w-full border-b border-zinc-300 focus:border-[#B93829] py-2.5 text-sm outline-none transition-colors bg-transparent"
                                    />

                                    {errorMsg && <p className="text-xs text-[#B93829] font-medium">{errorMsg}</p>}

                                    <div className="pt-3 text-center">
                                        <button
                                            type="submit"
                                            disabled={submitting}
                                            className="w-full sm:w-52 py-3.5 rounded-xl bg-[#B93829] hover:bg-[#9E2D20] disabled:opacity-60 text-white font-semibold text-sm shadow-md cursor-pointer transition-colors"
                                        >
                                            {submitting ? 'Submitting...' : 'Submit'}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};