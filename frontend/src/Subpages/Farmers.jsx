import React from 'react';
import SubpageLayout from './SubpageLayout.jsx';

export default function Farmers() {
  const defaultData = [
    { id: 1, title: 'PM-KISAN Samman Nidhi', details: 'Financial support of ₹6,000 per year for eligible farmer families.', eligibility: 'Small and marginal farmers' },
    { id: 2, title: 'Pradhan Mantri Fasal Bima Yojana', details: 'Crop insurance cover against natural risks and crop loss.', eligibility: 'All farmers growing notified crops' }
  ];
  return <SubpageLayout title="Farmers & Agriculture" description="Direct income support, crop insurance, and equipment subsidies for farmers." categoryKey="farmers" defaultData={defaultData} />;
}