"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  CheckCircle2,
  FileText,
  UserRound,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import { appointmentContent, type AppointmentContent } from "@/content/appointment";
import { homeContent, type Locale } from "@/content/home";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";

type AppointmentFormPageProps = {
  locale: Locale;
};

type FieldKey = keyof AppointmentContent["fields"];

type AppointmentSummary = {
  name: string;
  documentNumber: string;
  department: string;
  doctor: string;
  phone: string;
};

export function AppointmentFormPage({ locale }: AppointmentFormPageProps) {
  const chrome = homeContent[locale];
  const content = appointmentContent[locale];
  const [prefillDepartment, setPrefillDepartment] = useState("");
  const [prefillDoctor, setPrefillDoctor] = useState("");
  const [contactMethod, setContactMethod] = useState<"email" | "phone">("email");
  const [submitted, setSubmitted] = useState(false);
  const [confirmation, setConfirmation] = useState<AppointmentSummary | null>(null);
  const [paymentType, setPaymentType] = useState("");
  const [gender, setGender] = useState("");
  const [wasValidated, setWasValidated] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      setPrefillDepartment(params.get("department")?.trim() || "");
      setPrefillDoctor(params.get("doctor")?.trim() || "");
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setWasValidated(true);

    if (!event.currentTarget.checkValidity()) return;

    const formData = new FormData(event.currentTarget);
    const lastName = readFormValue(formData, "lastName");
    const firstName = readFormValue(formData, "firstName");

    setSubmitted(false);
    setConfirmation({
      name: `${lastName}${firstName}`,
      documentNumber: readFormValue(formData, "documentNumber"),
      department: readFormValue(formData, "department"),
      doctor: readFormValue(formData, "doctor"),
      phone: readFormValue(formData, "phone"),
    });
  };

  const handleConfirmSubmit = () => {
    setConfirmation(null);
    setSubmitted(true);
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  };

  return (
    <div className="min-h-screen bg-white text-ink" lang={chrome.lang}>
      <SiteHeader
        content={chrome}
        locale={locale}
        alternateHref={`/${chrome.otherLocale}/appointment/online`}
      />
      <main className="mt-[-64px] bg-[linear-gradient(180deg,#eaf5ff_0%,#ffffff_100%)]">
        <section className="mx-auto max-w-[1180px] px-8 pb-20 pt-28 max-sm:px-5 max-sm:pt-24">
          <div>
              <h1 className="text-[42px] font-extrabold leading-tight text-ink max-sm:text-[32px]">
                {content.onlineMethod.title}
              </h1>
              <p className="mt-5 max-w-[760px] text-[17px] font-semibold leading-[1.8] text-muted max-sm:text-[15px]">
                {content.onlineMethod.desc}
              </p>
          </div>

          {submitted ? (
            <div
              role="status"
              className="mt-10 rounded-2xl border border-[#b8e5c7] bg-[#f0fbf4] p-6 text-[#166534] shadow-subtle"
            >
              <div className="flex items-start gap-4">
                <CheckCircle2 size={26} className="mt-0.5 shrink-0" />
                <div>
                  <h2 className="text-[20px] font-extrabold">{content.successTitle}</h2>
                  <p className="mt-2 text-[15px] font-semibold leading-[1.7]">{content.successBody}</p>
                </div>
              </div>
            </div>
          ) : null}

          <form ref={formRef} noValidate onSubmit={handleSubmit} data-validated={wasValidated || undefined} className="group/form mt-10 space-y-7">
            <FormSection title={content.patientSection} icon={<UserRound size={21} />}>
              {/* Row 1: name fields (left) + gender & age (right) — aligned with 2-col grid below */}
              <div className="grid grid-cols-2 gap-x-9 gap-y-6 max-md:grid-cols-1">
                <div className="grid grid-cols-3 gap-x-4">
                  <TextField content={content} field="firstName" required />
                  <TextField content={content} field="middleName" />
                  <TextField content={content} field="lastName" required />
                </div>
                <div className="grid grid-cols-[auto_1fr] items-end gap-x-6">
                  <GenderRadioField content={content} value={gender} onChange={setGender} />
                  <SelectField content={content} field="age" options={createAgeOptions(locale)} required />
                </div>
              </div>
              {/* Row 2–4: 2-column pairs */}
              <div className="mt-6 grid grid-cols-2 gap-x-9 gap-y-6 max-md:grid-cols-1">
                <SelectField
                  content={content}
                  field="documentType"
                  options={content.options.documentType}
                  required
                />
                <TextField content={content} field="documentNumber" required />
                <SelectField
                  content={content}
                  field="nationality"
                  options={content.options.nationality}
                  required
                />
                <SelectField
                  content={content}
                  field="paymentType"
                  options={content.options.paymentType}
                  value={paymentType}
                  onValueChange={setPaymentType}
                  required
                />
                {(paymentType === "商保" || paymentType === "Insurance") && (
                  <TextField content={content} field="insuranceNumber" required />
                )}
                <SelectField content={content} field="inChina" options={content.options.inChina} required />
                <PhoneField content={content} />
              </div>

              {/* Contact preference */}
              <div className="mt-7">
                <fieldset>
                  <legend className="text-[15px] font-extrabold text-ink">
                    <RequiredMark />
                    {content.contactPreference}
                  </legend>
                  <div className="mt-3 flex items-center gap-6">
                    <InlineRadio
                      name="contactPref"
                      active={contactMethod === "email"}
                      label={content.contactOptions.email}
                      onChange={() => setContactMethod("email")}
                    />
                    <InlineRadio
                      name="contactPref"
                      active={contactMethod === "phone"}
                      label={content.contactOptions.phone}
                      onChange={() => setContactMethod("phone")}
                    />
                  </div>
                </fieldset>
              </div>

              {/* Contact field + Captcha row */}
              <div className="mt-6 grid grid-cols-2 gap-x-9 gap-y-6 max-md:grid-cols-1">
                {contactMethod === "email" ? (
                  <TextField
                    content={content}
                    field="email"
                    type="email"
                    required
                  />
                ) : (
                  <PhoneField content={content} fieldName="contactPhone" />
                )}
                <CaptchaField locale={locale} />
              </div>

              {/* Verification code row */}
              <div className="mt-6 grid grid-cols-2 gap-x-9 gap-y-6 max-md:grid-cols-1">
                <VerificationCodeField locale={locale} />
              </div>
            </FormSection>

            <FormSection title={content.appointmentSection} icon={<CalendarDays size={21} />}>
              <div className="grid grid-cols-2 gap-x-9 gap-y-6 max-md:grid-cols-1">
                <SelectField
                  content={content}
                  field="department"
                  options={content.options.department}
                  value={prefillDepartment}
                  onValueChange={setPrefillDepartment}
                  required
                />
                <TextField
                  content={content}
                  field="doctor"
                  value={prefillDoctor}
                  onValueChange={setPrefillDoctor}
                  required
                />
                <TextField content={content} field="date" type="date" required />
                <SelectField content={content} field="time" options={content.options.time} required />
              </div>
              <div className="mt-6">
                <TextAreaField content={content} field="remarks" />
              </div>
            </FormSection>

            <div className="flex justify-center pt-2">
              <button
                type="submit"
                className="flex h-14 min-w-[210px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-medical-blue px-10 text-[17px] font-extrabold text-white shadow-blue-button transition duration-300 hover:bg-blue-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/25"
              >
                <FileText size={19} />
                {content.submit}
              </button>
            </div>
          </form>
        </section>
      </main>
      <ConfirmationDialog
        locale={locale}
        summary={confirmation}
        onCancel={() => setConfirmation(null)}
        onConfirm={handleConfirmSubmit}
      />
      <SiteFooter content={chrome} locale={locale} />
    </div>
  );
}

const CAPTCHA_CODE = "HCK3";

function readFormValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/* ───── Confirmation Dialog ───── */

function ConfirmationDialog({
  locale,
  summary,
  onCancel,
  onConfirm,
}: {
  locale: Locale;
  summary: AppointmentSummary | null;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  if (!summary) return null;

  const text = locale === "zh"
    ? { title: "信息确认", name: "姓名", documentNumber: "证件号码", department: "预约科室", doctor: "预约医生", phone: "手机号", cancel: "取消", confirm: "确认提交", close: "关闭信息确认弹窗" }
    : { title: "Information Confirmation", name: "Name", documentNumber: "ID Number", department: "Department", doctor: "Doctor", phone: "Phone", cancel: "Cancel", confirm: "Confirm", close: "Close confirmation dialog" };

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="appointment-confirmation-title" className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 px-5 py-8 backdrop-blur-sm">
      <div className="w-full max-w-[560px] rounded-2xl bg-white p-7 shadow-[0_28px_70px_rgba(15,23,42,0.28)] max-sm:max-h-[calc(100dvh-48px)] max-sm:overflow-y-auto max-sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id="appointment-confirmation-title" className="text-[26px] font-extrabold text-ink max-sm:text-[22px]">{text.title}</h2>
          <button type="button" aria-label={text.close} onClick={onCancel} className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-section hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/20">
            <X size={20} />
          </button>
        </div>
        <dl className="mt-7 space-y-4 text-[17px] font-semibold max-sm:text-[15px]">
          <ConfirmRow label={text.name} value={summary.name} />
          <ConfirmRow label={text.documentNumber} value={summary.documentNumber} />
          <ConfirmRow label={text.department} value={summary.department} />
          <ConfirmRow label={text.doctor} value={summary.doctor} />
          <ConfirmRow label={text.phone} value={summary.phone} />
        </dl>
        <div className="mt-8 flex justify-center gap-5 max-sm:gap-3">
          <button type="button" onClick={onCancel} className="h-11 min-w-[110px] cursor-pointer rounded-md border border-body/60 bg-white px-6 text-[15px] font-extrabold text-body transition hover:border-ink hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/15">{text.cancel}</button>
          <button type="button" onClick={onConfirm} className="h-11 min-w-[120px] cursor-pointer rounded-md bg-medical-blue px-6 text-[15px] font-extrabold text-white shadow-blue-button transition hover:bg-blue-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/20">{text.confirm}</button>
        </div>
      </div>
    </div>
  );
}

function ConfirmRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[100px_1fr] gap-3 max-sm:grid-cols-[88px_1fr]">
      <dt className="text-body">{label}：</dt>
      <dd className="min-w-0 break-words text-ink">{value || "-"}</dd>
    </div>
  );
}

/* ───── Form Components ───── */

function FormSection({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-white p-8 shadow-subtle max-sm:p-5">
      <div className="mb-7 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-soft-blue text-medical-blue">
          {icon}
        </span>
        <h2 className="text-[22px] font-extrabold text-ink max-sm:text-[19px]">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function TextField({
  content, field, type = "text", value, onValueChange, required = false,
}: {
  content: AppointmentContent; field: FieldKey; type?: string; value?: string; onValueChange?: (v: string) => void; required?: boolean;
}) {
  const id = `appointment-${field}`;
  return (
    <label htmlFor={id} className="block">
      <FieldLabel content={content} field={field} required={required} />
      <input
        id={id} name={field} type={type} value={value}
        onChange={onValueChange ? (e) => onValueChange(e.target.value) : undefined}
        required={required} placeholder={content.placeholders[field]}
        className="mt-2 h-12 w-full rounded-lg border border-line bg-white px-4 text-[15px] font-normal text-ink outline-none transition duration-200 placeholder:text-placeholder hover:border-medical-blue/60 focus:border-medical-blue focus:ring-4 focus:ring-medical-blue/10"
      />
      {required && <span className="field-error mt-1 hidden text-[12px] text-[#ef4444]">不能为空</span>}
    </label>
  );
}

function SelectField({
  content, field, options, value, onValueChange, required = false,
}: {
  content: AppointmentContent; field: FieldKey; options: string[]; value?: string; onValueChange?: (v: string) => void; required?: boolean;
}) {
  const id = `appointment-${field}`;
  const normalizedValue = value && options.includes(value) ? value : "";
  return (
    <label htmlFor={id} className="block">
      <FieldLabel content={content} field={field} required={required} />
      <div className="field-error-wrapper relative mt-2">
        <select
          id={id} name={field} required={required}
          value={value === undefined ? undefined : normalizedValue}
          defaultValue={value === undefined ? "" : undefined}
          onChange={onValueChange ? (e) => onValueChange(e.target.value) : undefined}
          className="h-12 w-full appearance-none cursor-pointer rounded-lg border border-line bg-white pl-4 pr-14 text-[15px] font-normal text-ink outline-none transition duration-200 hover:border-medical-blue/60 focus:border-medical-blue focus:ring-4 focus:ring-medical-blue/10"
        >
          <option value="" disabled>{content.placeholders[field]}</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <ChevronDown size={20} strokeWidth={2.2} className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-ink" />
        {required && <span className="field-error mt-1 hidden text-[12px] text-[#ef4444]">不能为空</span>}
      </div>
    </label>
  );
}

function GenderRadioField({ content, value, onChange }: { content: AppointmentContent; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <FieldLabel content={content} field="gender" required />
      <div className="mt-2 flex h-12 items-center gap-5">
        {content.options.gender.map((opt) => (
          <InlineRadio key={opt} name="gender" active={value === opt} label={opt} onChange={() => onChange(opt)} />
        ))}
      </div>
    </div>
  );
}

function PhoneField({ content, fieldName = "phone" }: { content: AppointmentContent; fieldName?: string }) {
  const field: FieldKey = fieldName === "phone" ? "phone" : "phone";
  return (
    <label className="block">
      <FieldLabel content={content} field={field} required />
      <div className="mt-2 flex gap-2">
        <span className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg border border-line bg-section text-[15px] font-normal text-ink">+86</span>
        <input name={fieldName} type="tel" required placeholder={content.placeholders.phone} className="h-12 min-w-0 flex-1 rounded-lg border border-line bg-white px-4 text-[15px] font-normal text-ink outline-none transition duration-200 placeholder:text-placeholder hover:border-medical-blue/60 focus:border-medical-blue focus:ring-4 focus:ring-medical-blue/10" />
        <span className="field-error mt-1 hidden text-[12px] text-[#ef4444]">不能为空</span>
      </div>
    </label>
  );
}

function CaptchaField({ locale }: { locale: Locale }) {
  const label = locale === "zh" ? "图形验证码" : "Image Code";
  const placeholder = locale === "zh" ? "请输入图形验证码" : "Enter image code";
  return (
    <div>
      <span className="text-[15px] font-extrabold text-ink"><RequiredMark />{label}</span>
      <div className="mt-2 flex gap-3">
        <input name="captcha" required placeholder={placeholder} className="h-12 min-w-0 flex-1 rounded-lg border border-line bg-white px-4 text-[15px] font-normal text-ink outline-none transition duration-200 placeholder:text-placeholder hover:border-medical-blue/60 focus:border-medical-blue focus:ring-4 focus:ring-medical-blue/10" />
        <span className="field-error mt-1 hidden text-[12px] text-[#ef4444]">不能为空</span>
        <div aria-label={`${label}: ${CAPTCHA_CODE}`} className="flex h-12 w-[100px] shrink-0 select-none items-center justify-center overflow-hidden rounded-lg border border-line bg-[linear-gradient(135deg,#d9f4db_0%,#f7fbff_45%,#cfe8ff_100%)] font-mono text-[22px] font-black italic tracking-[0.15em] text-[#5b6f9d]">
          <span className="-rotate-3">{CAPTCHA_CODE.slice(0, 2)}</span>
          <span className="rotate-4">{CAPTCHA_CODE.slice(2)}</span>
        </div>
      </div>
    </div>
  );
}

function VerificationCodeField({ locale }: { locale: Locale }) {
  const label = locale === "zh" ? "验证码" : "Verification Code";
  const placeholder = locale === "zh" ? "请输入验证码" : "Enter code";
  const getCodeText = locale === "zh" ? "获取验证码" : "Get Code";
  return (
    <div>
      <span className="text-[15px] font-extrabold text-ink"><RequiredMark />{label}</span>
      <div className="mt-2 flex items-center gap-4">
        <input name="smsCode" required placeholder={placeholder} className="h-12 min-w-0 flex-1 rounded-lg border border-line bg-white px-4 text-[15px] font-normal text-ink outline-none transition duration-200 placeholder:text-placeholder hover:border-medical-blue/60 focus:border-medical-blue focus:ring-4 focus:ring-medical-blue/10" />
        <span className="field-error mt-1 hidden text-[12px] text-[#ef4444]">不能为空</span>
        <button type="button" className="shrink-0 cursor-pointer text-[15px] font-extrabold text-medical-blue transition hover:text-blue-dark">{getCodeText}</button>
      </div>
    </div>
  );
}

function InlineRadio({ name, active, label, onChange }: { name: string; active: boolean; label: string; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-[14px] font-semibold text-ink">
      <span className={`flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 transition ${active ? "border-medical-blue" : "border-[#c0c6ce]"}`}>
        {active ? <span className="h-2.5 w-2.5 rounded-full bg-medical-blue" /> : null}
      </span>
      <input type="radio" name={name} checked={active} onChange={onChange} className="sr-only" />
      {label}
    </label>
  );
}

function TextAreaField({ content, field }: { content: AppointmentContent; field: FieldKey }) {
  const id = `appointment-${field}`;
  return (
    <label htmlFor={id} className="block">
      <FieldLabel content={content} field={field} />
      <textarea id={id} name={field} rows={4} placeholder={content.placeholders[field]} className="mt-2 w-full resize-y rounded-lg border border-line bg-white px-4 py-3 text-[15px] font-normal leading-[1.65] text-ink outline-none transition duration-200 placeholder:text-placeholder hover:border-medical-blue/60 focus:border-medical-blue focus:ring-4 focus:ring-medical-blue/10" />
    </label>
  );
}

function FieldLabel({ content, field, required = false }: { content: AppointmentContent; field: FieldKey; required?: boolean }) {
  return (
    <span className="text-[15px] font-extrabold text-ink">
      {required ? <RequiredMark /> : null}
      {content.fields[field]}
    </span>
  );
}

function RequiredMark() {
  return <span className="mr-1 text-[#dc2626]">*</span>;
}

function createAgeOptions(locale: Locale) {
  return Array.from({ length: 101 }, (_, index) => locale === "zh" ? `${index}岁` : `${index}`);
}
