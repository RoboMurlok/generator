import React from "react";
import style from "./Header_3.module.css";
import Button from "../../Button/Button";

export default function Header_1({ ...props }) {
  return (
    <header className={style.header} {...props}>
      <div className={style.logo}>
        <a href="#">Logo</a>
      </div>
      <nav className={style.menu}>
        <a href="#">Link</a>
        <a href="#">Link</a>
        <a href="#">Link</a>
        <div className="btnBox">
          <Button>Sign In</Button>
          <Button>Sign Up</Button>
        </div>
      </nav>
    </header>
  );
}
