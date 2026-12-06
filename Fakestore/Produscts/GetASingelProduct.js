import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = { 
  vus: 1, 
  duration: '5s' 
};

export default function () {
  const res = http.get('https://fakestoreapi.com/products/1');
  
  check(res, {
    'Status 200': (r) => r.status === 200,
    'ID-ul returnat este 1': (r) => JSON.parse(r.body).id === 1,
    'Are proprietatea title': (r) => JSON.parse(r.body).title !== undefined,
    'Are proprietatea price': (r) => JSON.parse(r.body).price !== undefined
  });
  
  sleep(1);
}