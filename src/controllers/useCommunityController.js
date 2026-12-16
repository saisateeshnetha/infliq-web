import { useState, useMemo, useCallback } from 'react';
import { FEATURED_COMMUNITIES, ALL_COMMUNITIES } from '../models/CommunityModel';

export function useCommunityController() {
  const [viewMode, setViewModeState] = useState('home'); // 'home' | 'directory'
  const setViewMode = useCallback((mode) => {
    setViewModeState(mode);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);
  const [featured, setFeatured] = useState(FEATURED_COMMUNITIES);
  const [directory, setDirectory] = useState(ALL_COMMUNITIES);
  const [countryFilter, setCountryFilter] = useState('All Regions');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDirectory = useMemo(() => {
    return directory.filter((c) => {
      const matchesCountry =
        countryFilter === 'All Regions' || c.country === countryFilter;
      const matchesSearch =
        !searchTerm.trim() ||
        c.name.toLowerCase().includes(searchTerm.trim().toLowerCase());
      return matchesCountry && matchesSearch;
    });
  }, [directory, countryFilter, searchTerm]);

  const toggleJoinFeatured = useCallback((id) => {
    setFeatured((prev) =>
      prev.map((c) => (c.id === id ? { ...c, joined: !c.joined } : c))
    );
  }, []);

  const toggleJoinDirectory = useCallback((id) => {
    setDirectory((prev) =>
      prev.map((c) => (c.id === id ? { ...c, joined: !c.joined } : c))
    );
  }, []);

  const toggleBookmarkDirectory = useCallback((id) => {
    setDirectory((prev) =>
      prev.map((c) => (c.id === id ? { ...c, bookmarked: !c.bookmarked } : c))
    );
  }, []);

  return {
    viewMode,
    setViewMode,
    featured,
    filteredDirectory,
    countryFilter,
    setCountryFilter,
    searchTerm,
    setSearchTerm,
    toggleJoinFeatured,
    toggleJoinDirectory,
    toggleBookmarkDirectory,
  };
}
