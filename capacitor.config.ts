import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'ar.palosanto.app',
  appName: 'Paló Santo',
  webDir: 'www',
  server: {
    androidScheme: 'https',
  },
};

export default config;
