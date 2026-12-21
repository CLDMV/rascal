// electron-builder resolves `extends` from its own install, not this app's, so the app re-exports rummage's config here.
// It carries the Electron version rummage pins: this app has no `electron` dependency of its own.
export { default } from "@cldmv/rummage/electron-builder";
