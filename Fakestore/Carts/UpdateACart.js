import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = { 
  vus: 1, 
  duration: '5s' 
};

export default function () {
  const payload = JSON.stringify({
    userId: 1,
    products: [
      { id: 2 }
    ]
  });
  

  const params = { 
    headers: { 'Content-Type': 'application/json' } 
  };
  
  const res = http.put('https://fakestoreapi.com/carts/1', payload, params);
  
  check(res, {
    'Status 200 OK': (r) => r.status === 200,
    'userId returnat este 1': (r) => JSON.parse(r.body).userId === 1,
    // Verificăm că lista de produse a fost actualizată cu ID-ul 2
    'Produsul actualizat are id 2': (r) => JSON.parse(r.body).products[0].id === 2
  });
  
  sleep(1);
}