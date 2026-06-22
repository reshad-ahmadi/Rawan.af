import pg from 'pg';

const ports = [5432, 5433];
const passwords = [
  'postgres', 'admin', 'password', 'root', 'reshad', 'rawan', 'rawan_af', 'Rawan',
  '123456', '12345', '1234', '', 'admin123', '123', '12345678', 'postgres123',
  'postgres1234', 'postgres17', 'postgres18', 'reshad123', 'reshad1234',
  'adminadmin', 'rootroot', 'password123', 'pass', 'dbpass', 'rawan123',
  'rawan1234', 'afghanistan', 'kabul'
];
const users = ['postgres', 'reshad'];

async function test() {
  for (const port of ports) {
    for (const user of users) {
      for (const password of passwords) {
        const client = new pg.Client({
          host: 'localhost',
          port: port,
          user: user,
          password: password,
          database: 'postgres',
          connectionTimeoutMillis: 500,
        });
        try {
          await client.connect();
          console.log(`SUCCESS: port=${port}, user=${user}, password=${password}`);
          await client.end();
          return;
        } catch (err: any) {
          if (err.code !== '28P01') { // 28P01 is invalid password
            console.log(`Port=${port}, User=${user}, Pass=${password} -> Error Code=${err.code}, Msg=${err.message}`);
          }
        }
      }
    }
  }
  console.log('Finished testing.');
}

test();
