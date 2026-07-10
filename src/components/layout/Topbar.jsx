import { useState } from 'react';
import { Bell, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Avatar from '../common/Avatar';
import RoleBadge from './RoleBadge';
import NotificationDropdown from './NotificationDropdown';
import RoleSwitcher from './RoleSwitcher';
import styles from './Layout.module.css';

export default function Topbar({ title }) {
  const { user, role } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const unreadCount = 2; // Mock unread count

  return (
    <header className={styles.topbar}>
      <div className={styles.topbarLeft}>
        <h1 className={styles.pageTitle}>{title}</h1>
      </div>

      <div className={styles.topbarRight}>
        <RoleSwitcher />

        <div style={{ position: 'relative' }}>
          <button
            className={styles.notifButton}
            onClick={() => setShowNotifications(!showNotifications)}
            aria-label="Notifications"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className={styles.notifBadge}>{unreadCount}</span>
            )}
          </button>
          {showNotifications && (
            <NotificationDropdown onClose={() => setShowNotifications(false)} />
          )}
        </div>

        <div
          className={styles.userMenu}
          onClick={() => setShowLogout(!showLogout)}
        >
          <Avatar
            name={user?.name}
            src={user?.avatar ? (user.avatar.startsWith('http') ? user.avatar : `http://localhost:4000/${user.avatar}`) : null}
            size="sm"
          />
          <span className={styles.userName}>{user?.name}</span>
          <RoleBadge role={role} />
        </div>
      </div>
    </header>
  );
}
