import { ModuleFederationConfig } from '@nx/webpack';

const config: ModuleFederationConfig = {
  name: 'auth',
  exposes: {
    './Routes': 'auth/src/app/remote-entry/entry.routes.ts',
  },
  // 🚀 REEMPLAZO: Sincronizamos la memoria con el Shell
  additionalShared: [
    {
      libraryName: '@muruna-bank-v2/shared-state',
      sharedConfig: {
        singleton: true,
        strictVersion: false,
        requiredVersion: 'auto'
      }
    }
  ]
};

export default config;
