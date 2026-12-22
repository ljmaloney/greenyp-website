import { useNavigate, useLocation, type Location } from 'react-router-dom';
import { useMemo } from 'react';

interface BackTarget {
  backUrl: string;
  backLabel: string;
}

const HOME: BackTarget = { backUrl: '/', backLabel: 'Back to Home' };

const toCategory = (path: string): BackTarget => ({ backUrl: path, backLabel: 'Back to Category' });

const toSearch = (): BackTarget => {
  // Restore search parameters from sessionStorage if available
  const lastSearchParams = sessionStorage.getItem('lastSearchParams');
  return {
    backUrl: lastSearchParams ? `/search?${lastSearchParams}` : '/search',
    backLabel: 'Back to Search Results'
  };
};

const getBackTarget = (location: Location): BackTarget => {
  // Check navigation state first (most reliable)
  const from = (location.state as { from?: string } | null)?.from;
  if (from) {
    if (from.includes('/search')) return toSearch();
    if (from.match(/^\/categories\/[^/]+$/)) return toCategory(from);
  }

  // Fallback to referrer check
  const referrer = document.referrer;
  if (referrer && referrer.startsWith(window.location.origin)) {
    const { pathname, search } = new URL(referrer);
    if ((pathname + search).includes('/search')) return toSearch();
    const categoryMatch = pathname.match(/^(\/categories\/[^/?]+)/);
    if (categoryMatch) return toCategory(categoryMatch[1]);
  }

  // Final fallback: check sessionStorage for last visited pages
  if (sessionStorage.getItem('lastSearchParams')) return toSearch();
  const lastVisitedCategory = sessionStorage.getItem('lastVisitedCategory');
  return lastVisitedCategory ? toCategory(`/categories/${lastVisitedCategory}`) : HOME;
};

export const useBackNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { backUrl, backLabel } = useMemo(() => getBackTarget(location), [location]);

  const handleBack = () => {
    navigate(backUrl);
  };

  return {
    handleBack,
    backLabel,
    backUrl
  };
};
