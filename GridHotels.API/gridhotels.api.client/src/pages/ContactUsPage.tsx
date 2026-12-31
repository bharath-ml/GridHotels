// This file allows you to configure ESLint according to your project's needs, so that you
// can control the strictness of the linter, the plugins to use, and more.

// For more information about configuring ESLint, visit https://eslint.org/docs/user-guide/configuring/


import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useSiteImages } from '../context/SiteImagesContext';
import { gridApi } from '../services/api';

const GOOGLE_MAPS_DIRECT_URL = 'https://www.google.com/maps?q=Nellore,+Andhra+Pradesh';
const GOOGLE_MAPS_EMBED_URL = 'https://www.google.com/maps?q=Nellore,+Andhra+Pradesh&output=embed';

export const ContactUsPage: React.FC = () => {
    const { getSlot } = useSiteImages();
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [optOutMarketing, setOptOutMarketing] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg(null);
        setSubmitting(true);

        try {
            const res = await gridApi.submitContact({
                fullName,
                email,
                mobileNumber,
                optOutMarketing,
            });
            setSuccessMsg(res.message);
            setFullName('');
            setEmail('');
            setMobileNumber('');
            setOptOutMarketing(false);
        } catch (err) {
            setErrorMsg(err instanceof Error ? err.message : 'Unable to send your inquiry.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="w-full overflow-hidden">
            {/* 1. Dynamic Hero Banner */}
            <section className="relative h-[82vh] min-h-[520px] w-full flex items-center justify-center">
                <motion.img
                    key={getSlot('ContactUs', 'Hero')}
                    src={getSlot('ContactUs', 'Hero')}
                    alt="Grid Hotels concierge support"
                    initial={{ opacity: 0.3, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/60" />

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 max-w-5xl mx-auto px-6 text-center"
                >
                    <h1 className="text-white text-2xl sm:text-4xl md:text-5xl font-light tracking-[0.06em] leading-tight">
                        WE HELP PEOPLE FEEL AT HOME WHEREVER THEY CHOOSE TO LIVE.
                    </h1>
                </motion.div>
            </section>

            {/* 2. Contact Form + Interactive Google Maps */}
            <section className="bg-[#FAF9F6] py-20">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                    {/* Left Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-6 bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-zinc-200/80 flex flex-col justify-center"
                    >
                        <h2 className="text-2xl font-semibold text-zinc-800 mb-2">Get In Touch</h2>
                        <p className="text-sm text-zinc-500 mb-8">
                            Have questions about stays or corporate bookings? Leave your details and our team will contact you.
                        </p>

                        {successMsg ? (
                            <div className="py-10 text-center space-y-4">
                                <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                                <p className="text-zinc-700 font-medium">{successMsg}</p>
                                <button
                                    type="button"
                                    onClick={() => setSuccessMsg(null)}
                                    className="px-6 py-2.5 rounded-xl bg-[#B93829] text-white text-sm font-semibold cursor-pointer"
                                >
                                    Send Another Inquiry
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="relative">
                                    <input
                                        type="text"
                                        required
                                        placeholder="Enter Your Name"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        className="w-full px-4 py-3.5 rounded-xl border border-zinc-300 focus:border-[#B93829] outline-none text-sm transition-colors"
                                    />
                                </div>

                                <div className="relative">
                                    <Mail className="w-4 h-4 text-zinc-400 absolute right-4 top-4 pointer-events-none" />
                                    <input
                                        type="email"
                                        required
                                        placeholder="Enter Your Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-4 py-3.5 rounded-xl border border-zinc-300 focus:border-[#B93829] outline-none text-sm transition-colors pr-10"
                                    />
                                </div>

                                <div className="relative">
                                    <Phone className="w-4 h-4 text-zinc-400 absolute right-4 top-4 pointer-events-none" />
                                    <input
                                        type="tel"
                                        required
                                        placeholder="Enter Your Mobile Number"
                                        value={mobileNumber}
                                        onChange={(e) => setMobileNumber(e.target.value)}
                                        className="w-full px-4 py-3.5 rounded-xl border border-zinc-300 focus:border-[#B93829] outline-none text-sm transition-colors pr-10"
                                    />
                                </div>

                                <label className="flex items-start gap-3 text-xs sm:text-sm text-zinc-600 cursor-pointer pt-1">
                                    <input
                                        type="checkbox"
                                        checked={optOutMarketing}
                                        onChange={(e) => setOptOutMarketing(e.target.checked)}
                                        className="mt-1 rounded border-zinc-300 accent-[#B93829] cursor-pointer"
                                    />
                                    <span>
                                        I don’t want to receive marketing emails from Grid Hotels. I can also opt out of receiving these at any time via the link in the email. Read our Privacy Policy.
                                    </span>
                                </label>

                                {errorMsg && <p className="text-xs text-[#B93829] font-medium">{errorMsg}</p>}

                                <motion.button
                                    type="submit"
                                    disabled={submitting}
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.99 }}
                                    className="w-full py-3.5 rounded-xl bg-[#2B72A8] hover:bg-[#215D8C] disabled:opacity-60 text-white font-semibold text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer transition-colors"
                                >
                                    <Send className="w-4 h-4" />
                                    <span>{submitting ? 'Submitting...' : 'Submit For Review'}</span>
                                </motion.button>
                            </form>
                        )}
                    </motion.div>

                    {/* Right Interactive Google Map */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-6 relative min-h-[430px] rounded-3xl overflow-hidden shadow-md border border-zinc-200 bg-zinc-200"
                    >
                        <a
                            href={GOOGLE_MAPS_DIRECT_URL}
                            target="_blank"
                            rel="noreferrer"
                            className="absolute top-4 left-4 z-10 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white hover:bg-zinc-50 text-[#1A73E8] text-xs font-semibold shadow-md border border-zinc-200 transition-colors"
                        >
                            <MapPin className="w-3.5 h-3.5" />
                            <span>Open in Maps</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                        </a>

                        <iframe
                            title="Grid Hotels Location Map"
                            src={GOOGLE_MAPS_EMBED_URL}
                            className="w-full h-full min-h-[430px] border-0"
                            loading="lazy"
                            allowFullScreen
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </motion.div>
                </div>
            </section>
        </div>
    );
};