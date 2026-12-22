
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { useAccountData } from '@/hooks/useAccountData';
import { useApiClient } from '@/hooks/useApiClient';
import { createLocationService, Location } from '@/services/locationService';

export const useLocationCache = () => {
  const { user } = useAuth();
  const { data: accountData } = useAccountData();
  const apiClient = useApiClient();
  const queryClient = useQueryClient();
  
  const producerId = accountData?.producer?.producerId;
  const locationService = createLocationService(apiClient);

  const {
    data: locations,
    isLoading,
    error
  } = useQuery({
    queryKey: ['locations-cache', producerId],
    queryFn: () => {
      if (!producerId) {
        throw new Error('Producer ID is required');
      }
      console.log('🏢 Fetching authenticated locations for producer:', producerId);
      return locationService.fetchLocations(producerId);
    },
    enabled: !!producerId && !!user,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 30 * 60 * 1000, // 30 minutes
  });

  const invalidateLocationCache = () => {
    queryClient.invalidateQueries({ queryKey: ['locations-cache', producerId] });
  };

  const updateLocationCache = (updatedLocation: Partial<Location>) => {
    queryClient.setQueryData(['locations-cache', producerId], (oldData: Location[] | undefined) => {
      if (!oldData) return [updatedLocation as Location];
      
      const existingIndex = oldData.findIndex(loc => loc.locationId === updatedLocation.locationId);
      if (existingIndex >= 0) {
        // Merge, because the edit form does not include everything (e.g. opening hours)
        const newData = [...oldData];
        newData[existingIndex] = { ...oldData[existingIndex], ...updatedLocation };
        return newData;
      } else {
        // Add new location
        return [...oldData, updatedLocation as Location];
      }
    });
  };

  return {
    locations: locations || [],
    isLoading,
    error,
    invalidateLocationCache,
    updateLocationCache,
    producerId
  };
};
