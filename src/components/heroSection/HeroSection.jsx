import React from "react";
import styles from "./heroSection.module.css"


function HeroSection(){
    return(
        <section className={styles.hero}>
            <div className={styles.info}>
                <h2>
                    Get More Done with <br /> whitepace
                </h2>
                <p>Project management software that enables your teams to collaborate, plan, analyze and manage everyday tasks</p>
                <button>Try Whitepace free</button>
            </div>
            <div className={styles.image}>

            </div>
        </section>
    )
}
export default HeroSection
