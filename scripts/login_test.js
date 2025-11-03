
import http from 'k6/http';
import { check, sleep, fail } from 'k6';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/latest/dist/bundle.js';


export const options = {
  stages: [

    { duration: '10s', target: 10 },
    { duration: '10s', target: 20 },
    { duration: '10s', target: 30 },
    { duration: '10s', target: 40 },
    { duration: '10s', target: 50 },
    { duration: '5m', target: 50 },
    { duration: '10s', target: 40 },
    { duration: '10s', target: 30 },
    { duration: '10s', target: 20 },
    { duration: '10s', target: 10 },
    { duration: '10s', target: 0 },
  ],

  thresholds: {
    'http_req_failed': ['rate<0.01'], 
    'http_req_duration': ['p(95)<800']
  },
};

export default function () {
  
  const username = __ENV.HRM_USERNAME;
  const password = __ENV.HRM_PASSWORD;
  const baseUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php';


  const getLoginResponse = http.get(`${baseUrl}/auth/login`);

  check(getLoginResponse, {
    'GET /login: El estado es 200 OK': (r) => r.status === 200,
  });

  const regex = /:token="&quot;([^"]+)&quot;"/;
  const match = getLoginResponse.body.match(regex);
  
  if (!match[1]) {
   
    fail('No se pudo extraer el token CSRF de la página de login.');
    return;
  }
  const csrfToken = match[1];

  const loginPayload = {
    _token: csrfToken,
    username: username,
    password: password,
  };

  const postLoginResponse = http.post(`${baseUrl}/auth/validate`, loginPayload);

  check(postLoginResponse, {
    'POST /validate: El estado es 200 OK': (r) => r.status === 200
  });

  sleep(1); 
}

export function handleSummary(data) {
      return {
        'index.html': htmlReport(data),
      };
    }