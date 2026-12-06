import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = { 
  vus: 1, 
  duration: '5s' 
};

export default function () {
  const res = http.del('https://fakestoreapi.com/products/1');
  
  check(res, {
    'Status 200 OK': (r) => r.status === 200,
    'ID-ul produsului șters este 1': (r) => JSON.parse(r.body).id === 1
  });
  
  sleep(1);
}