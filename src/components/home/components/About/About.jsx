import { Button } from "../../../shared";
import styles from "./About.module.less";

export const About = () => {
  return (
    <div className={`d-flex ${styles.about}`}>
      <div
        className={`d-flex flex-column justify-content-center ${styles.about__content}`}
      >
        <div className={styles.about__content_info}>
          <div className={styles.about__content_default}>
            <h3
              className={`font-heading fs-40 text-white ${styles.about__heading}`}
            >
              О НАС
            </h3>
            <p className={styles.about__paragraph}>
              RM команда которая старается минизировать вред вашему здоровью
              предоставляя максимально чистый и натуральный продукт.
            </p>
            <p className={styles.about__paragraph}>
              Нам важно качество от выбора семян и сортов до реализации, поэтому
              мы в поисках надежного персонала с мозгами.
            </p>
            <p className={styles.about__paragraph}>
              Мы всегда рады видеть новых сотрудников, но принимаем не всех
            </p>
          </div>
          <div className={styles.about__content_sm}>
            <h3
              className={`font-heading fs-40 text-white ${styles.about__heading}`}
            >
              кто такой rasta market?
            </h3>
            <p className={styles.about__paragraph}>
              Мы магазин из Бишкека, который предлагает высокооплачиваемую
              работу без сложных задач, для тех кто хочет стабильно зарабатывать
              без лишнего стресса
            </p>
          </div>
          <div className={styles.about__buttons}>
            <Button text="Устроиться в команду" />
            <Button variant="outline" text="Задать вопрос" />
          </div>
        </div>
      </div>
      <div
        className={`d-flex align-items-center justify-content-center ${styles.about__image}`}
      >
        <img
          src="/images/about-image.png"
          alt="About"
          className={styles.about__imageElement}
        />
      </div>
    </div>
  );
};
