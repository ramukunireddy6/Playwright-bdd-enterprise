import dev from './environments/dev';
const env = process.env.TEST_ENV || "dev";
const configs: any = { dev };
export default configs[env];