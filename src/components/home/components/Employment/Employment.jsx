import styles from "./Employment.module.less";

export const Employment = () => {
  return (
    <div className={styles.empl}>
      <div className={styles.empl__card}>
        <div className={styles.empl__img}>
          {/* <img src='/images/advantages-1.png' /> */}
          <picture>
            <source
              srcSet="/images/advantages-1-media.png"
              media="(max-width: 992px)"
            />
            <img
              className={styles.calc__image}
              src="/images/advantages-1.png"
              alt="Calculator"
            />
          </picture>
        </div>
        <div className={styles.empl__text}>
          <p className={styles.empl__text_title}>
            Работай в любых местах, все в твоих руках
          </p>
          <p className={styles.empl__text_title_media}>
            Оставляй клады — <br /> в любых удобных местах
          </p>
          <p className={styles.empl__text_subtitle}>
            Например, клады прячут в парках, под деревьями и там, где нет камер
          </p>
        </div>
      </div>
      <div className={styles.empl__card}>
        <div className={styles.empl__img}>
          <img src="/images/advantages-2.png" />
        </div>
        <div className={styles.empl__text}>
          <p className={styles.empl__text_title}>
            Обучаем с нуля — всё покажем и расскажем
          </p>
          <p className={styles.empl__text_subtitle}>
            Мы давно в деле, поэтому научим вас зарабатывать много и безопасно
          </p>
        </div>
      </div>
      <div className={styles.empl__card}>
        <div className={styles.empl__card_content}>
          <h4 className="font-heading fs-30 text-white font-bold text-center">
            <div className={styles.title}>
              <span>работай</span>
            </div>
            <b>в свободное время</b>
            <br />
            <p>без плана</p>
          </h4>
        </div>
        <div className={styles.empl__text}>
          <p className={styles.empl__text_title}>Нет графика работы</p>
          <p className={styles.empl__text_subtitle}>
            Поэтому можно совмещать работу и учебу с работой курьером
          </p>
        </div>
      </div>
    </div>
  );
};
