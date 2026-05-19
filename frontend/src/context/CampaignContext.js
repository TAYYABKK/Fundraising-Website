import React, { createContext, useState, useContext, useCallback } from 'react';

const CampaignContext = createContext(null);

export const CampaignProvider = ({ children }) => {
  const [campaigns, setCampaigns] = useState([]);
  const [currentCampaign, setCurrentCampaign] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addCampaign = useCallback((campaign) => {
    setCampaigns(prev => [campaign, ...prev]);
  }, []);

  const updateCampaign = useCallback((id, updatedCampaign) => {
    setCampaigns(prev =>
      prev.map(c => c.id === id ? updatedCampaign : c)
    );
    if (currentCampaign?.id === id) {
      setCurrentCampaign(updatedCampaign);
    }
  }, [currentCampaign?.id]);

  const removeCampaign = useCallback((id) => {
    setCampaigns(prev => prev.filter(c => c.id !== id));
  }, []);

  return (
    <CampaignContext.Provider value={{
      campaigns,
      currentCampaign,
      loading,
      error,
      setCampaigns,
      setCurrentCampaign,
      addCampaign,
      updateCampaign,
      removeCampaign,
      setLoading,
      setError
    }}>
      {children}
    </CampaignContext.Provider>
  );
};

export const useCampaigns = () => {
  const context = useContext(CampaignContext);
  if (!context) {
    throw new Error('useCampaigns must be used within CampaignProvider');
  }
  return context;
};
