import {
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  ExternalLink,
  Video,
} from 'lucide-react';

import { useNavigate } from 'react-router-dom';

import { mockNotifications } from '../../api/mockData';
import { timeAgo } from '../../utils/formatters';

import styles from './Layout.module.css';

const MOCK_MEET_LINKS = {
  'notif-003':
    'https://meet.google.com/example-meet',
};

function prepareNotifications() {
  return mockNotifications.map((notification) => ({
    ...notification,
    meetUrl:
      notification.meetUrl ||
      MOCK_MEET_LINKS[notification.id] ||
      null,
  }));
}

export default function NotificationDropdown({
  onClose,
}) {
  const ref = useRef(null);
  const navigate = useNavigate();

  const [notifications, setNotifications] =
    useState(prepareNotifications);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        ref.current &&
        !ref.current.contains(event.target)
      ) {
        onClose?.();
      }
    };

    document.addEventListener(
      'mousedown',
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        'mousedown',
        handleClickOutside
      );
  }, [onClose]);

  const markNotificationRead = (notificationId) => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) =>
        notification.id === notificationId
          ? {
            ...notification,
            read: true,
          }
          : notification
      )
    );
  };

  const markAllRead = () => {
    setNotifications((currentNotifications) =>
      currentNotifications.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const handleNotificationClick = (
    notification
  ) => {
    markNotificationRead(notification.id);

    if (notification.link) {
      navigate(notification.link);
    }

    onClose?.();
  };

  const handleMeetClick = (
    event,
    notification
  ) => {
    event.stopPropagation();

    markNotificationRead(notification.id);

    window.open(
      notification.meetUrl,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  return (
    <div
      className={styles.notifDropdown}
      ref={ref}
    >
      <div className={styles.notifHeader}>
        <span>
          Notifications
          {unreadCount > 0
            ? ` (${unreadCount})`
            : ''}
        </span>

        <button
          type="button"
          onClick={markAllRead}
          disabled={unreadCount === 0}
          style={{
            padding: 0,
            border: 0,
            background: 'transparent',
            color:
              unreadCount > 0
                ? 'var(--color-accent)'
                : 'var(--color-text-secondary)',
            cursor:
              unreadCount > 0
                ? 'pointer'
                : 'default',
            fontSize: 'var(--text-xs)',
            fontWeight: 'var(--font-bold)',
          }}
        >
          Mark all read
        </button>
      </div>

      {notifications.length === 0 ? (
        <div
          style={{
            padding: 'var(--space-lg)',
            textAlign: 'center',
            color:
              'var(--color-text-secondary)',
            fontSize: 'var(--text-sm)',
          }}
        >
          No notifications available.
        </div>
      ) : (
        notifications.map((notification) => (
          <div
            key={notification.id}
            className={`${styles.notifItem} ${!notification.read
                ? styles.notifUnread
                : ''
              }`}
            role="button"
            tabIndex={0}
            onClick={() =>
              handleNotificationClick(notification)
            }
            onKeyDown={(event) => {
              if (
                event.key === 'Enter' ||
                event.key === ' '
              ) {
                handleNotificationClick(
                  notification
                );
              }
            }}
          >
            <div className={styles.notifContent}>
              <div className={styles.notifTitle}>
                {notification.title}
              </div>

              <div className={styles.notifMessage}>
                {notification.message}
              </div>

              {notification.meetUrl && (
                <button
                  type="button"
                  onClick={(event) =>
                    handleMeetClick(
                      event,
                      notification
                    )
                  }
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    marginTop:
                      'var(--space-xs)',
                    padding:
                      '5px var(--space-sm)',
                    border:
                      '2px solid var(--border-color)',
                    backgroundColor:
                      'var(--color-surface)',
                    color:
                      'var(--color-accent)',
                    cursor: 'pointer',
                    fontSize:
                      'var(--text-xs)',
                    fontWeight:
                      'var(--font-bold)',
                  }}
                >
                  <Video size={14} />
                  Join Google Meet
                  <ExternalLink size={12} />
                </button>
              )}
            </div>

            <span className={styles.notifTime}>
              {timeAgo(
                notification.createdAt
              )}
            </span>
          </div>
        ))
      )}
    </div>
  );
}