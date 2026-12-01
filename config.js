// Connection details for Supabase.
// The publishable key is safe to be public: security comes from the database rules (RLS).
// NEVER put the secret key (sb_secret_...) or the database password in this file.
//
// The same files run two websites:
//   production  https://husseinziyard.github.io/exam-timetable/       -> production database
//   testing     https://husseinziyard.github.io/exam-timetable-test/  -> testing database
// The web address decides which database is used, so both repos can hold identical files.
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const PRODUCTION = {
  url: "https://owiymgkqnpgkmpgfcnod.supabase.co",
  key: "sb_publishable_wHDLlsC6PmpXalimr6xjyw_546NIhK3",
};
const TESTING = {
  url: "https://ulsugjhawlosyppdwhge.supabase.co",   // <- testing project URL
  key: "sb_publishable_E4uCdLs0YjmyNdlSdGGNTw_E_s0n641",                  // <- testing publishable key (sb_publishable_...)
};

export const IS_TEST = /^\/exam-timetable-test(\/|$)/.test(location.pathname)
  || new URLSearchParams(location.search).get("env") === "test" && /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const env = IS_TEST ? TESTING : PRODUCTION;

export const supabase = createClient(env.url, env.key);

// a clear orange "TEST" band on every page of the testing website
if (IS_TEST) {
  const mark = () => {
    if (document.getElementById("test-env-band")) return;
    document.title = "[TEST] " + document.title.replace(/^\[TEST\] /, "");
    const b = document.createElement("div");
    b.id = "test-env-band";
    b.textContent = "TEST WEBSITE · testing database · emails go only to the test inbox";
    b.style.cssText = "position:sticky;top:0;z-index:9999;background:#FF6600;color:#fff;font:600 12px/1.2 system-ui,sans-serif;"
      + "text-align:center;padding:5px 8px;letter-spacing:.04em";
    document.body.prepend(b);
  };
  document.body ? mark() : document.addEventListener("DOMContentLoaded", mark);
}
