import "./Hero.css";
import { Link } from "react-router-dom";

function Hero() {
    return(
        <section className="hero">
          <div>
            <p className="eyebrow">Classical and Quantum Computing</p>
            <h1>
              aidens-<span>portfolio</span>-website
            </h1>
            <p className="hero-text">
              ECE + Phsyics <span>@</span> Duke
            </p>
            <div className="hero-buttons">
              <Link to="/projects" className="btn primary">
                View Projects
              </Link>

              <a href="#contact-section" className="btn secondary">
                &nbsp;&nbsp;&nbsp;Contact&nbsp;&nbsp;&nbsp;
              </a>
            </div>
          </div>
        </section>
    )
}

export default Hero;