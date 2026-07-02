"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  CheckCircle2,
  FileText,
  Mail,
  Phone,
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
      <main className="bg-[linear-gradient(180deg,#f6f9fc_0%,#ffffff_34%)]">
        <section className="mx-auto max-w-[1180px] px-8 pb-20 pt-14 max-sm:px-5 max-sm:pt-9">
          <div>
              <p className="text-[13px] font-extrabold uppercase tracking-[0.18em] text-medical-blue">
                Online Appointment
              </p>
              <h1 className="mt-4 text-[42px] font-extrabold leading-tight text-ink max-sm:text-[32px]">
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

          <form onSubmit={handleSubmit} className="mt-10 space-y-7">
            <FormSection title={content.patientSection} icon={<UserRound size={21} />}>
              <div className="grid grid-cols-2 gap-x-9 gap-y-6 max-md:grid-cols-1">
                <TextField content={content} field="lastName" required />
                <TextField content={content} field="middleName" />
                <TextField content={content} field="firstName" required />
                <SelectField content={content} field="gender" options={content.options.gender} required />
                <SelectField content={content} field="age" options={createAgeOptions(locale)} required />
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
                <TextField content={content} field="phone" type="tel" required />
              </div>

              <div className="mt-7 rounded-xl border border-line bg-section/70 p-5">
                <fieldset>
                  <legend className="text-[15px] font-extrabold text-ink">
                    <RequiredMark />
                    {content.contactPreference}
                  </legend>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <RadioPill
                      active={contactMethod === "email"}
                      label={content.contactOptions.email}
                      icon={<Mail size={16} />}
                      onChange={() => setContactMethod("email")}
                    />
                    <RadioPill
                      active={contactMethod === "phone"}
                      label={content.contactOptions.phone}
                      icon={<Phone size={16} />}
                      onChange={() => setContactMethod("phone")}
                    />
                  </div>
                </fieldset>
                <div className="mt-5 max-w-[420px]">
                  <TextField
                    content={content}
                    field="email"
                    type="email"
                    required={contactMethod === "email"}
                  />
                </div>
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

function readFormValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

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
  useEffect(() => {
    if (summary) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [summary]);

  if (!summary) return null;

  const text = locale === "zh"
    ? {
        title: "信息确认",
        name: "姓名",
        documentNumber: "证件号码",
        department: "预约科室",
        doctor: "预约医生",
        phone: "手机号",
        cancel: "取消",
        confirm: "确认提交",
        close: "关闭信息确认弹窗",
      }
    : {
        title: "Information Confirmation",
        name: "Name",
        documentNumber: "ID Number",
        department: "Department",
        doctor: "Doctor",
        phone: "Phone",
        cancel: "Cancel",
        confirm: "Confirm",
        close: "Close confirmation dialog",
      };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-confirmation-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/55 px-5 py-8 backdrop-blur-sm"
    >
      <div className="w-full max-w-[560px] rounded-2xl bg-white p-7 shadow-[0_28px_70px_rgba(15,23,42,0.28)] max-sm:max-h-[calc(100dvh-48px)] max-sm:overflow-y-auto max-sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 id="appointment-confirmation-title" className="text-[26px] font-extrabold text-ink max-sm:text-[22px]">
            {text.title}
          </h2>
          <button
            type="button"
            aria-label={text.close}
            onClick={onCancel}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-section hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/20"
          >
            <X size={20} />
          </button>
        </div>

        <dl className="mt-7 space-y-4 text-[17px] font-semibold max-sm:text-[15px]">
          <ConfirmationRow label={text.name} value={summary.name} />
          <ConfirmationRow label={text.documentNumber} value={summary.documentNumber} />
          <ConfirmationRow label={text.department} value={summary.department} />
          <ConfirmationRow label={text.doctor} value={summary.doctor} />
          <ConfirmationRow label={text.phone} value={summary.phone} />
        </dl>

        <div className="mt-8 flex justify-center gap-5 max-sm:gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="h-11 min-w-[110px] cursor-pointer rounded-md border border-body/60 bg-white px-6 text-[15px] font-extrabold text-body transition hover:border-ink hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/15"
          >
            {text.cancel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-11 min-w-[120px] cursor-pointer rounded-md bg-medical-blue px-6 text-[15px] font-extrabold text-white shadow-blue-button transition hover:bg-blue-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/20"
          >
            {text.confirm}
          </button>
        </div>
      </div>
    </div>
  );
}

function ConfirmationRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[100px_1fr] gap-3 max-sm:grid-cols-[88px_1fr]">
      <dt className="text-body">{label}：</dt>
      <dd className="min-w-0 break-words text-ink">{value || "-"}</dd>
    </div>
  );
}

function FormSection({
  title,
  icon,
  children,
}: {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}) {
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
  content,
  field,
  type = "text",
  value,
  onValueChange,
  required = false,
}: {
  content: AppointmentContent;
  field: FieldKey;
  type?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  required?: boolean;
}) {
  const id = `appointment-${field}`;

  return (
    <label htmlFor={id} className="block">
      <FieldLabel content={content} field={field} required={required} />
      <input
        id={id}
        name={field}
        type={type}
        value={value}
        onChange={onValueChange ? (event) => onValueChange(event.target.value) : undefined}
        required={required}
        placeholder={content.placeholders[field]}
        className="mt-2 h-12 w-full rounded-lg border border-line bg-white px-4 text-[15px] font-semibold text-ink outline-none transition duration-200 placeholder:text-placeholder hover:border-medical-blue/60 focus:border-medical-blue focus:ring-4 focus:ring-medical-blue/10"
      />
    </label>
  );
}

function SelectField({
  content,
  field,
  options,
  value,
  onValueChange,
  required = false,
}: {
  content: AppointmentContent;
  field: FieldKey;
  options: string[];
  value?: string;
  onValueChange?: (value: string) => void;
  required?: boolean;
}) {
  const id = `appointment-${field}`;
  const normalizedValue = value && options.includes(value) ? value : "";

  return (
    <label htmlFor={id} className="block">
      <FieldLabel content={content} field={field} required={required} />
      <div className="relative mt-2">
        <select
          id={id}
          name={field}
          required={required}
          value={value === undefined ? undefined : normalizedValue}
          defaultValue={value === undefined ? "" : undefined}
          onChange={onValueChange ? (event) => onValueChange(event.target.value) : undefined}
          className="h-12 w-full appearance-none cursor-pointer rounded-lg border border-line bg-white pl-4 pr-14 text-[15px] font-semibold text-ink outline-none transition duration-200 hover:border-medical-blue/60 focus:border-medical-blue focus:ring-4 focus:ring-medical-blue/10"
        >
          <option value="" disabled>
            {content.placeholders[field]}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          size={20}
          strokeWidth={2.2}
          className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-ink"
        />
      </div>
    </label>
  );
}

function TextAreaField({
  content,
  field,
}: {
  content: AppointmentContent;
  field: FieldKey;
}) {
  const id = `appointment-${field}`;

  return (
    <label htmlFor={id} className="block">
      <FieldLabel content={content} field={field} />
      <textarea
        id={id}
        name={field}
        rows={4}
        placeholder={content.placeholders[field]}
        className="mt-2 w-full resize-y rounded-lg border border-line bg-white px-4 py-3 text-[15px] font-semibold leading-[1.65] text-ink outline-none transition duration-200 placeholder:text-placeholder hover:border-medical-blue/60 focus:border-medical-blue focus:ring-4 focus:ring-medical-blue/10"
      />
    </label>
  );
}

function FieldLabel({
  content,
  field,
  required = false,
}: {
  content: AppointmentContent;
  field: FieldKey;
  required?: boolean;
}) {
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

function RadioPill({
  active,
  label,
  icon,
  onChange,
}: {
  active: boolean;
  label: string;
  icon: ReactNode;
  onChange: () => void;
}) {
  return (
    <label
      className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-4 text-[14px] font-extrabold transition duration-200 ${
        active
          ? "border-medical-blue bg-soft-blue text-medical-blue"
          : "border-line bg-white text-body hover:border-medical-blue/60"
      }`}
    >
      <input
        type="radio"
        name="contactPreference"
        checked={active}
        onChange={onChange}
        className="sr-only"
      />
      {icon}
      <span>{label}</span>
    </label>
  );
}

function createAgeOptions(locale: Locale) {
  return Array.from({ length: 101 }, (_, index) =>
    locale === "zh" ? `${index}岁` : `${index}`
  );
}
