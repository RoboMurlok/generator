import React from "react";
import style from "./Hero_1.module.css";
import Button from "../../Button/Button";

export default function Hero_1({ ...props }) {
  return (
    <section className={style.hero} {...props}>
      <div className={style.frame}>
        <div className={style.content}>
          <h1>All the products you ever wanted</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            varius enim in eros elementum tristique.
          </p>
          <Button>Shop Now</Button>
          <div className={style.img}>
            <img
              src="https://images.pexels.com/photos/1426715/pexels-photo-1426715.jpeg"
              alt=""
            />
          </div>
        </div>
      </div>
    </section>
  );
}
