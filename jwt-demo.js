const jwt = require('jsonwebtoken');
const SECRET_KEY = 'my-secret-key';
const now = Math.floor(Date.now() / 1000);

const header = {
    log:'hahaha',
    typ:'JWT',
    test:'hahaha',
}

const payload = {
  iss: 'Tim',
  sub: 'tim123456',
  aud: 'Guest',
  exp: now + 60 * 60,
  nbf: now,
  iat: now,
  jti: 'jwt-id-001',
  fruit: 'banana',
  interesting:'basketball'
};

const genToken = jwt.sign( payload, SECRET_KEY, { header, algorithm: 'HS256',} );

function decodeJwt(token){
    parts = token.split('.');
    const base64UrlDecode = (str) =>
        Buffer.from(str, 'base64url').toString('utf8');
    const header = JSON.parse(base64UrlDecode(parts[0]));
    const payload = JSON.parse(base64UrlDecode(parts[1]));
    console.log(' Header:', header);
    console.log(' Payload:', payload);
}




console.log('Generate JWT token:');
// decodeJwt(genToken);
console.log(jwt.decode(genToken));

console.log('\nMy JWT token:');
const myToken = 'ewogICJhbGciOiAiUlMyNTYiLAogICJ0eXAiOiAiSldUIgp9Cg.ewogICJpc3MiOiAiaW5ub3Z1ZS5sdGQiLAogICJpYXQiOiAxNzUwMzc3NTE3LAogICJzdWIiOiAiYWRtaW4iLAogICJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjogImFkbWluIiwKICAiZXhwIjogMTc4MTkxMzUxNwp9Cg.PWEUMFWIMtW3ds9e6At87hI78WPf-ceTcbJ9aNYf0DvqWPe57tXeE82W5BH3IBR8qhZLdzMYaikj0uqklo9LJ5ppUeAA2_p3RueXx9IKLGRiT2pgK-7McQrTtFbNwf8Fgz33M4aBp3WrYnRaoExEps7h6nvVjr-eOIyJ-fNi4tWzFAwarZy_pOwYIZ8s1p0KVNCnHFSh0kaHrKm668AIxDcftBhIPbZ6nFp7zJU05SgREaxs1BrzM2jr0k2qZIjhFAA2-8JQmIxFd0gWPBRz91b2XdwUx3o0VYGTt9mYrZv_f8EP9lYOvEuhi2nuVY3noE7fopkAfryUFQgR8_yxV0LLngmh_81iB8roMaj3cgY1E2tHN0_RSTJ7brV_YLqDNk7ma9-UNWcn42tjz57BswONgMZ_TnNcFmuvUIsAzamSmdPolIFLhrGK2YaVFuz9CmtGhULwMVW3SnWoo32I5OB2InWxnefuGbjYNEjqzqqkb0w6EQj4mr7vIJBNYjvoNwtULPCkIuNJ0ELKb4_31-AkIhDlDMqNwO8Nd_LR2tTFh4r5JWSsEGO0QFylrnRXN0UuhsJFhhbjTJHD39cMx7F5qmkD-m-Wmbap8nryeBko2LUBBG3IzJn28jMUmTUzDbYbvx5_PB1Js9N9kT2A4vd8p-wJyq11VvmAwzomFtE';
// decodeJwt(myToken);
console.log(jwt.decode(myToken));

console.log("\nVerify getToken");
try {
  const decoded = jwt.verify(genToken, SECRET_KEY);
  console.log('Sueecss');
  console.log(decoded);
} catch (err) {
  console.error('JWT Fail：', err.message);
}
