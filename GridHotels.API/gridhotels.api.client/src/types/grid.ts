// This file allows you to configure ESLint according to your project's needs, so that you
// can control the strictness of the linter, the plugins to use, and more.

// For more information about configuring ESLint, visit https://eslint.org/docs/user-guide/configuring/

export type RotatedImagesMap = Record<string, Record<string, string>>;

export interface PropertyItem {
    id: number;
    cityName: string;
    address: string;
    googleMapsUrl: string;
}

export interface GalleryItem {
    id: number;
    section: string;
    category: string;
    title: string;
    imageUrl: string;
}

export interface TestimonialItem {
    id: number;
    landlordName: string;
    quote: string;
}

export interface FaqDataItem {
    id: number;
    question: string;
    answer: string;
}

export interface BookingPayload {
    fullName: string;
    mobileNumber: string;
    email: string;
    propertyId: number;
    guestCount: number;
}

export interface PropertySubmissionPayload {
    ownerName: string;
    mobileNumber: string;
    email: string;
    city: string;
    propertyType: string;
    furnishedStatus: string;
}

export interface ContactPayload {
    fullName: string;
    email: string;
    mobileNumber: string;
    optOutMarketing: boolean;
}