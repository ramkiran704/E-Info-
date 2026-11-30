import React from 'react';
import SubpageLayout from './SubpageLayout.jsx';

export default function Healthcare() {
  const defaultData = [
    { id: 1, title: 'Ayushman Bharat (PM-JAY)', details: 'Health coverage up to ₹5 Lakhs per family per year for secondary and tertiary hospitalization.', eligibility: 'Low-income households' },
    { id: 2, title: 'Jan Aushadhi Scheme', details: 'Access to quality generic medicines at affordable prices through dedicated stores.', eligibility: 'Open to all citizens' }
  ];
  return <SubpageLayout title="Healthcare & Wellness" description="Medical insurance, generic medicine distribution, and healthcare benefits." categoryKey="healthcare" defaultData={defaultData} />;
}