import Link from 'next/link';
import styles from '../page.module.css';

export default function DashboardLayout({ children }) {
  return (
    <div className={styles.container}>
      <nav style={{ 
        padding: '1rem', 
        backgroundColor: '#f0f0f0',
        borderRadius: '8px',
        marginBottom: '2rem'
      }}>
        <ul style={{ 
          display: 'flex', 
          gap: '1rem', 
          listStyle: 'none',
          margin: 0,
          padding: 0
        }}>
          <li><Link href="/dashboard">Dashboard Home</Link></li>
          <li><Link href="/dashboard/profile">Profile</Link></li>
          <li><Link href="/dashboard/settings">Settings</Link></li>
        </ul>
      </nav>
      <main>
        {children}
      </main>
    </div>
  );
}






