import { Button } from "../../../shared";
import styles from "./Discount.module.less";

export const Discount = () => {
  return (
    <div className={`d-flex ${styles.about}`}>
      <div
        className={`d-flex align-items-center justify-content-center ${styles.about__image}`}
      >
        <div className={styles.image__text}>
          <h4 className="font-heading fs-30 text-white font-bold text-center">
            <p>процент</p>
            <div className={styles.title}>
              <span>зависит</span>
            </div>
            <p>от опыта</p>
          </h4>
        </div>
        <img
          src="/images/discount.png"
          alt="About"
          className={styles.about__imageElement}
        />
      </div>
      <div
        className={`d-flex flex-column justify-content-center ${styles.about__content}`}
      >
        <div className={styles.about__content_info}>
          <h3
            className={`font-heading fs-40 text-white ${styles.about__heading}`}
          >
            Скидки своим!
          </h3>
          <p className={styles.about__paragraph}>
            Для всех сотрудников магазина действуют персональные
            скидки.Пользуйтесь с удовольствием!
          </p>
          <div className={styles.about__buttons}>
            <Button text="Устроиться в команду"></Button>
            <Button variant="outline" text="Перейти в магазин" />
          </div>
        </div>
      </div>
    </div>
  );
};
