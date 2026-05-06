import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <h2>Fresh Coffee, Cozy Moments</h2>
      <p>Enjoy premium coffee with friends and family.</p>

      <button onClick={() => window.open('https://wa.me/919876543210')}>
        Order Now
      </button>
    </section>
  );
}

export default Hero;