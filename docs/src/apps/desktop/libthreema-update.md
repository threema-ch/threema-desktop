# Updating libthreema

Whenever an update of libthreema is necessary, you can run the following command from the root of
the monorepo:

```
pnpm run update:libthreema -- <path-to-libthreema-repository> <commit-hash>
```

Note: `<path-to-libthreema-repository>` can be an absolute path, or a path relative to the root path
of the `packages/libthreema-wasm` package.

This script:

1. Checks out the specified commit in the libthreema source repository.
2. Copies the source code at the respective commit to the `libthreema-wasm` package.
3. Runs the cleanup scripts for libthreema and threema-protocols.
4. Records the commit's short hash as `LIBTHREEMA_REF` in `packages/libthreema-wasm/pins.yml`. This
   file is the single source of truth for the pinned commit. It is included by `.gitlab-ci.yml`,
   where the hash is part of the libthreema container image tag (`LIBTHREEMA_IMAGE_TAG`). The CI
   only builds the image if no image with that tag exists yet.

After that, commit the changes as: `Upgrade libthreema: <old-hash> → <new-hash>` (the script prints
both hashes). **Important:** Make sure that the cleanup scripts were correctly run before you push
the changes.

Note: Updating libthreema will delete any existing build outputs in the `libthreema-wasm` package,
which means libthreema will be rebuilt the next time a task (which depends on the `libthreema-wasm`
package) runs.
