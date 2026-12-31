// This file allows you to configure ESLint according to your project's needs, so that you
// can control the strictness of the linter, the plugins to use, and more.

// For more information about configuring ESLint, visit https://eslint.org/docs/user-guide/configuring/

import type {
    BookingPayload,
    ContactPayload,
    FaqDataItem,
    GalleryItem,
    PropertyItem,
    PropertySubmissionPayload,
    RotatedImagesMap,
    TestimonialItem,
} from '../types/grid';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
    const res = await fetch(url, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
    });

    if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || `Request failed (${res.status})`);
    }
    return res.json();
}

export const gridApi = {
    rotateImages: (previousSlotUrls: Record<string, string>) =>
        request<RotatedImagesMap>('/api/sitecontent/images/rotate', {
            method: 'POST',
            body: JSON.stringify(previousSlotUrls),
        }),

    getGallery: (section?: string) =>
        request<GalleryItem[]>(
            section ? `/api/sitecontent/gallery?section=${encodeURIComponent(section)}` : '/api/sitecontent/gallery'
        ),

    getProperties: () => request<PropertyItem[]>('/api/sitecontent/properties'),
    getTestimonials: () => request<TestimonialItem[]>('/api/sitecontent/testimonials'),
    getFaqs: () => request<FaqDataItem[]>('/api/sitecontent/faqs'),

    submitBooking: (payload: BookingPayload) =>
        request<{ id: number; message: string }>('/api/inquiries/booking', {
            method: 'POST',
            body: JSON.stringify(payload),
        }),

    submitProperty: (payload: PropertySubmissionPayload) =>
        request<{ id: number; message: string }>('/api/inquiries/property', {
            method: 'POST',
            body: JSON.stringify(payload),
        }),

    submitContact: (payload: ContactPayload) =>
        request<{ id: number; message: string }>('/api/inquiries/contact', {
            method: 'POST',
            body: JSON.stringify(payload),
        }),
};