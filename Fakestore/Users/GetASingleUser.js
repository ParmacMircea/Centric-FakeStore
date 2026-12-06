import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = { 
  vus: 1, 
  duration: '5s' 
};

export default function () {
  const res = http.get('https://fakestoreapi.com/users/1');
  
  check(res, {
    'Status 200 OK': (r) => r.status === 200,
    'ID-ul returnat este 1': (r) => JSON.parse(r.body).id === 1,
    // Verificăm structura conform "Response samples" din dreapta
    'Are username': (r) => JSON.parse(r.body).username !== undefined,
    'Are email': (r) => JSON.parse(r.body).email !== undefined,
    'Are password': (r) => JSON.parse(r.body).password !== undefined
  });
  
  sleep(1);
}