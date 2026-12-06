import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = { 
  vus: 1, 
  duration: '5s' 
};

export default function () {
  const res = http.del('https://fakestoreapi.com/users/1');
  
  check(res, {
    'Status 200 OK': (r) => r.status === 200,
    'Raspuns valid': (r) => r.body !== null
  });
  
  sleep(1);
}