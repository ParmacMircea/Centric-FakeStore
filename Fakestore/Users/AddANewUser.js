import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = { 
  vus: 1, 
  duration: '5s' 
};

export default function () {
  const payload = JSON.stringify({
    username: 'john_doe',
    email: 'john@example.com',
    password: 'pass123'
  });
  
  const params = { 
    headers: { 'Content-Type': 'application/json' } 
  };
  
  const res = http.post('https://fakestoreapi.com/users', payload, params);
  
  check(res, {
    'Status 201 Created': (r) => r.status === 201,
    'Are ID generat': (r) => JSON.parse(r.body).id !== undefined
  });
  
  sleep(1);
}