import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = { 
  vus: 1, 
  duration: '5s' 
};

export default function () {
  const res = http.get('https://fakestoreapi.com/users');
  
  check(res, {
    'Status 200': (r) => r.status === 200,
    'Raspunsul este un array': (r) => Array.isArray(JSON.parse(r.body)),
    'Lista nu este goala': (r) => JSON.parse(r.body).length > 0,
    'Primul utilizator are id, username, email, password': (r) => {
      const firstUser = JSON.parse(r.body)[0];
      return firstUser.id !== undefined && 
             firstUser.username !== undefined && 
             firstUser.email !== undefined && 
             firstUser.password !== undefined;
    }
  });
  
  sleep(1);
}