import './Contact.css';

function Contact() {
  return (
    <section className="contact">
      <h2>Contact Us</h2>

      <input type="text" placeholder="Your Name" />
      <input type="email" placeholder="Your Email" />
      <textarea placeholder="Message"></textarea>

      <button>Send</button>
    </section>
  );
}

export default Contact;