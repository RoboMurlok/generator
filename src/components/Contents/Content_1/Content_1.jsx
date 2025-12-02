import React from "react";
import style from "./Content_1.module.css";

export default function Content_1() {
  return (
    <div className={style.content}>
      <div className={style.frame}>
        <div className={style.card}>
          <h3>Content</h3>
          <div className={style.text}>
            <p>Lorem ipsum dolor sit amet</p>
            <p>Lorem ipsum dolor sit amet</p>
            <p>Lorem ipsum dolor sit amet</p>
            <p>Lorem ipsum dolor sit amet</p>
          </div>
        </div>
        <div className={style.card}>
          <h3>Content</h3>
          <div className={style.img}>
            <img
              src="https://images.pexels.com/photos/11802698/pexels-photo-11802698.jpeg"
              alt=""
            />
          </div>
        </div>
        <div className={style.card}>
          <h3>Content</h3>
          <div className={style.img}>
            <img
              src="https://images.pexels.com/photos/11519066/pexels-photo-11519066.jpeg"
              alt=""
            />
          </div>
        </div>
        <div className={style.card}>
          <h3>Content</h3>
          <div className={style.img}>
            <img
              src="https://images.pexels.com/photos/9010117/pexels-photo-9010117.jpeg"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
}
