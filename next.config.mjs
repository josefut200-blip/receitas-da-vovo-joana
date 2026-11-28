import {fileURLToPath} from 'node:url';
export default {
  output:'export',
  images:{unoptimized:true},
  trailingSlash:true,
  basePath:process.env.JOANA_BASE_PATH || '',
  env:{NEXT_PUBLIC_JOANA_BASE_PATH:process.env.JOANA_BASE_PATH || ''},
  outputFileTracingRoot:fileURLToPath(new URL('.',import.meta.url))
};
