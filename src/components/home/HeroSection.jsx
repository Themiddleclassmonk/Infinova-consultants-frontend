import React from "react";
import { ArrowRight, Search, Menu } from "lucide-react";
import "./HeroSection.css"; 


const HeroSection = () => {
  return (
    <section className="hero-section " style={{ background: "#fff", color: "#000", minHeight: "200px" }}>
      <div className="hero-content">
        <h1 className="hero-title">Welcome to Infinova</h1>
        <p className="hero-subtitle">
          We provide innovative tech solutions and consulting services to help your business grow.
        </p>
        <button className="hero-button">Get Started</button>
        <h1>Hello Lucide!</h1>
      <ArrowRight color="blue" size={32} />
      <Search color="green" size={28} />
      <Menu color="black" size={28} />
      </div>
      
    </section>
  );
};

export default HeroSection;