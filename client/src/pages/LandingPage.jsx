import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <section className="landing container">
      <div className="hero-card">
        <p className="eyebrow">Welcome to SkillSwap</p>
        <h1>Exchange Skills. Grow Together.</h1>
        <p className="hero-copy">
          Find people who can teach what you want to learn, and share what you already know.
          SkillSwap helps you connect, chat, and collaborate in one simple place.
        </p>
        <div className="button-row">
          <Link to="/signup" className="btn btn-primary">
            Get Started
          </Link>
          <Link to="/login" className="btn btn-secondary">
            Login
          </Link>
        </div>
      </div>

      <div className="feature-grid">
        <article className="card">
          <h3>Build Your Profile</h3>
          <p>Add your bio, skills offered, and skills wanted in seconds.</p>
        </article>
        <article className="card">
          <h3>Discover Learners</h3>
          <p>Browse people who are ready to exchange skills with you.</p>
        </article>
        <article className="card">
          <h3>Start Chatting</h3>
          <p>Send direct messages and begin your learning journey instantly.</p>
        </article>
      </div>
    </section>
  );
};

export default LandingPage;
