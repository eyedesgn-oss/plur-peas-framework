# Server-only implementation

Add validated runtime configuration and one module per approved capability. Keep I/O behind interfaces so synthetic test adapters can be swapped for approved live implementations without changing the frontend contract. Use a central error boundary; avoid storing or logging unnecessary data. No provider, storage adapter, or authentication implementation is selected by this scaffold.
