import React from "react";
import style from "./Header_2.module.css";
import Button from "../../Button/Button";

export default function Header_1({ ...props }) {
  return (
    <header className={style.header} {...props}>
      <nav className={style.menu}>
        <a href="#">Link</a>
        <a href="#">Link</a>
        <a href="#">Link</a>
      </nav>
      <div className={style.logo}>
        <a href="#">Logo</a>
      </div>
      <div className="btnBox">
        <Button>Sign In</Button>
        <Button>Sign Up</Button>
      </div>
    </header>
  );
}
