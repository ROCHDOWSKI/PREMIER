import React, { useState } from 'react';
import { useAllergies } from '../../../hooks/useAllergies';
import { AllergyList } from './AllergyList';
import { AddAllergyModal } from './AddAllergyModal';

interface AllergiesPanelProps {
  patientId: string;
}

export const AllergiesPanel: React.FC<AllergiesPanelProps> = ({ patientId }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: allergies, isLoading } = useAllergies(patientId);

  if (isLoading) {
    return <div className="p-4 text-slate-400 text-xs animate-pulse">Chargement des allergies...</div>;
  }

  return (
    <>
      <AllergyList 
        allergies={allergies || []} 
        onAdd={() => setIsModalOpen(true)} 
      />
      
      <AddAllergyModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        patientId={patientId} 
      />
    </>
  );
};
