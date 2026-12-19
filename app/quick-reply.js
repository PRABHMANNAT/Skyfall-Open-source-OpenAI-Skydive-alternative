const { spoken } = require("./commands");
// Only whole requests belong here. Leave references to a screen or a
// different time zone intact for the user's chosen provider.
function quickReply(input, { now = new Date() } = {}) {
  const text = spoken(input);
  if (
    /^(?:what(?:'s| is) the (?:current )?time|what time is it(?: now)?|tell me the time|time now)$/.test(
      text,
    )
  )
    return now.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
}
module.exports = { quickReply };
