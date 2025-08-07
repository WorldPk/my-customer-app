import { useEffect, useState } from 'react';

export default function Home() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetch('/api/customers')
      .then(res => res.json())
      .then(data => setCustomers(data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h1>ข้อมูลลูกค้า</h1>
      <ul>
        {customers.map(c => (
          <li key={c.id}>
            ชื่อ: {c.name} | อีเมล: {c.email}
          </li>
        ))}
      </ul>
    </div>
  );
}
