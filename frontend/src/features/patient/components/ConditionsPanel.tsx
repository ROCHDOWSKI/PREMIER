import React, { useState } from 'react';
import { useConditions } from '../../../hooks/useConditions';
import { ConditionList } from './ConditionList';
import { AddConditionModal } from './AddConditionModal';

interface ConditionsPanelProps {
  patientId: string;
}

export const ConditionsPanel: React.FC<ConditionsPanelProps> = ({ patientId }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: conditions, isLoading } = useConditions(patientId);

  if (isLoading) {
    return <div className="p-4 text-slate-400 text-xs animate-pulse">Chargement des antécédents...</div>;
  }

  return (
    <>
      <ConditionList 
        conditions={conditions || []} 
        onAdd={() => setIsModalOpen(true)} 
      />
      
      <AddConditionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        patientId={patientId} 
      />
    </>
  );
};
