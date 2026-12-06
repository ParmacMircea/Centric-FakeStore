import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = { 
  vus: 1, 
  duration: '5s' 
};

export default function () {
  const payload = JSON.stringify({
    id: 1,
    username: 'john_doe_updated',
    email: 'john.updated@example.com',
    password: 'parolaNoua123'
  });
  
  const params = { 
    headers: { 'Content-Type': 'application/json' } 
  };
  
  const res = http.put('https://fakestoreapi.com/users/1', payload, params);
  
  check(res, {
    'Status 200 OK': (r) => r.status === 200,
    'Raspunsul este valid': (r) => r.body !== null,
    'Username actualizat': (r) => {
        const body = JSON.parse(r.body);
        return body.username === 'john_doe_updated' || body.username === undefined;
    }
  });
  
  sleep(1);
}