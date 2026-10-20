import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.chandan.virasatshield',
  appName: 'Virasat Shield',
  webDir: 'dist',
  backgroundColor: '#ece6fb',
  android: {
    // The web layer already handles safe areas and theming.
    allowMixedContent: false,
  },
}

export default config
