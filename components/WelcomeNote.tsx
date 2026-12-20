import { EVENT } from "@/utils/event";
import { firstName, type Entry } from "@/utils/entry";

export default function WelcomeNote({ entry }: { entry: Entry }) {
  const first = firstName(entry.name);
  const isStall = entry.kind === "stall";

  return (
    <div className="acard welcome">
      <p className="eyebrow eyebrow--red">{isStall ? "Your stall is registered" : "You're on the guest list"}</p>
      <h2>
        {isStall
          ? `Welcome to ${EVENT.name}${first ? `, ${first}` : ""}.`
          : `See you at ${EVENT.name}${first ? `, ${first}` : ""}.`}
      </h2>
      <p>
        {isStall
          ? `We're excited to have ${entry.stall_name || "your stall"} with us. Save the pass below and show it when you arrive.`
          : "We're so glad you're coming. Save the pass below and show it at the entrance."}
      </p>
      <div className="when">
        <strong>
          {EVENT.dateShort} · {EVENT.hours}
        </strong>
        <p>
          {EVENT.venue}, {EVENT.city}
        </p>
      </div>
    </div>
  );
}
