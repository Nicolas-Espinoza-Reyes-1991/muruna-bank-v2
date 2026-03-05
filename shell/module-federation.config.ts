import { ModuleFederationConfig } from '@nx/webpack';

const config: ModuleFederationConfig = {
  name: 'shell',
  remotes: ['auth', 'dashboard'],
  // 🚀 REEMPLAZO: Forzamos que la librería sea un Singleton compartido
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
