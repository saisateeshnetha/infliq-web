import { ROUTES } from './models/NavigationModel';
import { useThemeController } from './controllers/useThemeController';
import { useNavigationController } from './controllers/useNavigationController';
import { useAuthController } from './controllers/useAuthController';
import { useFeedController } from './controllers/useFeedController';
import { useExploreController } from './controllers/useExploreController';
import { useVideosController } from './controllers/useVideosController';
import { useCommunityController } from './controllers/useCommunityController';
import { useCreationController } from './controllers/useCreationController';
import { useMessagingController } from './controllers/useMessagingController';
import { useProfileSettingsController } from './controllers/useProfileSettingsController';

import { AppShellView } from './views/components/AppShellView';
import { RightRailView } from './views/components/RightRailView';

import { SplashView } from './views/auth/SplashView';
import { LoginView } from './views/auth/LoginView';
import { RegisterView } from './views/auth/RegisterView';
import { ForgotPasswordView } from './views/auth/ForgotPasswordView';

import { FeedView } from './views/feed/FeedView';
import { PostDetailModal } from './views/feed/PostDetailModal';
import { StoryViewerModal } from './views/feed/StoryViewerModal';
import { BuzzView } from './views/feed/BuzzView';

import { ExploreView } from './views/explore/ExploreView';
import { EventDetailModal } from './views/explore/EventDetailModal';
import { SharePostModal } from './views/explore/SharePostModal';

import { VideosHubView } from './views/videos/VideosHubView';
import { CommunityHomeView } from './views/community/CommunityHomeView';
import { CommunityDirectoryView } from './views/community/CommunityDirectoryView';

import { NewPostTypeModal } from './views/creation/NewPostTypeModal';
import { CreatePostStudioView } from './views/creation/CreatePostStudioView';
import { GoLiveView } from './views/creation/GoLiveView';

import { MessagesInboxView } from './views/messaging/MessagesInboxView';
import { NotificationsAllView } from './views/messaging/NotificationsAllView';

import { ProfileView } from './views/profile/ProfileView';
import { SettingsLayoutView } from './views/profile/SettingsLayoutView';

export default function App() {
  const { isDark, toggleTheme } = useThemeController();
  const nav = useNavigationController();
  const auth = useAuthController({
    onLoginSuccess: () => nav.navigate(ROUTES.FEED),
  });
  const feed = useFeedController();
  const explore = useExploreController();
  const videos = useVideosController();
  const community = useCommunityController();
  const creation = useCreationController();
  const messaging = useMessagingController();
  const profile = useProfileSettingsController();

  const openSettings = (section = 'personal-info') => {
    profile.setSettingsSection(section);
    profile.setMobileSettingsDetailOpen(section !== 'menu');
    nav.navigate(ROUTES.SETTINGS);
  };

  const handleSelectPostType = (typeId) => {
    nav.setShowNewPostTypeModal(false);
    if (typeId === 'live') {
      nav.navigate(ROUTES.GO_LIVE);
      return;
    }
    creation.setPostKind(typeId);
    creation.setStep(typeId === 'post' ? 'dropzone' : 'editor');
    nav.navigate(ROUTES.CREATE_STUDIO);
  };

  // Full-screen standalone routes (Auth, Go Live, Settings)
  if (nav.route === ROUTES.SPLASH) {
    return <SplashView onContinue={() => nav.navigate(ROUTES.LOGIN)} />;
  }

  if (nav.route === ROUTES.LOGIN) {
    return (
      <LoginView
        auth={auth}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onForgotPassword={() => nav.navigate(ROUTES.FORGOT_PASSWORD)}
        onSignUp={() => nav.navigate(ROUTES.REGISTER)}
        onFooterNavigate={(link) => {
          if (link.section) {
            openSettings(link.section);
          } else {
            nav.navigate(link.route);
          }
        }}
      />
    );
  }

  if (nav.route === ROUTES.REGISTER) {
    return (
      <RegisterView
        auth={auth}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onBackToLogin={() => nav.navigate(ROUTES.LOGIN)}
      />
    );
  }

  if (nav.route === ROUTES.FORGOT_PASSWORD) {
    return (
      <ForgotPasswordView
        auth={auth}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onBackToLogin={() => nav.navigate(ROUTES.LOGIN)}
      />
    );
  }

  if (nav.route === ROUTES.GO_LIVE) {
    return (
      <GoLiveView
        creation={creation}
        onClose={() => nav.navigate(ROUTES.FEED)}
      />
    );
  }

  if (nav.route === ROUTES.SETTINGS) {
    return (
      <SettingsLayoutView
        ctrl={profile}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onBackToApp={() => nav.navigate(ROUTES.PROFILE)}
      />
    );
  }

  // Decide when Right Rail is visible (Feed, Explore, Community Home, Buzz, Shorts)
  const showRightRail =
    nav.route === ROUTES.FEED ||
    nav.route === ROUTES.EXPLORE ||
    nav.route === ROUTES.BUZZ ||
    (nav.route === ROUTES.COMMUNITY && community.viewMode === 'home') ||
    (nav.route === ROUTES.VIDEOS && videos.mode === 'shorts');

  const rightRailNode = showRightRail ? (
    <RightRailView
      requests={feed.requests}
      popularProfiles={feed.popularProfiles}
      onAcceptRequest={feed.acceptRequest}
      onDeclineRequest={feed.declineRequest}
      onToggleFollow={feed.toggleFollowProfile}
      onViewAllRequests={() => nav.navigate(ROUTES.NOTIFICATIONS)}
    />
  ) : null;

  return (
    <>
      <AppShellView
        route={nav.route}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onNavigate={nav.navigate}
        searchQuery={nav.searchQuery}
        onSearchChange={nav.setSearchQuery}
        onOpenCreate={() => nav.setShowNewPostTypeModal(true)}
        chats={messaging.chats}
        onOpenChatThread={(chatId) => {
          messaging.setActiveChatId(chatId);
          messaging.setMobileThreadOpen(true);
        }}
        showMessagesRail={
          nav.route !== ROUTES.MESSAGES &&
          nav.route !== ROUTES.CREATE_STUDIO &&
          !(nav.route === ROUTES.COMMUNITY && community.viewMode === 'directory')
        }
        rightRail={rightRailNode}
        showNotifPopover={nav.showNotifPopover}
        onToggleNotifPopover={nav.toggleNotifPopover}
        showUserMenu={nav.showUserMenu}
        onToggleUserMenu={nav.toggleUserMenu}
        onCloseMenus={nav.closeMenus}
        notifications={messaging.notifications}
        onAcceptNotification={messaging.acceptNotification}
        onOpenSettings={openSettings}
        onSignOut={() => nav.navigate(ROUTES.LOGIN)}
      >
        {nav.route === ROUTES.FEED && (
          <FeedView
            stories={feed.stories}
            posts={feed.posts}
            mobileFeedMode={feed.mobileFeedMode}
            onChangeMobileFeedMode={feed.setMobileFeedMode}
            onOpenStory={(idx) => feed.setActiveStoryIndex(idx)}
            onOpenPostModal={(post) => feed.setActivePostModal(post)}
            onToggleLike={feed.toggleLikePost}
            onOpenCreateStory={() => handleSelectPostType('story')}
          />
        )}

        {nav.route === ROUTES.EXPLORE && (
          <ExploreView
            activeTab={explore.activeTab}
            onSelectTab={explore.setActiveTab}
            hashtagFilter={explore.hashtagFilter}
            onSelectHashtagFilter={explore.setHashtagFilter}
            globalPulsePins={explore.globalPulsePins}
            verifiedPins={explore.verifiedPins}
            filteredHashtags={explore.filteredHashtags}
            onSelectEvent={(ev) => explore.setSelectedEvent(ev)}
            onSelectVerifiedPin={(pin) => explore.setSelectedVerifiedPin(pin)}
          />
        )}

        {nav.route === ROUTES.VIDEOS && <VideosHubView videos={videos} />}

        {nav.route === ROUTES.COMMUNITY &&
          (community.viewMode === 'directory' ? (
            <CommunityDirectoryView community={community} />
          ) : (
            <CommunityHomeView community={community} />
          ))}

        {nav.route === ROUTES.BUZZ && <BuzzView buzzItems={feed.buzzItems} />}

        {nav.route === ROUTES.CREATE_STUDIO && (
          <CreatePostStudioView
            creation={creation}
            onClose={() => nav.navigate(ROUTES.FEED)}
          />
        )}

        {nav.route === ROUTES.MESSAGES && (
          <MessagesInboxView
            messaging={messaging}
            onBack={() => nav.navigate(ROUTES.FEED)}
          />
        )}

        {nav.route === ROUTES.NOTIFICATIONS && (
          <NotificationsAllView
            notifications={messaging.notifications}
            onAccept={messaging.acceptNotification}
            onBack={() => nav.navigate(ROUTES.FEED)}
          />
        )}

        {nav.route === ROUTES.PROFILE && (
          <ProfileView
            profileCtrl={profile}
            onEditProfile={() => openSettings('personal-info')}
            onOpenSettingsMenu={() => {
              profile.setMobileSettingsDetailOpen(false);
              nav.navigate(ROUTES.SETTINGS);
            }}
            onOpenNotifications={() => nav.navigate(ROUTES.NOTIFICATIONS)}
          />
        )}
      </AppShellView>

      {/* Modals */}
      <NewPostTypeModal
        open={nav.showNewPostTypeModal}
        postTypes={creation.postTypes}
        onSelectType={handleSelectPostType}
        onClose={() => nav.setShowNewPostTypeModal(false)}
      />

      <PostDetailModal
        post={feed.activePostModal}
        commentInput={feed.commentInput}
        onChangeComment={feed.setCommentInput}
        onAddComment={feed.addComment}
        onToggleLike={feed.toggleLikePost}
        onClose={() => feed.setActivePostModal(null)}
      />

      <StoryViewerModal
        stories={feed.stories}
        activeIndex={feed.activeStoryIndex}
        onSelectIndex={feed.setActiveStoryIndex}
        onClose={() => feed.setActiveStoryIndex(null)}
        onOpenCreateStory={() => {
          feed.setActiveStoryIndex(null);
          handleSelectPostType('story');
        }}
      />

      <EventDetailModal
        event={explore.selectedEvent}
        bookedEventId={explore.bookedEventId}
        onBookEvent={(id) => explore.setBookedEventId(id)}
        onClose={() => explore.setSelectedEvent(null)}
      />

      <SharePostModal
        pin={explore.selectedVerifiedPin}
        friends={explore.shareFriends}
        selectedFriends={explore.selectedFriends}
        onToggleFriend={explore.toggleShareFriend}
        shareNote={explore.shareNote}
        onChangeNote={explore.setShareNote}
        shareSent={explore.shareSent}
        onSend={explore.sendShare}
        onClose={() => explore.setSelectedVerifiedPin(null)}
      />
    </>
  );
}
