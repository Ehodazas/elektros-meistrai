import { useEffect, useId, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AlertTriangle } from "lucide-react";
import { earlyInput } from "../lib/earlyInput.ts";
import PhoneLink from "./PhoneLink.tsx";
import { issueById, issues } from "../data/issues.ts";
import { emergency } from "../data/safety.ts";
import { formObjectOptions } from "../data/services.ts";

type Step = 1 | 2 | 3;

const backCls = "inline-flex min-h-11 items-center font-bold text-navy underline decoration-rail decoration-2 underline-offset-4 hover:decoration-navy";
const fieldCls = "mt-1.5 block w-full rounded-sm border border-slate-400 bg-white px-3.5 py-3 text-base text-ink placeholder:text-muted focus:border-blue focus:ring-2 focus:ring-blue/25 focus:outline-none";
const focusCls = "has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-blue";

/**
 * „Kokia elektros problema?“ – a three-step inquiry assistant (not a diagnosis tool):
 *  1. pick the problem, 2. see safe next steps, 3. add a few details →
 * opens the main inquiry form with the problem and details pre-filled.
 * Looks like the circuit list inside a distribution board: label strips with a lever each.
 */
export default function IssueAssistant() {
  const [step, setStep] = useState<Step>(1);
  const [issueId, setIssueId] = useState<string>("");
  const [objektas, setObjektas] = useState("");
  const [miestas, setMiestas] = useState("");
  const [aprasymas, setAprasymas] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const navigate = useNavigate();
  const uid = useId();
  const issue = issueById(issueId);
  const firstForm = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const picked = Object.values(earlyInput(firstForm.current))[0];
    if (typeof picked === "string") setIssueId(picked);
  }, []);

  // Move focus to the step heading on step change (not on first render).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const goToForm = () => {
    if (!issue) return;
    const q = new URLSearchParams({ problema: issue.id, paslauga: issue.service });
    if (objektas) q.set("objektas", objektas);
    if (miestas.trim()) q.set("miestas", miestas.trim());
    if (aprasymas.trim()) q.set("aprasymas", aprasymas.trim());
    navigate(`/kontaktai?${q.toString()}#uzklausa`);
  };

  const heading = (text: string) => (
    <h3 ref={headingRef} tabIndex={-1} className="text-3xl font-extrabold outline-none sm:text-4xl">
      {text}
    </h3>
  );

  return (
    <div className="rounded-md bg-panel shadow-[inset_0_0_0_1px_var(--color-rail)]">
      <div key={step} className="assist-in p-4 sm:p-7">
        <p className="mb-1.5 text-sm font-semibold text-muted">{step} žingsnis iš 3</p>

        {/* STEP 1 – choose the problem */}
        {step === 1 && (
          <form ref={firstForm} onSubmit={(e) => { e.preventDefault(); if (issue) setStep(2); }}>
            <fieldset>
              <legend className="contents">{heading("Kokia elektros problema?")}</legend>
              <div className="mt-5 grid gap-1.5">
                {issues.map((it) => {
                  const checked = issueId === it.id;
                  return (
                    <label key={it.id}
                      className={`flex min-h-13 cursor-pointer items-center gap-3.5 rounded-sm px-3 py-2 transition-colors ${focusCls} ${
                        checked ? "bg-navy text-white" : "bg-white text-navy shadow-[inset_0_0_0_1px_#aab5c1] hover:shadow-[inset_0_0_0_2px_var(--color-navy)]"
                      }`}>
                      <input type="radio" name={`${uid}-issue`} value={it.id} checked={checked}
                        onChange={() => setIssueId(it.id)} className="sr-only" />
                      <span className="lever-slot-x" aria-hidden="true"><span className="lever-x" /></span>
                      <span className="flex-1 font-display text-xl leading-tight font-bold">{it.label}</span>
                      {it.level === "danger" && (
                        <span className={`text-sm font-bold ${checked ? "text-red-200" : "text-red-700"}`}>Pavojinga</span>
                      )}
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
              <Link to="/kontaktai#uzklausa" className={backCls}>Iš karto pildyti užklausą</Link>
              <button type="submit" disabled={!issue} className="btn btn-primary disabled:cursor-not-allowed disabled:bg-rail">Toliau</button>
            </div>
          </form>
        )}

        {/* STEP 2 – safe next steps */}
        {step === 2 && issue && (
          <div>
            {heading(issue.label)}

            {issue.level === "danger" && (
              <div role="alert" className="mt-5 flex gap-3 rounded-sm bg-red-700 p-4 text-white">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <p>
                  {emergency}{" "}
                  <a href="tel:112" className="font-bold underline underline-offset-2">112</a>.
                </p>
              </div>
            )}

            <ul className="mt-5 space-y-3">
              {issue.advice.map((a) => (
                <li key={a} className="relative pl-6 before:absolute before:top-[0.7em] before:left-0 before:h-0.5 before:w-3.5 before:bg-amber-dark">{a}</li>
              ))}
            </ul>
            <p className="mt-5 border-t border-rail pt-3 text-sm text-muted">
              Šie patarimai skirti saugiai sulaukti elektriko. Gedimo priežastį jis nustatys atvykęs, patys nieko netaisykite.
            </p>

            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
              <button type="button" onClick={() => setStep(1)} className={backCls}>Pakeisti problemą</button>
              <div className="flex flex-col gap-3 sm:flex-row">
                <PhoneLink className="btn btn-outline text-navy" label="Skambinti" iconClassName="h-4 w-4" />
                <button type="button" onClick={() => setStep(3)} className="btn btn-primary">Aprašyti užklausą</button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3 – a few details, then hand over to the inquiry form */}
        {step === 3 && issue && (
          <form onSubmit={(e) => { e.preventDefault(); goToForm(); }}>
            {heading("Keli trumpi klausimai")}
            <p className="mt-2 text-muted">Visi laukai neprivalomi. Atsakymus perkelsime į užklausos formą, ten juos dar galėsite pakeisti.</p>

            <fieldset className="mt-5">
              <legend className="font-semibold text-navy">Kur reikia darbų?</legend>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {formObjectOptions.map((o) => (
                  <label key={o}
                    className={`flex min-h-12 cursor-pointer items-center justify-center rounded-sm px-2 text-center font-display text-lg leading-tight font-bold transition-colors ${focusCls} ${
                      objektas === o ? "bg-navy text-white" : "bg-white text-navy shadow-[inset_0_0_0_1px_#aab5c1] hover:shadow-[inset_0_0_0_2px_var(--color-navy)]"
                    }`}>
                    <input type="radio" name={`${uid}-obj`} value={o} checked={objektas === o} onChange={() => setObjektas(o)} className="sr-only" />
                    {o}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-4">
              <label htmlFor={`${uid}-city`} className="font-semibold text-navy">Miestas ar rajonas</label>
              <input id={`${uid}-city`} value={miestas} onChange={(e) => setMiestas(e.target.value)} autoComplete="address-level2" className={fieldCls} />
            </div>
            <div className="mt-4">
              <label htmlFor={`${uid}-desc`} className="font-semibold text-navy">Trumpas aprašymas</label>
              <textarea id={`${uid}-desc`} rows={3} maxLength={1000} value={aprasymas} onChange={(e) => setAprasymas(e.target.value)}
                placeholder={issue.hint} className={`${fieldCls} resize-none`} />
              <p className="mt-1.5 text-sm text-muted">Nuotraukas galėsite atsiųsti, kai su jumis susisieksime.</p>
            </div>

            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
              <button type="button" onClick={() => setStep(2)} className={backCls}>Atgal</button>
              <button type="submit" className="btn btn-primary">Pereiti į užklausos formą</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
