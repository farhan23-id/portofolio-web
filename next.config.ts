import type { NextConfig } from 'next';
import { DANGEROUSLY_runPendingImmediatesAfterCurrentTask } from 'next/dist/server/node-environment-extensions/fast-set-immediate.external';

const nextConfig: NextConfig = {
  /* config options here */
  devIndicators: false,
  images: { dangerouslyAllowSVG: true },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
