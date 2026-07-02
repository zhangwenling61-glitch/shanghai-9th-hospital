"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { homeContent, type Locale } from "@/content/home";
import { BlueRule, SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { GsapButton } from "@/components/motion/GsapHover";

type PaymentPageProps = {
  locale: Locale;
};

const paymentContent = {
  zh: {
    eyebrow: "就诊指南",
    title: "上海第九人民医院国际医疗部支付方式指南",
    intro:
      "为更好地服务海内外患者，上海第九人民医院国际医疗部提供高效便捷的结算服务。目前我院国际医疗部仅支持自费结算和商业保险直付两种支付模式，暂不支持其他医保统筹支付。以下为具体说明：",

    // 一、商业保险直付结算流程及注意事项
    sec1Title: "一、商业保险直付结算流程及注意事项",
    sec1TargetLabel: "适用人群：",
    sec1TargetVal: "与我院合作商业保险公司的被保险人（需提前确认保险覆盖范围）。",
    sec1FlowLabel: "结算流程：",
    sec1FlowSteps: [
      {
        label: "1.确认保险资格：",
        text: "就诊前联系保险公司，确认保单是否包含“直付服务”及指定合作医疗机构是否为上海九院国际医疗部。",
      },
      {
        label: "2.就诊登记：",
        text: "持有效保险卡/保单及身份证明至国际医疗部前台登记，签署《商保直付授权书》。",
      },
      {
        label: "3.直接结算：",
        text: "诊疗结束后，医院将费用清单提交保险公司审核，患者无需现场支付（超出保额部分需自费补足）。",
      },
    ],
    sec1NotesLabel: "注意事项：",
    sec1Notes: [
      "部分项目（如非保险覆盖的药品、高端耗材等）可能需患者自费，请提前与保险公司确认细则。",
      "就诊时需提供保单原件/电子凭证、身份证/护照等材料，确保信息真实有效。",
      "保险直付需在保单有效期内完成，逾期可能影响结算。",
      "若保险公司要求补充材料，请配合及时提交，以免延误后续理赔。",
    ],

    // 二、自费结算方式说明
    sec2Title: "二、自费结算方式说明",
    sec2TargetLabel: "适用人群：",
    sec2TargetVal: "所有选择自费支付的患者。",
    sec2ChannelLabel: "支付渠道：",
    sec2ChannelOnline: "1. 线上支付（仅限微信）：通过医院官方公众号平台完成费用缴纳。",
    sec2ChannelOfflineLabel: "2. 线下支付：",
    sec2ChannelOfflineSteps: [
      { label: "扫码支付：", text: "支持支付宝、微信、云闪付。" },
      {
        label: "POS机刷卡：",
        text: "支持境内银行卡（储蓄卡/信用卡）及部分境外银行卡（需确认发卡行与银联合作状态）。",
      },
      { label: "现金支付：", text: "仅支持人民币现金收款服务。" },
    ],
    sec2ImportantLabel: "重要提示：",
    sec2ImportantNotes: [
      {
        label: "仅支持人民币结算：",
        text: "外币需提前兑换为人民币，或使用支持银联通道的境外卡（交易按实时汇率结算）。",
      },
      {
        label: "境外卡使用：",
        text: "Visa/Mastercard等境外卡能否成功支付，取决于发卡行与银联的合作关系，建议就诊前咨询银行确认。",
      },
      {
        label: "发票开具：",
        text: "缴费后凭支付凭证至收费窗口领取正规医疗发票。",
      },
    ],

    // 温馨提示
    tipsTitle: "温馨提示",
    tipsContent:
      "为保障就诊流程顺畅，建议患者提前确认支付方式并准备相关材料。如有疑问，可通过医院官网或服务热线咨询详细信息。感谢您对上海九院国际医疗部的信任与支持！",
    footerClosing: "高效服务，安心诊疗——上海第九人民医院国际医疗部为您的健康护航！",

    btnAppointment: "立即预约就诊",
    btnPartners: "查看商保合作伙伴",
  },
  en: {
    eyebrow: "Patient Guide",
    title: "Payment Guide of IMC, Shanghai Ninth People's Hospital",
    intro:
      "To better serve domestic and international patients, the International Medical Center of Shanghai Ninth People's Hospital provides efficient and convenient billing services. Currently, our center only supports self-pay and commercial insurance direct billing. Public insurance is not accepted. Below is the detailed guide:",

    // I. Commercial Insurance Direct Billing Process & Important Notes
    sec1Title: "I. Commercial Insurance Direct Billing Process & Important Notes",
    sec1TargetLabel: "Eligible Patients: ",
    sec1TargetVal: "Policyholders of partnered commercial insurance companies (coverage must be confirmed in advance).",
    sec1FlowLabel: "Billing Process: ",
    sec1FlowSteps: [
      {
        label: "1. Verify Insurance Eligibility: ",
        text: 'Contact your insurer before your visit to confirm whether your policy includes "direct billing" and that Shanghai Ninth Hospital International Medical Center is a designated provider.',
      },
      {
        label: "2. Registration: ",
        text: "Present your valid insurance card/policy and ID at the reception desk to register and sign the Direct Billing Authorization Form.",
      },
      {
        label: "3. Direct Settlement: ",
        text: "After treatment, the hospital submits the itemized bill to your insurer for review. No on-site payment is required for covered items (amounts exceeding coverage must be paid out-of-pocket).",
      },
    ],
    sec1NotesLabel: "Important Notes: ",
    sec1Notes: [
      "Certain items (e.g., non-covered medications, premium consumables) may require out-of-pocket payment. Please confirm details with your insurer in advance.",
      "Original policy/e-certificate and valid ID (passport/ID card) must be presented during registration.",
      "Direct billing must be completed within the policy's validity period. Expired policies may affect settlement.",
      "If your insurer requests supplementary documents, please submit them promptly to avoid claims processing delays.",
    ],

    // II. Self-Pay Settlement Options
    sec2Title: "II. Self-Pay Settlement Options",
    sec2TargetLabel: "Eligible Patients: ",
    sec2TargetVal: "All patients choosing to pay out-of-pocket.",
    sec2ChannelLabel: "Payment Channels: ",
    sec2ChannelOnline: "1. Online Payment (WeChat Only): Complete payment through the hospital's official WeChat public account platform.",
    sec2ChannelOfflineLabel: "2. On-site Payment: ",
    sec2ChannelOfflineSteps: [
      { label: "QR Code Payment: ", text: "Supports Alipay, WeChat Pay, and UnionPay QuickPass." },
      {
        label: "POS Card Payment: ",
        text: "Supports domestic bank cards (debit/credit) and select international cards (subject to UnionPay partnership status).",
      },
      { label: "Cash Payment: ", text: "Only Chinese Yuan (RMB) cash is accepted." },
    ],
    sec2ImportantLabel: "Important Reminders: ",
    sec2ImportantNotes: [
      {
        label: "RMB Settlement Only: ",
        text: "Foreign currency must be exchanged to RMB beforehand, or use a UnionPay-enabled international card (transactions settled at real-time exchange rates).",
      },
      {
        label: "International Cards: ",
        text: "Whether Visa/Mastercard cards can process payments depends on the card issuer's partnership with UnionPay. We recommend confirming with your bank before your visit.",
      },
      {
        label: "Invoice Issuance: ",
        text: "After payment, present your receipt at the billing counter to obtain an official medical invoice.",
      },
    ],

    // Friendly Reminder
    tipsTitle: "Friendly Reminder",
    tipsContent:
      "To ensure a smooth visit, we recommend patients confirm their payment method and prepare relevant documents in advance. For any questions, please contact us via our hospital website or service hotline. Thank you for your trust in Shanghai Ninth People's Hospital International Medical Center!",
    footerClosing: "Efficient Service, Peace of Mind — Shanghai Ninth People's Hospital International Medical Center is here for your health!",

    btnAppointment: "Book an Appointment",
    btnPartners: "View Insurance Partners",
  },
};

export function PaymentPage({ locale }: PaymentPageProps) {
  const chrome = homeContent[locale];
  const t = paymentContent[locale];
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reveal-item",
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      className="min-h-screen bg-[#f6f9fc] text-ink"
      lang={chrome.lang}
      ref={containerRef}
    >
      <SiteHeader
        content={chrome}
        locale={locale}
        alternateHref={`/${chrome.otherLocale}/insurance/payment`}
      />

      <main className="mx-auto max-w-[960px] px-8 py-16 max-sm:px-4 max-sm:py-8">
        
        {/* Document Shell */}
        <article className="reveal-item rounded-3xl border border-line bg-white px-12 py-16 shadow-subtle max-sm:px-6 max-sm:py-10">
          
          {/* Header Title */}
          <header className="text-center mb-12">
            <h1 className="text-[30px] font-extrabold leading-tight text-blue-dark max-sm:text-[22px]">
              {t.title}
            </h1>
            <div className="mt-6 flex justify-center">
              <BlueRule />
            </div>
          </header>

          {/* Intro statement */}
          <p className="text-[15px] font-medium leading-[1.8] text-body mb-10">
            {t.intro}
          </p>

          <div className="space-y-12">
            
            {/* Section 1: Commercial Insurance */}
            <section className="space-y-6">
              <h2 className="text-[20px] font-extrabold text-blue-dark border-b border-line pb-3 max-sm:text-[17px]">
                {t.sec1Title}
              </h2>
              
              <div className="space-y-4 pl-4 max-sm:pl-0 text-[14px] leading-[1.8]">
                {/* 适用人群 */}
                <p className="text-body">
                  <span className="font-bold text-ink">{t.sec1TargetLabel}</span>
                  {t.sec1TargetVal}
                </p>

                {/* 结算流程 */}
                <div className="space-y-3">
                  <h3 className="font-bold text-ink">{t.sec1FlowLabel}</h3>
                  <div className="space-y-2 pl-4">
                    {t.sec1FlowSteps.map((step, idx) => (
                      <p key={idx} className="text-body">
                        <span className="font-bold text-ink">{step.label}</span>
                        {step.text}
                      </p>
                    ))}
                  </div>
                </div>

                {/* 注意事项 */}
                <div className="space-y-3 pt-2">
                  <h3 className="font-bold text-ink">{t.sec1NotesLabel}</h3>
                  <ol className="list-decimal pl-8 space-y-2 text-body">
                    {t.sec1Notes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>

            {/* Section 2: Self-Pay */}
            <section className="space-y-6">
              <h2 className="text-[20px] font-extrabold text-blue-dark border-b border-line pb-3 max-sm:text-[17px]">
                {t.sec2Title}
              </h2>
              
              <div className="space-y-4 pl-4 max-sm:pl-0 text-[14px] leading-[1.8]">
                {/* 适用人群 */}
                <p className="text-body">
                  <span className="font-bold text-ink">{t.sec2TargetLabel}</span>
                  {t.sec2TargetVal}
                </p>

                {/* 支付渠道 */}
                <div className="space-y-3">
                  <h3 className="font-bold text-ink">{t.sec2ChannelLabel}</h3>
                  <div className="space-y-2 pl-4">
                    <p className="text-body">{t.sec2ChannelOnline}</p>
                    <div className="space-y-1">
                      <p className="text-body font-bold text-ink">{t.sec2ChannelOfflineLabel}</p>
                      <div className="pl-4 space-y-1 text-body">
                        {t.sec2ChannelOfflineSteps.map((step, idx) => (
                          <p key={idx}>
                            <span className="font-bold text-ink">{step.label}</span>
                            {step.text}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 重要提示 */}
                <div className="space-y-3 pt-2">
                  <h3 className="font-bold text-red-600">{t.sec2ImportantLabel}</h3>
                  <div className="space-y-2 pl-4">
                    {t.sec2ImportantNotes.map((note, idx) => (
                      <p key={idx} className="text-body">
                        <span className="font-bold text-ink">{note.label}</span>
                        {note.text}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Section 3: Warm Tips */}
            <section className="rounded-2xl bg-soft-blue/40 border border-medical-blue/10 p-6 space-y-4">
              <h2 className="text-[16px] font-extrabold text-blue-dark flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-medical-blue" />
                {t.tipsTitle}
              </h2>
              <p className="text-[14px] font-medium leading-[1.8] text-body pl-3">
                {t.tipsContent}
              </p>
            </section>



          </div>
        </article>



      </main>

      <SiteFooter content={chrome} locale={locale} />
    </div>
  );
}
