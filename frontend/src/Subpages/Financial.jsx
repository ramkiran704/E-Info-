import React from 'react';
import SubpageLayout from './SubpageLayout.jsx';

export default function Financial() {
  const defaultData = [
    { id: 1, title: 'Pradhan Mantri Jan Dhan Yojana', details: 'Zero balance savings account with built-in accident insurance cover.', eligibility: 'All Indian citizens without a bank account' },
    { id: 2, title: 'Atal Pension Yojana', details: 'Guaranteed monthly pension scheme for unorganized sector workers.', eligibility: 'Indian citizens aged between 18 and 40 years' }
  ];
  return <SubpageLayout title="Financial Inclusion & Pensions" description="Banking, micro-pensions, and insurance policies for all citizens." categoryKey="financial" defaultData={defaultData} />;
}