import { MetaBridgeGraph } from './core/index.js';
import { MBGBackend } from './backend/index.js';
import { MBGFrontend } from './frontend/index.js';

// Re-export everything for easy access
export * from './core/index.js';
export * from './backend/index.js';
export * from './frontend/index.js';

/**
 * Main Entry Point Factory
 */
export const MBG = {
  createCore: <N, E>() => new MetaBridgeGraph<N, E>(),
  createBackend: <N, E>() => new MBGBackend<N, E>(),
  createFrontend: <N, E>() => new MBGFrontend<N, E>(),
};

export default MetaBridgeGraph;
