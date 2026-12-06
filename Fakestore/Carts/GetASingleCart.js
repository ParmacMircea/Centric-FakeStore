import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = { 
  vus: 1, 
  duration: '5s' 
};

export default function () {
  const res = http.get('https://fakestoreapi.com/carts/1');
  
  check(res, {
    'Status 200 OK': (r) => r.status === 200,
    'ID-ul returnat este 1': (r) => JSON.parse(r.body).id === 1,
    // Verificăm structura conform "Response samples" din dreapta
    'Are userId': (r) => JSON.parse(r.body).userId !== undefined,
    'Are lista de products': (r) => JSON.parse(r.body).products !== undefined
  });
  
  sleep(1);
}