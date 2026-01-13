import React from "react";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} style={{ paddingTop: "4rem" }}>
      <h1 className={styles.mainHeading}>
        Nothing
        <br />
        But Me
      </h1>

      <div className={styles.subContent}>
        <div className={styles.name}>Hafiz Yoosuf</div>
        <p className={styles.intro}>
          I mostly architect high-performance UI and kinetic interaction
          systems. I’d say I’m proficient in the Figma-to-React pipeline,
          leveraging AI workflows (like v0 and Antigravity) to cut production
          time without sacrificing visual physics. I’m currently building
          resource-efficient interfaces that respect the user's RAM. As for my
          personal life, I love optimizing environments—which leads me to daily
          drive Arch Linux (btw) and custom ROMs just to keep my digital space
          clinically clean. I’m a huge fan of Google’s engineering ethos. I’m
          currently seeking out cold, remote mountain peaks if you’re
          interested.
        </p>
      </div>
    </section>
  );
}
