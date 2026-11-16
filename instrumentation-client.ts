import { initBotId } from "botid/client/core";

// The contact form's server action posts to /contact.
initBotId({
  protect: [{ path: "/contact", method: "POST" }],
});
