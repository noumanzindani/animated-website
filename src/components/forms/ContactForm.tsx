// Form controls use border-subtle (5.2:1), not border-line: WCAG 1.4.11 needs 3:1 for input boundaries.
"use client";

import { startTransition, useActionState, useEffect, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CircleCheck, LoaderCircle } from "lucide-react";
import { submitContact } from "@/lib/contact-actions";
import {
  CONTACT_COUNTRIES,
  contactSchema,
  type ContactTopic,
  type ContactField,
  type ContactInput,
  type ContactState,
} from "@/lib/validation/contact";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { Turnstile } from "./Turnstile";

const initialState: ContactState = { status: "idle" };

const fieldClass =
  "mt-3 w-full border-0 border-b border-subtle bg-transparent px-0 py-3 text-lg text-foreground placeholder:text-subtle/70 " +
  "transition-colors focus:border-accent focus:shadow-[0_1px_0_0_var(--accent)] focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-[#9b3b2f]";

/**
 * Progressive enhancement: the <form> posts to the server action natively
 * without JS. With JS, React Hook Form validates instantly on the client
 * first, then submits the same FormData through the action.
 */
type FormText = Dictionary["form"];

/** Strings arrive from the server page (only the form slice of the dictionary ships to the browser). */
/**
 * `delivers`: Brevo is configured, so messages really go out (src/lib/brevo.ts).
 * `turnstileKey`: Cloudflare Turnstile's site key, when the bot check is set up (src/lib/turnstile.ts).
 */
export function ContactForm({
  locale,
  t,
  topics,
  delivers,
  turnstileKey,
}: {
  locale: Locale;
  t: FormText;
  topics: ContactTopic[];
  delivers: boolean;
  turnstileKey?: string;
}) {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema(t.errors, topics)),
    mode: "onTouched",
    defaultValues: { topic: topics[0], country: "", consent: false },
  });
  const topic = useWatch({ control, name: "topic" });

  const serverErrors = state.status === "error" ? state.fieldErrors : {};
  // Without JS the form is re-rendered by the server after each submit: refill it.
  const prev = state.status === "error" || state.status === "failed" || state.status === "limited" ? state.values : undefined;
  const errorFor = (field: ContactField) => errors[field]?.message ?? serverErrors[field]?.[0];

  if (state.status === "validated") return <SubmittedMessage title={t.doneTitle} body={t.doneBody} />;
  if (state.status === "sent")
    return (
      <SubmittedMessage
        title={state.confirm ? t.confirmTitle : t.sentTitle}
        body={[state.confirm ? t.confirmBody : state.topic === "notify" ? t.sentNotify : t.sentBody]}
      />
    );

  // RHF passes the submit event; read the form from it (no ref needed).
  const onValid = (_values: ContactInput, event?: React.BaseSyntheticEvent) => {
    const data = new FormData(event?.target as HTMLFormElement);
    startTransition(() => formAction(data));
  };

  return (
    <form action={formAction} onSubmit={handleSubmit(onValid)} noValidate className="space-y-10">
      {/* Honeypot (spam trap). Hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -start-[9999px] size-px overflow-hidden">
        <label>
          {t.honeypot} <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {/* The server answers validation errors in this language (also without JS). */}
      <input type="hidden" name="locale" value={locale} />

      <div className="grid gap-10 sm:grid-cols-2">
        <Field label={t.name} id="name" error={errorFor("name")}>
          <input id="name" type="text" autoComplete="name" className={fieldClass} defaultValue={prev?.name} {...aria("name", errorFor("name"))} {...register("name")} />
        </Field>
        <Field label={t.email} id="email" error={errorFor("email")}>
          <input id="email" type="email" autoComplete="email" className={fieldClass} defaultValue={prev?.email} {...aria("email", errorFor("email"))} {...register("email")} />
        </Field>
      </div>

      <fieldset>
        <legend className="text-eyebrow uppercase text-subtle">{t.topic}</legend>
        <div className="mt-5 flex flex-wrap gap-3">
          {topics.map((topic) => (
            <label key={topic} className="cursor-pointer">
              <input
                type="radio"
                value={topic}
                // Server-rendered default, so the form is valid without JS too.
                defaultChecked={(prev?.topic || topics[0]) === topic}
                className="peer sr-only"
                {...register("topic")}
              />
              <span className="inline-flex rounded-full border border-subtle px-5 py-2.5 text-sm transition-colors peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent hover:border-foreground">
                {t.topics[topic]}
              </span>
            </label>
          ))}
        </div>
        {errorFor("topic") && <ErrorText id="topic-error">{errorFor("topic")}</ErrorText>}
      </fieldset>

      <Field label={t.country} id="country" error={errorFor("country")} hint={topic !== "notify" ? t.countryOptional : undefined}>
        <select id="country" className={cn(fieldClass, "cursor-pointer")} defaultValue={prev?.country ?? ""} {...aria("country", errorFor("country"))} {...register("country")}>
          <option value="">{t.countryChoose}</option>
          {CONTACT_COUNTRIES.map((c) => (
            <option key={c} value={c}>
              {t.countries[c]}
            </option>
          ))}
        </select>
      </Field>

      <Field label={t.message} id="message" error={errorFor("message")} hint={topic === "notify" ? t.messageOptional : undefined}>
        <textarea id="message" rows={5} className={cn(fieldClass, "resize-y")} defaultValue={prev?.message} {...aria("message", errorFor("message"))} {...register("message")} />
      </Field>

      <div>
        <label className="flex cursor-pointer items-start gap-4 text-sm text-subtle">
          <input
            type="checkbox"
            className="-mt-0.5 size-6 shrink-0 cursor-pointer accent-[var(--accent)]"
            defaultChecked={prev?.consent}
            {...aria("consent", errorFor("consent"))}
            {...register("consent")}
          />
          <span>{t.consent}</span>
        </label>
        {errorFor("consent") && <ErrorText id="consent-error">{errorFor("consent")}</ErrorText>}
      </div>

      {turnstileKey && <Turnstile siteKey={turnstileKey} locale={locale} resetOn={state} />}

      {(state.status === "failed" || state.status === "limited") && (
        <p role="alert" className="text-sm text-[#9b3b2f] [[data-theme=dark]_&]:text-[#e8a597]">
          {state.status === "failed" ? t.failed : t.limited}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-6 border-t border-line pt-10">
        <button type="submit" disabled={pending} className={buttonClasses("solid", "disabled:opacity-60")}>
          {pending ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : null}
          {pending ? t.pending : t.submit}
          {!pending && <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden />}
        </button>
        {!delivers && <p className="text-xs text-subtle">{t.footnote}</p>}
      </div>
    </form>
  );
}

function aria(field: string, error?: string) {
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${field}-error` : undefined,
  } as const;
}

function Field({ label, id, error, hint, children }: { label: string; id: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-eyebrow uppercase text-subtle">
        {label}
        {hint && <span className="ms-3 normal-case tracking-normal">{hint}</span>}
      </label>
      {children}
      {error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-2 text-sm text-[#9b3b2f] [[data-theme=dark]_&]:text-[#e8a597]">
      {children}
    </p>
  );
}

/**
 * Replaces the form after a valid submission. Focus moves here so keyboard and
 * screen-reader users hear the result and the message scrolls into view (the
 * form it replaces is much taller).
 */
function SubmittedMessage({ title, body }: { title: string; body: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="scroll-mt-32 border-t border-line pt-10 focus:outline-none">
      <CircleCheck className="size-8 text-accent" strokeWidth={1.25} aria-hidden />
      <p className="mt-6 font-display text-display-sm">{title}</p>
      {/* One sentence, or [before, bold, after]. */}
      <p className="mt-4 max-w-md text-subtle">
        {body[0]}
        {body[1] && (
          <>
            {" "}
            <strong className="text-foreground">{body[1]}</strong>
            {body[2]}
          </>
        )}
      </p>
    </div>
  );
}
