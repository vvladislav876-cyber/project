import React from "react";
import styles from "./footer.module.css"

function Footer(){
    const info = [{
        title: "Product",
        include: ["Overwiew", "Pricing", "Customer stories"]
    },
    {
        title: "Resources",
        include: ["Blog", "Guides & tutorials", "Help center"]
    },
    {
        title: "Company",
        include: ["About us", "Careers", "Media kit"]
    }
    

    ]
    const bottom = [
        {
            controls: [ "English", "Terms & privacy", "Security", "Status", "©2021 Whitepace LLC."]
        }
        
       
    ]
    return(
        <footer className={styles.footer}>
            <div className={styles.footerTop}>
                <div className={styles.footerInfo}>
                    <h3>whitepace</h3>
                    <p>whitepace was created for <br /> the new ways we live and <br />work. We make a better <br />workspace around the world </p>
                </div>
                {info.map((tit) => (
                    <div className={styles.component}>
                        <h3>{tit.title}</h3>
                        {tit.include.map((inc) => (
                            <p>{inc}</p>
                        ))}
                    </div>
                ))}
                <div className={styles.dop}>
                    <h2>Try It Today</h2>
                    <p>
                        Get started for free.
Add your whole team as your needs grow.
                    </p>
                    <button>Start today</button>
                </div>
            </div>
            <hr />
            <div className={styles.footerBottom}>
                   {bottom.map((bot) => (
                    <p className={styles.control}>{bot.controls}</p>
                   ))}
            </div>
        </footer>
    )
}
export default Footer