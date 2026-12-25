export type Series = { id: string; name: string; description: string };

export const series: Series[] = [
  {
    id: "phone-agent",
    name: "A voice agent on a real phone line",
    description:
      "Building a Korean voice agent that answers phone calls: speech, timing, telephony, prompts and how to know if it got better.",
  },
  {
    id: "many-agents",
    name: "Running many coding agents",
    description: "What happens to a laptop, a repo and a developer when ten agents work at once.",
  },
  {
    id: "mac-bugs",
    name: "Strange Mac bugs",
    description: "Things that broke on my Mac and what was really behind them.",
  },
  {
    id: "small-languages",
    name: "Software for Uzbek and Korean",
    description: "Speech, text and study tools for languages most software treats as an afterthought.",
  },
  {
    id: "small-server",
    name: "One free server",
    description: "Running side projects on small, cheap or free machines, and what broke.",
  },
  {
    id: "seoul",
    name: "A developer in Seoul",
    description: "Korean software, Korean offices and Korean habits, from a foreign developer.",
  },
];
