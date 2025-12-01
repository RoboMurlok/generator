import React from "react";
import style from "./Hero_1.module.css";
import Button from "../Button/Button";

export default function Hero_1({ ...props }) {
  return (
    <section className={style.hero} {...props}>
      <div className={style.frame}>
        <div className={style.content}>
          <Button>Shop Now</Button>
          <h1>All the products you ever wanted</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            varius enim in eros elementum tristique.
          </p>
          <div className="btnBox">
            <Button>Shop Now</Button>
            <Button>Shop Now</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
