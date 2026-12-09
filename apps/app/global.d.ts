import type messages from "./messages/sk.json"

// Typed translation keys: a typo in a key fails the build.
declare module "next-intl" {
  interface AppConfig {
    Messages: typeof messages
  }
}
