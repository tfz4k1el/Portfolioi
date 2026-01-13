import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Blog from "./pages/Blog";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Footer from "./components/Footer/Footer";
import Card from "./components/Card/Card";
import WideCard from "./components/WideCard/WideCard";
import styles from "./App.module.css";
import desktopImg from "./assets/images/Homepage Desktop.jpg";
import nxdesktop from "./assets/images/NX Project Page Desktop.png";
import nxmobile from "./assets/images/NX Project Page Mobile.png";
import mobileImg from "./assets/images/Mobile view Calendar.jpg";
import vireLogin from "./assets/images/Vire Login.jpg";
import vireTicket from "./assets/images/Vire Live Ticket.jpg";
import vireClaimed from "./assets/images/Vire Claimed.jpg";
import vireYourTickets from "./assets/images/Vire your Tickets.jpg";
import vireBlend from "./assets/images/Vire Blend.jpg";
import siren from "./assets/images/Siren.jpg";
import orbit from "./assets/images/orbit.png";

export default function App() {
  const projects = [
    {
      label: "✦ Card",
      title: "REBIRTH",
      image: siren,
      meta: [
        { label: "Medium", value: "Sora,Figma" },
        { label: "Role", value: "Concept, composition, typography, narrative direction" },
        { label: "Type", value: "Experimental  Typography" },
      ],
      description:
        "Rebirth is not renewal. It is survival after damage. This piece visualizes a form that remains alive despite distortion, pressure, and forced adaptation."
    },
    {
      label: "✦ Card",
      title: "ORBIT (Interface Design)",
      image: orbit,
      meta: [
        { label: "Medium", value: "Blender / AE" },
        { label: "Role", value: "3D Modeling" },
      ],
      description:
        "A shorter description here shows how the card height adjusts automatically. The flexible grid layout ensures that content determines the shape.",
    },
    {
      label: "✦ Card",
      title: "ECHO (Brand Identity)",
      image: "https://placehold.co/600x600/333/FFF?text=Visual+3",
      meta: [{ label: "Type", value: "Branding" }],
      description:
        "Another example with a much longer description to demonstrate how the layout handles variable amounts of text content without breaking the grid structure. The width remains equal to the others, but the height grows naturally, adhering to the 'Nothing' philosophy of honest layout.",
    },
  ];

  return (
    <BrowserRouter>
      <div className="container">
        <div className={styles.overlay} />
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <section id="about">
                  <Hero />
                </section>
                <main
                  id="portfolio"
                  style={{ display: "flex", flexDirection: "column" }}
                >
                  <WideCard
                    title="nxStudio: "
                    role="UI/UX Designer"
                    description="a product validation and development planning tool for founders. It transforms messy ideas into structured, AI-ready development projects using the nxhuman framework."
                    tags={["B2B", "WEB", "RESPONSIVE"]}
                    desktopImg={nxdesktop}
                    mobileImg={nxmobile}
                    link="#"
                  />
                  <WideCard
                    title="BLU Studio: E-commerce Booking Platform"
                    role="UI/UX Designer"
                    description="Designed and built a novel brand-shoot ecosystem for Blu Studios, delivering a fully responsive booking platform with interactive moodboards, real-time model selection, dynamic cost calculation, and seamless slot, shoot-type, and model filtering (see attached preview). The ground-up user-flow design minimizes friction through intuitive sorting and accelerated users directly to advance payment, enabling digital monetization and fully automated slot reservation."
                    tags={["B2B", "WEB", "RESPONSIVE"]}
                    desktopImg={desktopImg}
                    mobileImg={mobileImg}
                    link="#"
                  />
                  <WideCard
                    title="Vire: PWA Experience"
                    role="Product Designer"
                    description="A mobile-first Progressive Web App designed for seamless ticket booking and event management. Features a highly optimized interface for touch interactions, real-time ticket validation, and an engaging user journey from discovery to access."
                    tags={["Mobile", "PWA", "B2B"]}
                    mobileImages={[
                      [vireLogin, vireYourTickets],
                      [vireClaimed, vireTicket],
                      [vireBlend],
                    ]}
                    link="#"
                  />
                  <div className={styles.portfolioGrid}>
                    {projects.map((project, index) => (
                      <Card key={index} {...project} />
                    ))}
                  </div>
                </main>
                <div id="contact">  
                  <Footer />
                </div>
              </>
            }
          />
          <Route path="/blog" element={<Blog />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
