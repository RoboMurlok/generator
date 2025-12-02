import React from "react";
import style from "./Banner_2.module.css";
import Button from "../../Button/Button";

export default function Banner_1() {
  return (
    <div className={style.banner}>
      <div className={style.frame}>
        <div className={style.content}>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
      </div>
    </div>
  );
}
