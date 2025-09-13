import http from 'k6/http';
import { sleep, check } from 'k6';

export let options = {
  stages: [
    { duration: '1m', target: 100 },  // Ramp-up to 50 users over 1 minute
    { duration: '3m', target: 200 },  // Stay at 50 users for 3 minutes
    { duration: '1m', target: 0 },   // Ramp-down to 0 users
  ],
};

export default function () {
  let res = http.get('http://emresafacelik.com'); // Replace with your URL
  check(res, {
    'status is 200': (r) => r.status === 200,
  });
  sleep(1);
}
