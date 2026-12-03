/// <reference types="astro/client" />
declare namespace App {
  interface Locals {
    session: import("./lib/repo/auth").SessionInfo | null;
    sessionId: string | null;
  }
}
