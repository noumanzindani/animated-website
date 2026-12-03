import { LAUNCH, facts } from "@/data/facts";
import { CONTACT_TOPICS, type ContactTopic } from "@/lib/validation/contact";

/**
 * Topics shown on the contact form: "Tell me when it opens" only before
 * launch, "Fastrans for Business" only once business payments are confirmed.
 * The first one is the default selection.
 */
export function visibleTopics(): ContactTopic[] {
  return CONTACT_TOPICS.filter((t) => {
    if (t === "notify") return LAUNCH.state === "pre-launch";
    if (t === "business") return facts.confirm["decision.business"] === true;
    return true;
  });
}
