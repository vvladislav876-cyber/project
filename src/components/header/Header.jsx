import React from "react";
import { Link } from "react-router-dom";
import styles from "./header.module.css"
import { FaChevronDown } from "react-icons/fa";
function Header(){
    return(
        <header className={styles.header}>
            <div className={styles.headerContainer}>
                <div className={styles.leftSide}>
                    <h1>Whitepace</h1>
                </div>
                <div className={styles.rightSide}>
                        <div className={styles.links}>
                            <Link className={styles.Link}>Products <FaChevronDown /></Link>
                            <Link className={styles.Link}>Solutions <FaChevronDown /></Link>
                            <Link className={styles.Link}>Resources <FaChevronDown /></Link>
                            <Link className={styles.Link}>Pricing <FaChevronDown /></Link>
                        </div>
                        <div className={styles.btns}>
                                <button className={styles.headerBtns}>Login</button>
                                <button className={styles.headerBtns}>Try Whitepace free</button>
                        </div>
                </div>
            </div>
        </header>
    )
}
export default Header