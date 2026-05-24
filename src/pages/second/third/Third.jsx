import React from "react";
import styles from "./third.module.css"

function Third(){
    return(
        <div className={styles.page}>
            <div className={styles.pageLeft}>
                <h2>Use as Extension</h2>
                <p>Use the web clipper extension, available on Chrome and Firefox, to save web pages or take screenshots as notes.
</p>
                <button>Let’s Go</button>
            </div>
            <div className={styles.pageRight}>

            </div>
        </div>
    )
}
export default Third