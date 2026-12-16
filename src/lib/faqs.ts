import { VENUE } from "@/lib/events";

export const FAQS: { q: string; a: string }[] = [
  {
    q: "Where is it?",
    a: `${VENUE.hall}, ${VENUE.name} — ${VENUE.address}.`,
  },
  {
    q: "What time should I arrive?",
    a: "Your arrival time is shown on your invitation — we highly encourage you to be seated by then.",
  },
  {
    q: "Is there a dress code?",
    a: "Smart or traditional attire.",
  },
  {
    q: "Can I bring my children?",
    a: "If your little ones are invited, they'll be named on your invitation.",
  },
  {
    q: "Can I bring a plus one?",
    a: "If your invitation includes a plus one, you'll see the option when you RSVP.",
  },
  {
    q: "What if I have dietary restrictions?",
    a: "Please let us know in your RSVP and we'll pass it on to the venue.",
  },
  {
    q: "Is there parking?",
    a: "Parking is available at the hotel.",
  },
  {
    q: "When is the RSVP deadline?",
    a: "Please RSVP by 8 January 2027.",
  },
  {
    q: "Who can I contact if I have questions?",
    a: "Please contact Amir at 9295 7524 or Yasmin at 8666 6799.",
  },
];
