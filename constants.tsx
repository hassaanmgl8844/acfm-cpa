
import React from 'react';
import { NavItem, ServiceItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact', isComingSoon: true },
  { label: 'Resources', path: '/resources', isComingSoon: true },
  { label: 'Client Portal', path: '/portal', isComingSoon: true },
  { label: 'Blog', path: '/blog', isComingSoon: true },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'tax',
    title: 'Tax Planning & Compliance',
    description: 'Strategic tax solutions for businesses and high-net-worth individuals, navigating complex domestic and international regulations.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'audit',
    title: 'Audit & Attestation',
    description: 'Providing independent verification and assurance of financial statements to build trust with stakeholders and investors.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2C6.477 2 2 6.477 2 12s4.477 10 10 10c2.259 0 4.309-.751 5.942-2.016M18 10.5V18a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h8" />
      </svg>
    ),
  },
  {
    id: 'advisory',
    title: 'Business Advisory',
    description: 'CFO-level insights and strategic consulting to help your business scale, manage risk, and optimize operations.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    id: 'international',
    title: 'International Tax',
    description: 'Expertise in cross-border tax issues, helping global entities minimize liabilities and ensure multi-jurisdictional compliance.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];
