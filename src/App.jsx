import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Footer from './components/Footer/Footer';
import Card from './components/Card/Card';
import styles from './App.module.css';

export default function App() {
  const projects = [
    {
      label: "✦ Card",
      title: "✦ SIREN (Experimental Visual)",
      image: "https://placehold.co/600x600/1a1a1a/FFF?text=SIREN",
      meta: [
        { label: "Medium", value: "Figma" },
        { label: "Role", value: "Concept, Design, Composition" },
        { label: "Type", value: "Experimental Typography" }
      ],
      description: "This was a spontaneous visual exploration born out of creative boredom. I wanted to blend editorial typography with a sense of cosmic movement — a still frame that hints at motion. The glowing gradients were inspired by space nebulas and synthwave aesthetics."
    },
    {
      label: "✦ Card",
      title: "✦ ORBIT (Interface Design)",
      image: "https://placehold.co/600x800/222/FFF?text=Visual+2",
      meta: [
        { label: "Medium", value: "Blender / AE" },
        { label: "Role", value: "3D Modeling" }
      ],
      description: "A shorter description here shows how the card height adjusts automatically. The flexible grid layout ensures that content determines the shape."
    },
    {
      label: "✦ Card",
      title: "✦ ECHO (Brand Identity)",
      image: "https://placehold.co/600x600/333/FFF?text=Visual+3",
      meta: [
        { label: "Type", value: "Branding" }
      ],
      description: "Another example with a much longer description to demonstrate how the layout handles variable amounts of text content without breaking the grid structure. The width remains equal to the others, but the height grows naturally, adhering to the 'Nothing' philosophy of honest layout."
    }
  ];

  return (
    <div className="container">
      <Navbar />
      <section id="about">
        <Hero />
      </section>

      <main id="portfolio" className={styles.portfolioGrid}>
        {projects.map((project, index) => (
          <Card key={index} {...project} />
        ))}
      </main>

      <div id="contact">
        <Footer />
      </div>
    </div>
  );
}
