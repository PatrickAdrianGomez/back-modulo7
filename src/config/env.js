const config = {
  PORT: process.env.PORT ?? 3000,
  DB_HOST: process.env.DB_HOST ?? 'localhost',
  DB_USER: process.env.DB_USER ?? 'postgres',
  DB_PASSWORD: process.env.DB_PASSWORD ?? 'Patito2112*',
  DB_DATABASE: process.env.DB_DATABASE ?? 'dbFinal',
  DB_DIALECT: process.env.DB_DIALECT ?? 'postgres',
  BCRYPT_SALT_ROUNDS: +process.env.BCRYPT_SALT_ROUNDS ?? 10,
  JWT_SECRET: process.env.JWT_SECRET ?? 'ExamenFinalReact',
  JWT_EXPIRES_SECONDS: process.env.JWT_EXPIRES_SECONDS ?? '86400',
  DB_USE_SSL: process.env.DB_USE_SSL ?? false
};

export default config;
