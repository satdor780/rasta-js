import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { Button } from "../../../shared";
import { Select, Range, type SelectOption } from "../../../shared/ui";
import styles from "./Calc.module.less";

import {
  deliveryPrices,
  type ProductType,
  type Profession,
  type WeightType,
} from "../../../../config";

export const Calc = () => {
  const [city, setCity] = useState("");
  const [weight, setWeight] = useState<WeightType>(1);
  const [profession, setProfession] = useState<Profession>("courier");
  const [type, setType] = useState<ProductType>("resin");

  const [clads, setClads] = useState(34);
  const [days, setDays] = useState(18);

  const incomeRef = useRef<HTMLHeadingElement | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const prices = deliveryPrices[profession][type];

  const weights = Object.entries(prices)
    .filter(([, price]) => price)
    .map(([w]) => Number(w)) as WeightType[];

  const weightOptions: SelectOption<WeightType>[] = weights.map((w) => ({
    value: w,
    label: `${w} гр`,
  }));

  const calcResult = () => {
    const price = deliveryPrices[profession][type][weight];

    if (price == null) return 0;
    return clads * price * days;
  };

  const animateIncome = (to: number) => {
    if (!incomeRef.current) return;

    tweenRef.current?.kill();

    const obj = { val: 0 };

    tweenRef.current = gsap.to(obj, {
      val: to,
      duration: 1.1,
      ease: "power3.out",
      onUpdate: () => {
        if (incomeRef.current) {
          incomeRef.current.textContent = `${Math.floor(obj.val).toLocaleString("ru-RU")} ₽`;
        }
      },
    });
  };

  const handleCalculate = () => {
    const result = calcResult();
    animateIncome(result);
  };

  useEffect(() => {
    handleCalculate();
  }, []);

  return (
    <div className={styles.calc}>
      <div className={styles.calc__content}>
        <h2 className="font-heading fs-40 text-white font-bold">
          Калькулятор твоего заработка
        </h2>

        <div
          className="d-flex flex-column custom-gap"
          style={{ gap: "0.75rem" }}
        >
          <div
            className="d-flex flex-column flex-sm-row custom-gap"
            style={{ gap: "0.75rem" }}
          >
            <Select
              placeholder="Тип работы"
              options={[
                { value: "courier", label: "Курьер" },
                { value: "warehouse", label: "Склад" },
              ]}
              value={profession}
              onChange={setProfession}
            />

            <Select
              placeholder="Тип товара"
              options={[
                { value: "resin", label: "Гашиш" },
                { value: "grass", label: "Шишки" },
              ]}
              value={type}
              onChange={setType}
            />
          </div>

          <div
            className="d-flex flex-column flex-sm-row custom-gap"
            style={{ gap: "0.75rem" }}
          >
            <Select
              placeholder="Город"
              options={[
                { value: "msk", label: "Москва" },
                { value: "spb", label: "Санкт-Петербург" },
              ]}
              value={city}
              onChange={setCity}
            />

            <Select<WeightType>
              placeholder="Вес товара"
              options={weightOptions}
              value={weight}
              onChange={setWeight}
            />
          </div>
        </div>

        <Range
          label="Кладов в день"
          value={clads}
          min={1}
          max={60}
          onChange={setClads}
        />

        <Range
          label="Дней в месяц"
          value={days}
          min={1}
          max={31}
          onChange={setDays}
        />

        <Button
          style={{ width: "fit-content" }}
          onClick={handleCalculate}
          text="Рассчитать доход"
        />
      </div>

      <div className={styles.calc__result}>
        <div className={styles.calc__result_content}>
          <span className="fs-5 d-block">Ты заработаешь</span>

          <h3 ref={incomeRef} className={styles.calc__result_value}>
            0 ₽
          </h3>
        </div>

        {/* <img
          className={styles.calc__image}
          src="/images/calc-image.png"
          alt="Calculator"
        /> */}
        <picture>
          <source srcSet="/images/calc-media.png" media="(max-width: 992px)" />
          <img
            className={styles.calc__image}
            src="/images/calc-image.png"
            alt="Calculator"
          />
        </picture>
      </div>
    </div>
  );
};
