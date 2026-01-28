import { useState } from "react";
import { Button } from "../../shared";
import styles from "./Header.module.less";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.style.overflow = "hidden";
      return;
    }
    document.body.style.overflow = "unset";
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = "unset";
  };

  return (
    <div className={styles.header}>
      <nav>
        <ul className={styles.navList}>
          <li className={styles.logo}>
            <a href="#">
              <img src="/images/logo.png" alt="logo" />
            </a>
          </li>
          <li className={styles.navItemDesktop}>
            <a href="#" className="text-white">
              Вакансии
            </a>
          </li>
          <li className={styles.navItemDesktop}>
            <a href="#" className="text-white">
              Купить товар
            </a>
          </li>
        </ul>
      </nav>
      <div className={styles.desktopActions}>
        <Button small text="Войти" />
      </div>

      <div
        className={`${styles.burgerMenuButton} ${isMenuOpen ? styles.open : ""}`}
        onClick={toggleMenu}
      >
        <div className={styles.burgerLine}></div>
        <div className={styles.burgerLine}></div>
      </div>

      {isMenuOpen && (
        <div className={styles.overlay} onClick={closeMenu}>
          <div
            className={styles.menuContent}
            onClick={(e) => e.stopPropagation()}
          >
            <a href="#" className="text-white" onClick={closeMenu}>
              Вакансии
            </a>
            <a href="#" className="text-white" onClick={closeMenu}>
              Купить товар
            </a>
            <Button small text="Войти" onClick={closeMenu} />
          </div>
        </div>
      )}
    </div>
  );
};
