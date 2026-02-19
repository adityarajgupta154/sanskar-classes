import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Course {
  grade: string;
  description: string;
  boards: string[];
  features: string[];
}

export interface FacultyMember {
  name: string;
  role: string;
  description: string;
  image: string;
}