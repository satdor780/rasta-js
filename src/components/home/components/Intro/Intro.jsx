import { useEffect, useRef } from "react";
import { gsap } from "gsap";

import { Button } from "../../../shared";
import { Header } from "../../../widgets/Header";
import styles from "./Intro.module.less";

export const Intro = () => {
  const firstImageRef = useRef<HTMLImageElement>(null);
  const secondImageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!firstImageRef.current || !secondImageRef.current) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      firstImageRef.current,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8 },
    )
      .fromTo(
        secondImageRef.current,
        { x: 100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8 },
        "-=0.4",
      )
      .to(secondImageRef.current, {
        y: -12,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className={styles.intro}>
      <Header />

      <div className={styles.intro__content}>
        <img
          ref={firstImageRef}
          src="/images/header-cat.png"
          alt="Cat"
          className={styles.intro__first_image}
        />

        <h1 className="font-heading fs-52 text-white font-bold text-center text-uppercase">
          твой путь <br />
          <div className={styles.title}>
            <p>к большим деньгам</p>
          </div>
          начинается <br />
          <b>здесь</b>
        </h1>

        <img
          ref={secondImageRef}
          src="/images/header-bitcoin.png"
          alt="Bitcoin"
          className={styles.intro__second_image}
        />
      </div>

      <div className={styles.intro__footer}>
        <Button text="Что за Раста такой" />
        <Button variant="outline" text="Скидки нашим" />
      </div>
    </div>
  );
};
