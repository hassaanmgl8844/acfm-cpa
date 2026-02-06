import React from 'react';

export type Theme = 'light' | 'dark';

export interface NavItem {
  label: string;
  path: string;
  isComingSoon?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  // Fix: Added React import to resolve React.ReactNode namespace error
  icon: React.ReactNode;
}