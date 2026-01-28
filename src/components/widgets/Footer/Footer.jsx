import ArrowBase from "@/assets/icons/arrow-base.svg?react";
import { Button } from "../../shared";
import styles from "./Footer.module.less";

export const Footer = () => {
  return (
    <footer
      className={`d-flex align-items-center justify-content-center ${styles.footer}`}
    >
      <div
        className={`d-flex flex-column align-items-center justify-content-center ${styles.footer__content}`}
      >
        <h3
          className={`font-heading fs-40 text-white text-center ${styles.footer__heading}`}
        >
          СВЯЗАТЬСЯ
        </h3>

        <div className={`d-flex ${styles.footer__buttons}`}>
          <a href="#" className={styles.footer__bot}>
            <Button text="Бот" />
          </a>
          <a href="#" className={styles.footer__reserve}>
            <Button variant="outline" text="Резерв бот" />
          </a>
          <a href="#" className={styles.footer__support}>
            <Button variant="outline" text="Поддержка" />
          </a>
          <a href="#" className={styles.footer__telegram}>
            <Button text="Телеграм" />
          </a>
          <a href="#" className={styles.footer__element}>
            <Button variant="outline" text="Элемент" />
          </a>

          <div className={styles.footer__separator} />

          <a href="#" className={styles.footer__buttonWithIcon}>
            <Button>
              <p>Перейти в магазин</p>
              <ArrowBase
                className={styles.footer__arrow}
                color="#000000"
                width={12}
                height={12}
              />
            </Button>
          </a>
        </div>
      </div>
    </footer>
  );
};
