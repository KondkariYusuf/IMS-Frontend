import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockNotifications } from '../../api/mockData';
import { timeAgo } from '../../utils/formatters';
import styles from './Layout.module.css';

export default function NotificationDropdown({ onClose }) {
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  return (
    <div className={styles.notifDropdown} ref={ref}>
      <div className={styles.notifHeader}>
        <span>Notifications</span>
        <span style={{ color: 'var(--color-accent)', cursor: 'pointer', fontSize: 'var(--text-xs)' }}>
          Mark all read
        </span>
      </div>
      {mockNotifications.map((notif) => (
        <div
          key={notif.id}
          className={`${styles.notifItem} ${!notif.read ? styles.notifUnread : ''}`}
          onClick={() => {
            if (notif.link) navigate(notif.link);
            onClose();
          }}
        >
          <div className={styles.notifContent}>
            <div className={styles.notifTitle}>{notif.title}</div>
            <div className={styles.notifMessage}>{notif.message}</div>
          </div>
          <span className={styles.notifTime}>{timeAgo(notif.createdAt)}</span>
        </div>
      ))}
    </div>
  );
}
