import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const entry = `SUBJECT - pick 1:
1. [Company] + [pain in 3 words]?
2. [6h/wk] on [task], [Name]?
3. How [peer] cut [task] to [40min]
4. Still doing [task] by hand?

OPENER:
Hi [Name] - saw [trigger: 3 new hires / seed round / your X post]. Guessing [pain: buried replies / Friday reports] still lands on your desk?

BODY:
We help [role] [outcome: book demos / close tickets] without [cost: another hire]. [Peer co.] went from [6h] to [40min] on [task] in [3 weeks]; same setup fits [Company]: [reason: same-size team].

CTA:
Reply "yes" and I will send a 12-min walkthrough for Thu 9:40 your time - or "no" and I drop it.

FOLLOW-UP (day 3, same subject):
Hi [Name] - one nudge, then I vanish. That [Peer] result came from [1 change: auto-routing]; 2-min teardown: [link]. Want it mapped to [Company], or drop it? - [You]

SEND RULES: body 75 words max, 1 link max (follow-up only), Tue-Thu 8-10am prospect time, plain text, 1 ask each, stop after follow-up. Swap every [bracket]; never send one unfilled.`;

const slots = ["SUBJECT", "OPENER:", "BODY:", "CTA:", "FOLLOW-UP", "SEND RULES:"];
for (const s of slots) {
  if (!entry.includes(s)) throw new Error(`missing slot ${s}`);
}
if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`char count ${entry.length} outside 1-1000`);
}
if (/TODO|lorem/i.test(entry)) throw new Error("placeholder junk found");
if ((entry.match(/^CTA:/gm) ?? []).length !== 1) throw new Error("CTA must appear once");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== entry) throw new Error("read-back mismatch");
console.log(`chars=${entry.length} bytes=${Buffer.byteLength(entry, "utf8")}`);
