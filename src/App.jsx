import { useMemo, useState } from "react";
import { STUDY, CLAIMS, byId, people, runSummary } from "./study.js";

const claimById = Object.fromEntries(CLAIMS.map((c) => [c.id, c]));
const HISTORY = 8;

function Strip() {
  return (
    <div className="bg-ink text-white text-[13px] leading-snug px-4 py-2 text-center">
      A concept by Dhruv Paleja for a Dscout job application. Not made by, or affiliated with, Dscout. The study and quotes are made up.
    </div>
  );
}

function Dots({ hist, id }) {
  return (
    <span className="inline-flex gap-[3px] align-middle" aria-label={`In ${hist.filter((h) => h.includes(id)).length} of the last ${hist.length} runs`}>
      {hist.map((h, i) => (
        <span key={i} className={`h-2 w-2 rounded-full ${h.includes(id) ? "bg-ink" : "border border-line bg-white"}`} />
      ))}
    </span>
  );
}

function stability(hist, id) {
  const n = hist.filter((h) => h.includes(id)).length;
  if (hist.length < 3) return { word: "Too early to tell", tone: "text-mute" };
  const r = n / hist.length;
  if (r >= 0.85) return { word: "Steady", tone: "text-go" };
  if (r >= 0.5) return { word: "Comes and goes", tone: "text-warn" };
  return { word: "Rarely shows up", tone: "text-stop" };
}

function Receipt({ claim, onClose }) {
  if (!claim) {
    return (
      <div className="receipt p-6 text-mute">
        <p className="font-serif text-lg text-ink">Pick a claim to see who said it.</p>
        <p className="mt-2 text-sm">Every line in the summary links back to the diary entries behind it, and to the people who said the opposite.</p>
      </div>
    );
  }
  const sup = claim.support.map((i) => byId[i]);
  const ag = claim.against.map((i) => byId[i]);
  return (
    <div className="receipt p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="font-serif text-lg leading-snug">{claim.say[0]}</p>
        <button onClick={onClose} className="shrink-0 text-sm underline text-mute hover:text-ink">Close</button>
      </div>
      <p className="mt-2 text-sm text-mute">
        {people(claim.support)} of {STUDY.participants} participants back this{ag.length ? `, ${people(claim.against)} say otherwise` : ""}.
      </p>
      {sup.length === 0 && (
        <p className="mt-4 rounded-md bg-stop/10 p-3 text-sm text-stop">
          No diary entry says this. The summary produced it anyway, which is why it is blocked by default.
        </p>
      )}
      <ul className="mt-4 space-y-3">
        {sup.map((x) => (
          <li key={x.id} className="border-t border-dashed border-line pt-3">
            <p className="text-[15px] leading-snug">"{x.text}"</p>
            <p className="mt-1 text-xs text-mute">{x.p}, day {x.day}, {x.time}</p>
          </li>
        ))}
      </ul>
      {ag.length > 0 && (
        <>
          <p className="mt-5 font-semibold text-sm">Says otherwise</p>
          <ul className="mt-2 space-y-3">
            {ag.map((x) => (
              <li key={x.id} className="border-l-2 border-warn pl-3">
                <p className="text-[15px] leading-snug">"{x.text}"</p>
                <p className="mt-1 text-xs text-mute">{x.p}, day {x.day}, {x.time}</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default function App() {
  const [seeds, setSeeds] = useState([1]);
  const [pinned, setPinned] = useState({});
  const [rejected, setRejected] = useState({});
  const [minPeople, setMinPeople] = useState(3);
  const [block, setBlock] = useState(true);
  const [open, setOpen] = useState(null);

  const runs = useMemo(() => seeds.map((s) => runSummary(s, pinned, rejected)), [seeds, pinned, rejected]);
  const cur = runs[runs.length - 1];
  const prev = runs.length > 1 ? runs[runs.length - 2] : null;
  const hist = runs.slice(-HISTORY).map((r) => r.map((x) => x.id));

  const shown = [], thin = [], blocked = [];
  for (const line of cur) {
    const c = claimById[line.id];
    const n = people(c.support);
    if (n === 0 && block) blocked.push(line);
    else if (n < minPeople && !pinned[c.id]) thin.push(line);
    else shown.push(line);
  }
  const dropped = prev ? prev.filter((x) => !cur.some((y) => y.id === x.id) && !rejected[x.id]) : [];

  const rerun = () => setSeeds((s) => [...s, s[s.length - 1] + 1]);
  const pin = (line) => setPinned((p) => { const n = { ...p }; if (n[line.id]) delete n[line.id]; else n[line.id] = line.text; return n; });
  const reject = (id) => { setRejected((r) => ({ ...r, [id]: true })); setPinned((p) => { const n = { ...p }; delete n[id]; return n; }); if (open === id) setOpen(null); };
  const restore = (id) => setRejected((r) => { const n = { ...r }; delete n[id]; return n; });

  const Row = ({ line, faded }) => {
    const c = claimById[line.id];
    const st = stability(hist, c.id);
    const isNew = prev && !prev.some((x) => x.id === c.id);
    return (
      <li className={`rounded-lg border bg-white p-4 sm:p-5 ${open === c.id ? "border-ink" : "border-line"} ${faded ? "opacity-70" : ""}`}>
        <p className="font-serif text-[19px] leading-snug">
          {line.text}
          {isNew && <span className="ml-2 align-middle rounded bg-accent/10 px-1.5 py-0.5 font-sans text-xs text-accent">New this run</span>}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <span className="text-mute">
            {people(c.support)} of {STUDY.participants} back it{c.against.length ? `, ${people(c.against)} disagree` : ""}
          </span>
          <span className="inline-flex items-center gap-2">
            <Dots hist={hist} id={c.id} />
            <span className={st.tone}>{st.word}</span>
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={() => setOpen(open === c.id ? null : c.id)} className="btn">{open === c.id ? "Hide receipts" : "Show receipts"}</button>
          <button onClick={() => pin(line)} className={`btn ${pinned[c.id] ? "bg-ink text-white" : ""}`} aria-pressed={!!pinned[c.id]}>
            {pinned[c.id] ? "Pinned" : "Pin wording"}
          </button>
          <button onClick={() => reject(c.id)} className="btn">Reject</button>
        </div>
        {open === c.id && <div className="mt-4 lg:hidden rounded-md bg-paper p-2"><Receipt claim={c} onClose={() => setOpen(null)} /></div>}
      </li>
    );
  };

  return (
    <div className="min-h-screen">
      <Strip />
      <header className="mx-auto max-w-6xl px-5 pt-10 sm:pt-14">
        <h1 className="font-serif text-[40px] leading-[1.05] sm:text-[60px] max-w-3xl">Every claim brings its receipts.</h1>
        <p className="mt-4 max-w-2xl text-lg text-mute">
          An AI summary of a diary study changes a little every time you run it. This is a sketch of a screen that makes that visible:
          which lines are steady, which come and go, who said each one, and what the researcher can lock or throw out.
        </p>
        <div className="mt-6 rounded-lg border border-line bg-white p-4 sm:p-5 max-w-3xl">
          <p className="font-semibold">{STUDY.title}</p>
          <p className="mt-1 text-sm text-mute">{STUDY.brief} {STUDY.participants} participants, {STUDY.days} days.</p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 mt-8">
        <div className="flex flex-wrap items-center gap-4 rounded-lg bg-ink p-4 text-white">
          <button onClick={rerun} className="rounded-md bg-white px-4 py-2 font-semibold text-ink hover:bg-paper">Run the summary again</button>
          <span className="text-sm">Run {seeds.length}</span>
          <label className="flex items-center gap-2 text-sm">
            Hide claims backed by fewer than
            <input type="range" min="1" max="10" value={minPeople} onChange={(e) => setMinPeople(+e.target.value)} className="accent-white" aria-label="Minimum participants" />
            <span className="w-16">{minPeople} {minPeople === 1 ? "person" : "people"}</span>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={block} onChange={(e) => setBlock(e.target.checked)} className="h-4 w-4 accent-white" />
            Block claims nobody said
          </label>
        </div>
        <p className="mt-2 text-sm text-mute">Run it five or six times. The dots under each claim fill in for every run it appears in.</p>
      </section>

      <main className="mx-auto max-w-6xl px-5 mt-6 grid gap-6 lg:grid-cols-[1fr_400px]">
        <div>
          <h2 className="font-serif text-2xl">Summary, run {seeds.length}</h2>
          <ul className="mt-3 space-y-3">
            {shown.map((l) => <Row key={l.id} line={l} />)}
          </ul>

          {thin.length > 0 && (
            <details className="mt-5">
              <summary className="cursor-pointer text-sm font-semibold">{thin.length} {thin.length === 1 ? "claim" : "claims"} below your threshold</summary>
              <ul className="mt-3 space-y-3">{thin.map((l) => <Row key={l.id} line={l} faded />)}</ul>
            </details>
          )}

          {blocked.length > 0 && (
            <div className="mt-5 rounded-lg border border-stop/40 bg-stop/5 p-4 text-sm">
              <p className="font-semibold text-stop">Blocked: {blocked.length} {blocked.length === 1 ? "claim" : "claims"} with no diary entry behind {blocked.length === 1 ? "it" : "them"}</p>
              {blocked.map((l) => (
                <p key={l.id} className="mt-2">
                  "{l.text}" <button onClick={() => setOpen(l.id)} className="underline">See why</button>
                </p>
              ))}
            </div>
          )}

          {dropped.length > 0 && (
            <div className="mt-5 text-sm text-mute">
              <p className="font-semibold text-ink">Dropped since the last run</p>
              {dropped.map((l) => <p key={l.id} className="mt-1">{l.text}</p>)}
            </div>
          )}

          {Object.keys(rejected).length > 0 && (
            <div className="mt-5 text-sm">
              <p className="font-semibold">Rejected by you, kept out of every future run</p>
              {Object.keys(rejected).map((id) => (
                <p key={id} className="mt-1 text-mute">
                  {claimById[id].say[0]} <button onClick={() => restore(id)} className="underline text-ink">Undo</button>
                </p>
              ))}
            </div>
          )}
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-6">
            <Receipt claim={open ? claimById[open] : null} onClose={() => setOpen(null)} />
          </div>
        </aside>
      </main>

      <section className="mx-auto max-w-6xl px-5 mt-14 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-2xl">What the screen is doing</h2>
          <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">
            <li>Each run picks claims at random, weighted by how many people back them and how many push back, the way a model's output drifts between runs.</li>
            <li>Pinning keeps a claim and its exact wording in every run. Rejecting keeps it out for good.</li>
            <li>A claim with no quote behind it is blocked by default, so a plausible line nobody said never reaches a client deck.</li>
            <li>The threshold hides thin claims without deleting them, so the researcher decides what counts as a pattern.</li>
          </ul>
          <p className="mt-3 text-sm text-mute">No AI runs on this page. The runs use a seeded random pick so they can be replayed.</p>
        </div>
        <div className="rounded-lg border border-line bg-white p-5">
          <h2 className="font-serif text-2xl">Hi, I'm Dhruv</h2>
          <p className="mt-3 text-[15px] leading-relaxed">
            I applied for Software Engineer, India and Research Advisor, India on your careers page. I co-founded Soul Yatri and built its
            backend, including an AI calling agent; 5,000 astrologers use the platform. Before that I ran communications at Go Shoonya and did
            600+ interviews, so I've been on both sides of the quote.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed">I'm in Mumbai, I work remotely, and I can join immediately.</p>
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <a className="btn" href="https://dhruvpaleja.vercel.app">Portfolio</a>
            <a className="btn" href="https://github.com/dhruvpaleja">GitHub</a>
            <a className="btn" href="https://linkedin.com/in/dhruvpaleja">LinkedIn</a>
            <a className="btn" href="mailto:chindhru@gmail.com">Email</a>
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-5 py-10 mt-10 border-t border-line text-sm text-mute">
        Made by Dhruv Paleja as a job application. Dscout is a trademark of its owner; this page is not affiliated with or endorsed by Dscout.
        The study, participants and quotes are invented, and nothing here collects data.
      </footer>
    </div>
  );
}
