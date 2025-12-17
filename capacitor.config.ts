import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.efon.noodisupport',
  appName: 'Noodi Support',
  webDir: 'www',
  server: {
    url: 'https://noodi-support.vercel.app/',
    cleartext: false,
  },
};

export default config;
