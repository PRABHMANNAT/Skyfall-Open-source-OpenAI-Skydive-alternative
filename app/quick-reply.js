const { spoken } = require("./commands");
// Only whole requests belong here. Leave references to a screen or a
// different time zone intact for the user's chosen provider.
function stopListening(input) {
  return /^(?:stop listening|turn off the microphone|stop the microphone)$/.test(
    spoken(input),
  );
}
function quickReply(
  input,
  { now = new Date(), usage = { turns: 0, images: 0 } } = {},
) {
  const text = spoken(input);
  if (
    [
      "show usage",
      "chatgpt usage",
      "show chatgpt usage",
      "show chat gpt usage",
    ].includes(text)
  ) {
    const { turns, images } = usage;
    return (
      "Since opening Skyfall, " +
      turns +
      " ChatGPT request" +
      (turns === 1 ? "" : "s") +
      " and " +
      images +
      " screen image" +
      (images === 1 ? "" : "s") +
      "."
    );
  }

  if (
    [
      "voice commands",
      "show voice commands",
      "what can i say",
      "skyfall help",
      "help",
    ].includes(text)
  )
    return "Try one command at a time.\n- Open Calculator\n- Open Downloads\n- Scroll down a little\n- New tab\n- Show numbers\n- What time is it?\n- Show usage\n- Stop listening";
  if (
    /^(?:what(?:'s| is) (?:today['’]s|the) date|what day is (?:it|today)|what is the date today|today['’]s date)$/.test(
      text,
    )
  )
    return now.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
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
module.exports = { quickReply, stopListening };
