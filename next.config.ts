//PROD
// import type { NextConfig } from 'next';

// const nextConfig: NextConfig = {
//   /* config options here */
//   output: 'standalone',
// };

// export default nextConfig;

import type { NextConfig } from 'next';                                                                     
  const nextConfig: NextConfig = {                                                                         
    /* config options here */
    output: 'standalone',
    async rewrites() {
      return [
        // Mainflow service (registration, fairness, explainability, etc.)
        {
          source: '/mainflow/:path*',
          destination: 'http://localhost:8005/mainflow/:path*',
        },
        // API service (auth, file upload, users)
        {
          source: '/api/:path*',
          destination: 'http://localhost:8000/api/:path*',
        },
        // Agent evaluation service (agentic log parsing, evaluation, DB storage)
        {
          source: '/agentic/:path*',
          destination: 'http://localhost:8006/agentic/:path*',
        },
      ];
    },
  };
 
  export default nextConfig;