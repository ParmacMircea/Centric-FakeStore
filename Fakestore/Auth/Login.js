import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = { 
  vus: 1, 
  duration: '5s' 
};

export default function () {
  const payload = JSON.stringify({
    username: 'john_doe',
    password: 'pass123'
  });
  
  const params = { 
    headers: { 'Content-Type': 'application/json' } 
  };
  
  const res = http.post('https://fakestoreapi.com/auth/login', payload, params);
  
  check(res, {
    'Status 200 OK': (r) => r.status === 200,
    
    'Raspunsul contine token': (r) => {
      try {
        const body = JSON.parse(r.body);
        return body.token !== undefined;
      } catch (e) {
        return false;
      }
    }
  });
  
  sleep(1);
}