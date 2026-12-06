import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = { vus: 1, duration: '5s' };

export default function () {
  const res = http.get('https://fakestoreapi.com/products');
  
  check(res, {
    'Status 200': (r) => r.status === 200,
    'Este array': (r) => JSON.parse(r.body).length > 0,
  });
  sleep(1);
}