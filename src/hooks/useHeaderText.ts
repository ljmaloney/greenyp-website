
import { useLocation } from 'react-router-dom';

export const useHeaderText = (companyName?: string) => {
  const location = useLocation();
  const pathname = location.pathname;
  
  if (pathname.startsWith('/dashboard')) {
    return companyName ? `GreenPages - ${companyName} Dashboard` : 'GreenPages - Dashboard';
  }
  
  if (pathname.startsWith('/admin')) {
    return 'GreenPages - Admin Dashboard';
  }
  
  return 'GreenPages';
};
