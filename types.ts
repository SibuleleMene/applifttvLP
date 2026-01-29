import { ReactNode } from 'react';

export interface FeatureProps {
  title: string;
  description: string;
  icon: ReactNode;
  align?: 'left' | 'right';
}

export interface StepProps {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialProps {
  quote: string;
  author: string;
  role: string;
}
