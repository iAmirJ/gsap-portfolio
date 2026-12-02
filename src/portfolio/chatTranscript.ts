export type ChatTurn = { role: "assistant" | "user"; content: string };

const addressPattern = /[a-z0-9!#$%&'*+/=?^_{}|~-]+(?:\.[a-z0-9!#$%&'*+/=?^_{}|~-]+)*@[a-z0-9-]+(?:\.[a-z0-9-]+)+/gi;

// Recognize a reply address even when mobile dictation adds punctuation or a sign-off.
export function replyEmail(value: string) {
  const addresses = [...new Set(value.match(addressPattern) ?? [])];
  if (addresses.length !== 1) return "";
  const [address] = addresses;
  const before = value.slice(0, value.indexOf(address)).trim();
  if (!before && /^[\s.,!;]*$/.test(value.slice(address.length))) return address;
  const introduction = /(?:\b(?:my|mera|meri)\s+(?:e[- ]?mail|mail)(?:\s+(?:address|id))?(?:\s+(?:is|hai|he))?|\b(?:email me at|reach me at|reply to|contact me at))[\s:.,=<(-]*$/i;
  return introduction.test(before) ? address : "";
}

export function formatConversation(turns: ChatTurn[], anonymous = false) {
  const transcript = turns.map(({ role, content }) => {
    const text = anonymous ? content.replace(addressPattern, "[email omitted]") : content;
    return (role === "user" ? "Visitor: " : "Assistant: ") + text;
  }).join("\n\n");
  // Keep the original requirements and the final discussion in exceptionally long sessions.
  const limit = 120_000;
  const excerpt = transcript.length <= limit ? transcript :
    transcript.slice(0, limit / 2) + "\n\n[Middle of long conversation omitted]\n\n" + transcript.slice(-limit / 2);
  return "Chat transcript (oldest first)\n\n" + excerpt;
}
