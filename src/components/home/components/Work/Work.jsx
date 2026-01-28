import styles from "./Work.module.less";

export const Work = () => {
  return (
    <div className={styles.work}>
      <div className="flex-row">
        {/* <p className='fs-5 white40 text-center'>Выбери 1 из двух вариантов трудоустройства</p>
                <h3 className='font-heading text-white font-bold text-center fs-1'>устроится можно</h3> */}
        <p className={styles.subtitle}>
          Выбери 1 из двух вариантов трудоустройства
        </p>
        <h3 className={styles.title}>устроится можно</h3>
      </div>
      <div className={styles.cards}>
        <div className={styles.work__card}>
          <div className={styles.work__card_img}>
            <img src="/images/work-1.png" />
          </div>
          <div className={styles.work__card_text}>
            <p className={styles.work__card_text_title}>по Залогу от 170$</p>
            <p className={styles.work__card_text_subtitle}>
              Каждые 17$ - себесестоимость
            </p>
          </div>
        </div>
        <div className={styles.work__card}>
          <div className={styles.work__card_img}>
            <img src="/images/work-2.png" />
          </div>
          <div className={styles.work__card_text}>
            <p className={styles.work__card_text_title}>по документам</p>
            <p className={styles.work__card_text_subtitle}>
              Нет залога? Отправь фото своих документов и прописку
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
