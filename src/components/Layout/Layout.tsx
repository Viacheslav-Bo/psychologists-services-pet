import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import Header from '../Header/Header';
import styles from './Layout.module.css';

export default function Layout() {
  return (
    <div className={styles.wrapper}>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
