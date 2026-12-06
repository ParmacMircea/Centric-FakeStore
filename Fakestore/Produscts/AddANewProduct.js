import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = { 
  vus: 1, 
  duration: '5s' 
};

export default function () {
  const payload = JSON.stringify({
    userId: 1,
    products: [
      { id: 1 }
    ]
  });
  
  const params = { 
    headers: { 'Content-Type': 'application/json' } 
  };
  
  const res = http.post('https://fakestoreapi.com/carts', payload, params);
  
  check(res, {
    'Status 201 Created': (r) => r.status === 201,
    'Are ID generat': (r) => JSON.parse(r.body).id !== undefined,
    'Are userId corect': (r) => JSON.parse(r.body).userId === 1
  });
  
  sleep(1);
}