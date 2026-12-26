// The CLI uses only the DOMParser from jsdom, not its browser emulation APIs.
// Actual HTML and XML parsing are exercised by the dependency compatibility test.
declare module "jsdom" {
  export class JSDOM {
    constructor();
    readonly window: { readonly DOMParser: typeof DOMParser };
  }
}
