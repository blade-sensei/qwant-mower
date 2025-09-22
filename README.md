# QwantMower

All the necessary code is inside the apps/qwant-mower folder
the folder "core" contains a "simply" clean architecture example of the "Mower" system. This can later be moved into a lib.

- The lib "libs/mower-core" was created with the intention to split the core (domain) logic from the "app" that could be a node server, CLI, script.. but the integration using NX was not working correctly, so I decided to move all the files created in mower-core to the apps/qwant-mower/src/core

- To go further, the idea is to use workers and a system of "batch" to run different mowers in parallel and upgrade a "global" grid to synchronize each worker of "mower runners"

- The entry point will be the domain service "GardenService", that has a method mow, basically it will manage the "Mower" and "Grid" states.

## Instructions

Install dependencies 
```
pnpm install
```

Build the project
```
pnpm nx build qwant-mower
```

Run tests
```
pnpm nx test qwant-mower
```


