import React from "react";
import style from "./Hero_3.module.css";
import Button from "../../Button/Button";

export default function Hero_1({ ...props }) {
  return (
    <section className={style.hero} {...props}>
      <div className={style.frame}>
        <div className={style.content}>
          <div className={style.img}>
            <img
              src="https://images.pexels.com/photos/5038151/pexels-photo-5038151.jpeg"
              alt=""
            />
          </div>
        </div>
        <div className={style.content}>
          <h1>All the products you ever wanted</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            varius enim in eros elementum tristique.
          </p>
          <Button>Shop Now</Button>
        </div>
      </div>
    </section>
  );
}
