import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = { 
  vus: 1, 
  duration: '5s' 
};

export default function () {
  const res = http.get('https://fakestoreapi.com/carts');
  
  check(res, {
    'Status 200': (r) => r.status === 200,
    'Raspunsul este un array': (r) => Array.isArray(JSON.parse(r.body)),
    'Lista nu este goala': (r) => JSON.parse(r.body).length > 0,
    'Primul cos are id, userId si products': (r) => {
      const firstCart = JSON.parse(r.body)[0];
      return firstCart.id !== undefined && 
             firstCart.userId !== undefined && 
             firstCart.products !== undefined;
    }
  });
  
  sleep(1);
}