import { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useModal } from '../../hooks/useModal';
import { useAuthStore } from '../../features/auth/store/authStore';

import Modal from '../Modal/Modal';

import LoginForm from '../../features/auth/components/LoginForm/LoginForm';
import RegisterForm from '../../features/auth/components/RegisterForm/RegisterForm';

import styles from './Header.module.css';

function Header() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const { user, isAuthenticated, isAuthLoading } = useAuth();

  const logout = useAuthStore((state) => state.logout);

  const loginModal = useModal();
  const registerModal = useModal();

  const closeLoginModal = loginModal.closeModal;
  const closeRegisterModal = registerModal.closeModal;

  useEffect(() => {
    if (isAuthenticated) {
      closeLoginModal();
      closeRegisterModal();
    }
  }, [isAuthenticated, closeLoginModal, closeRegisterModal]);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;

  return (
    <>
      <header
        className={`${styles.header} ${isHomePage ? styles.homeHeader : ''}`}
      >
        <div className={styles.container}>
          <NavLink to="/" className={styles.logo}>
            Nanny.Services
          </NavLink>

          <nav className={styles.navigation}>
            <NavLink to="/" className={getNavLinkClass}>
              Home
            </NavLink>

            <NavLink to="/nannies" className={getNavLinkClass}>
              Nannies
            </NavLink>

            {!isAuthLoading && isAuthenticated && (
              <NavLink to="/favorites" className={getNavLinkClass}>
                Favorites
              </NavLink>
            )}
          </nav>

          {!isAuthLoading && (
            <div className={styles.actions}>
              {isAuthenticated ? (
                <>
                  <div className={styles.userInfo}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>

                    <span>{user?.name || user?.email || 'User'}</span>
                  </div>

                  <button
                    type="button"
                    className={styles.logoutButton}
                    onClick={handleLogout}
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className={styles.loginButton}
                    onClick={loginModal.openModal}
                  >
                    Log in
                  </button>

                  <button
                    type="button"
                    className={styles.registerButton}
                    onClick={registerModal.openModal}
                  >
                    Registration
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </header>

      <Modal
        isOpen={loginModal.isOpen}
        onClose={loginModal.closeModal}
        size="login"
      >
        <LoginForm />
      </Modal>

      <Modal
        isOpen={registerModal.isOpen}
        onClose={registerModal.closeModal}
        size="register"
      >
        <RegisterForm />
      </Modal>
    </>
  );
}

export default Header;
