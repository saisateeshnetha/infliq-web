import { useState, useCallback, useEffect } from 'react';
import { ROUTES } from '../models/NavigationModel';

const ROUTE_TITLES = {
  [ROUTES.SPLASH]: 'INFLIQ',
  [ROUTES.LOGIN]: 'INFLIQ — Sign In',
  [ROUTES.REGISTER]: 'INFLIQ — Register',
  [ROUTES.FORGOT_PASSWORD]: 'INFLIQ — Reset Password',
  [ROUTES.EXPLORE]: 'INFLIQ — Explore',
  [ROUTES.FEED]: 'INFLIQ — Feed',
  [ROUTES.VIDEOS]: 'INFLIQ — Videos',
  [ROUTES.COMMUNITY]: 'INFLIQ — Community',
  [ROUTES.BUZZ]: 'INFLIQ — Buzz',
  [ROUTES.MESSAGES]: 'INFLIQ — Messages',
  [ROUTES.NOTIFICATIONS]: 'INFLIQ — Notifications',
  [ROUTES.PROFILE]: 'INFLIQ — Profile',
  [ROUTES.SETTINGS]: 'INFLIQ — Settings',
  [ROUTES.GO_LIVE]: 'INFLIQ — Live',
  [ROUTES.CREATE_STUDIO]: 'INFLIQ — Create',
};

export function useNavigationController() {
  // Start on Login screen (with instant entry into Feed or Auth sub-screens)
  const [route, setRoute] = useState(ROUTES.LOGIN);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifPopover, setShowNotifPopover] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNewPostTypeModal, setShowNewPostTypeModal] = useState(false);

  useEffect(() => {
    document.title = ROUTE_TITLES[route] || 'INFLIQ';
  }, [route]);

  const navigate = useCallback((nextRoute) => {
    setRoute(nextRoute);
    setShowNotifPopover(false);
    setShowUserMenu(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const toggleNotifPopover = useCallback(() => {
    setShowNotifPopover((prev) => !prev);
    setShowUserMenu(false);
  }, []);

  const toggleUserMenu = useCallback(() => {
    setShowUserMenu((prev) => !prev);
    setShowNotifPopover(false);
  }, []);

  const closeMenus = useCallback(() => {
    setShowNotifPopover(false);
    setShowUserMenu(false);
  }, []);

  return {
    route,
    searchQuery,
    setSearchQuery,
    showNotifPopover,
    setShowNotifPopover,
    showUserMenu,
    setShowUserMenu,
    showNewPostTypeModal,
    setShowNewPostTypeModal,
    navigate,
    toggleNotifPopover,
    toggleUserMenu,
    closeMenus,
  };
}
