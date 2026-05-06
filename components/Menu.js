import { useEffect, useState } from 'react';
import axios from 'axios';
import './Menu.css';

function Menu() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/menu')
      .then(res => setItems(res.data));
  }, []);

  return (
    <section className="menu">
      <h2>Our Menu</h2>

      <div className="menu-grid">
        {items.map(item => (
          <div className="card" key={item.id}>
            <h3>{item.name}</h3>
            <p>{item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;