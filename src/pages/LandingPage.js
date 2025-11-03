import { Link } from "react-router-dom";
import "./LandingPage.css";

function LandingPage() {
  return (
    <div
      className="landing-container"
      style={{
        backgroundImage: "url('/images/bg-landing.jpg')", // ✅ Correct path for public folder
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        color: "#fff",
      }}
    >
      <div className="overlay">
        <div className="landing-content">
          {/* LEFT SIDE — Company Name and Tagline */}
          <div className="landing-left">
            <h1 className="company-name">🌿 Paradise Nursery</h1>
            <h2 className="tagline">Bringing Nature Closer to Your Home</h2>
          </div>

          {/* RIGHT SIDE — About & Button */}
          <div className="landing-right">
            <p className="about-text">
              Welcome to <strong>Paradise Nursery</strong> — your one-stop shop
              for stunning, air-purifying, and easy-to-care houseplants. We
              believe that every home deserves a touch of green, a breath of
              freshness, and the beauty that only nature can bring.
              <br />
              <br />
              Explore our hand-picked collection and start your journey to a
              greener, calmer space today.
            </p>
            <Link to="/products">
              <button className="get-started-btn glow-btn">Get Started 🌱</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
