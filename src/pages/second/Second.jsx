import React from "react";
import styles from "./second.module.css"

function Second(){
    return(
        <section className={styles.page}>
            <div className={styles.secondContainer}>
                <div className={styles.top}>
                    <div className={styles.topLeft}>
                            <h2>Project <br />Management</h2>
                            <p>
                                Images, videos, PDFs and audio files are supported. Create math expressions and diagrams directly from the app. Take photos with the mobile app and save them to a note.
                            </p>
                            <button>Get started</button>
                    </div>
                    <div className={styles.topRight}>

                    </div>
                </div>
                <div className={styles.bottom}>
                    <div className={styles.bottomLeft}>
                        <img src="/koleso.png" alt="" />
                    </div>
                    <div className={styles.bottomRight}>
                        <h2>Work together</h2>
                        <p>With whitepace, share your notes with your colleagues and collaborate on them.
                            You can also publish a note to the internet and share the URL with others.
                        </p>
                        <button>Try it now</button>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Second