import { useContext } from 'react';
import { DirectionsContext } from '../context/DirectionsContext';

export const useMap = () => {
  const context = useContext(DirectionsContext);
  if (!context) {
    throw new Error('useMap debe usarse dentro de DirectionsProvider');
  }
  return context;
};