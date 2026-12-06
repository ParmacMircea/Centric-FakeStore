import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = { 
  vus: 1, 
  duration: '5s' 
};

export default function () {
  const payload = JSON.stringify({
    title: 'Updated Product',
    price: 39.99,
    description: 'Produs actualizat din k6',
    image: 'http://example.com',
    category: 'electronic'
  });
  
  const params = { 
    headers: { 'Content-Type': 'application/json' } 
  };
  
  const res = http.put('https://fakestoreapi.com/products/1', payload, params);
  
  check(res, {
    'Status 200 OK': (r) => r.status === 200,
    'Titlul a fost actualizat': (r) => JSON.parse(r.body).title === 'Updated Product',
    'Pretul a fost actualizat': (r) => JSON.parse(r.body).price === 39.99
  });
  
  sleep(1);
}