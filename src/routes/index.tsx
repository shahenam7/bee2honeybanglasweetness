import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import heroImage from "@/assets/honey-hero.jpg";
import combImage from "@/assets/honeycomb.jpg";
import beekeeperImage from "@/assets/beekeeper.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "bee2honeyBangladesh — ১০ মিলি খাঁটি মধু ১০০ টাকায়" },
      {
        name: "description",
        content:
          "bee2honeyBangladesh থেকে নিন ১০০% খাঁটি অর্গানিক মধু। ১০ মিলি বোতল ১০০ টাকা, ক্যাশ অন ডেলিভারিতে সারা বাংলাদেশে।",
      },
      { property: "og:title", content: "bee2honeyBangladesh — খাঁটি অর্গানিক মধু" },
      {
        property: "og:description",
        content: "১০ মিলি বোতল মাত্র ১০০ টাকা। অর্ডার করুন অনলাইনে, পেমেন্ট ক্যাশ অন ডেলিভারি।",
      },
    ],
  }),
  component: Home,
});

const PRICE_PER_BOTTLE = 100;
const HOTLINE = "01700000000";

const bn = (value: number | string) =>
  String(value).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯".charAt(Number(d)));


type Zone = "dhaka" | "outside";

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Trust />
        <Story />
        <Steps />
        <OrderSection />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-full bg-gradient-honey text-primary-foreground">
            <HexIcon className="size-5" />
          </span>
          <span className="text-lg font-bold text-cocoa">
            bee2honey<span className="text-primary">Bangladesh</span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
          <a href="#why" className="transition-colors hover:text-primary">
            কেন খাঁটি
          </a>
          <a href="#steps" className="transition-colors hover:text-primary">
            অর্ডার পদ্ধতি
          </a>
          <a href="#faq" className="transition-colors hover:text-primary">
            জিজ্ঞাসা
          </a>
        </nav>
        <a
          href="#order"
          className="rounded-full bg-gradient-honey px-5 py-2 text-sm font-semibold text-primary-foreground shadow-soft transition-transform active:scale-95"
        >
          অর্ডার করুন
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="comb-pattern pointer-events-none absolute inset-0 opacity-70" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold tracking-wide text-accent-foreground">
            ১০০% খাঁটি ও অর্গানিক
          </span>
          <h1 className="mt-6 text-4xl leading-tight text-cocoa md:text-6xl">
            প্রকৃতির খাঁটি মধু, <span className="text-gradient-honey">সরাসরি আপনার ঘরে</span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            চিনি, প্রিজারভেটিভ বা কোনো ভেজাল ছাড়া—মৌচাক থেকে সংগ্রহ করা কাঁচা মধু, যত্ন করে
            বোতলজাত করা ছোট ১০ মিলি প্যাকে।
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <div>
              <p className="text-4xl font-bold text-cocoa">৳ {bn(PRICE_PER_BOTTLE)}</p>
              <p className="text-sm text-muted-foreground">প্রতি ১০ মিলি বোতল</p>
            </div>
            <a
              href="#order"
              className="rounded-2xl bg-gradient-honey px-7 py-4 font-semibold text-primary-foreground shadow-warm transition-transform active:scale-95"
            >
              এখনই অর্ডার করুন
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-muted-foreground">
            <span className="flex items-center gap-2">
              <CheckIcon className="size-4 text-primary" /> ক্যাশ অন ডেলিভারি
            </span>
            <span className="flex items-center gap-2">
              <CheckIcon className="size-4 text-primary" /> সারা বাংলাদেশে ডেলিভারি
            </span>
            <span className="flex items-center gap-2">
              <CheckIcon className="size-4 text-primary" /> ভেজাল হলে টাকা ফেরত
            </span>
          </div>
        </div>

        <div className="relative">
          <img
            src={heroImage}
            alt="bee2honeyBangladesh-এর ১০ মিলি কাঁচের বোতলে খাঁটি মধু"
            width={1200}
            height={1408}
            className="w-full rounded-[2rem] object-cover shadow-warm"
          />
          <div className="absolute -bottom-5 left-4 rounded-2xl bg-card px-5 py-4 shadow-warm">
            <p className="text-2xl font-bold text-cocoa">১০ মি.লি.</p>
            <p className="text-xs font-medium tracking-wide text-muted-foreground">
              পকেট সাইজ কাঁচের বোতল
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const trustItems = [
  {
    title: "সম্পূর্ণ প্রাকৃতিক",
    body: "মৌচাক থেকে সরাসরি সংগ্রহ করা কাঁচা মধু—কোনো চিনি বা কেমিক্যাল নেই।",
  },
  {
    title: "যত্নে বোতলজাত",
    body: "ছোট ব্যাচে হাতে বোতলজাত, তাই স্বাদ ও ঘ্রাণ অটুট থাকে।",
  },
  {
    title: "সাশ্রয়ী দামে",
    body: "মাত্র ১০০ টাকায় ১০ মিলি—প্রথমবার পরখ করে দেখার জন্য উপযুক্ত।",
  },
];

function Trust() {
  return (
    <section id="why" className="border-y border-border bg-secondary/40 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-center text-3xl text-cocoa md:text-4xl">কেন আমাদের মধু বেছে নেবেন?</h2>
        <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-honey" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {trustItems.map((item, i) => (
            <article key={item.title} className="surface-card p-8">
              <span className="grid size-11 place-items-center rounded-xl bg-accent text-accent-foreground">
                <HexIcon className="size-5" />
              </span>
              <p className="mt-6 text-xs font-semibold tracking-widest text-primary">
                ০{bn(i + 1)}
              </p>
              <h3 className="mt-1 text-xl text-cocoa">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <img
          src={beekeeperImage}
          alt="বাংলাদেশের মৌচাষি কাঠের বাক্স থেকে মধু সংগ্রহ করছেন"
          loading="lazy"
          width={1200}
          height={800}
          className="w-full rounded-[2rem] object-cover shadow-warm"
        />
        <div>
          <h2 className="text-3xl text-cocoa md:text-4xl">চাক থেকে বোতল—পুরো পথ আমাদের নিজের</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            আমরা নিজেরাই স্থানীয় মৌচাষিদের কাছ থেকে মধু সংগ্রহ করি, ছেঁকে নিই এবং কোনো তাপ না
            দিয়ে বোতলজাত করি। মাঝখানে কোনো দালাল নেই, তাই দাম কম আর মান সর্বোচ্চ।
          </p>
          <ul className="mt-7 space-y-4">
            {[
              "স্থানীয় মৌচাষির কাছ থেকে সরাসরি সংগ্রহ",
              "তাপ ছাড়াই প্রাকৃতিক ছাঁকন প্রক্রিয়া",
              "প্রতিটি ব্যাচের মান যাচাই করে প্যাকেজিং",
            ].map((line) => (
              <li key={line} className="flex items-start gap-3 text-cocoa">
                <CheckIcon className="mt-1 size-5 shrink-0 text-primary" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const steps = [
  { title: "ফরম পূরণ করুন", body: "নাম, মোবাইল নম্বর ও পূর্ণ ঠিকানা দিয়ে অর্ডার ফরম পাঠান।" },
  { title: "কনফার্মেশন কল", body: "আমাদের প্রতিনিধি ফোন করে আপনার অর্ডারটি নিশ্চিত করবেন।" },
  { title: "ক্যাশ অন ডেলিভারি", body: "পণ্য হাতে পেয়ে ডেলিভারি ম্যানকে টাকা পরিশোধ করুন।" },
];

function Steps() {
  return (
    <section id="steps" className="relative overflow-hidden py-20">
      <img
        src={combImage}
        alt=""
        aria-hidden
        loading="lazy"
        width={1600}
        height={900}
        className="absolute inset-0 size-full object-cover opacity-15"
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <h2 className="text-center text-3xl text-cocoa md:text-4xl">সহজ তিন ধাপে অর্ডার</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <article key={step.title} className="surface-card p-8">
              <span className="grid size-12 place-items-center rounded-full bg-gradient-honey text-lg font-bold text-primary-foreground">
                {bn(i + 1)}
              </span>
              <h3 className="mt-5 text-xl text-cocoa">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function OrderSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [zone, setZone] = useState<Zone>("dhaka");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const [placed, setPlaced] = useState<null | { code: string; total: number }>(null);

  const delivery = zone === "dhaka" ? 60 : 120;
  const subtotal = qty * PRICE_PER_BOTTLE;
  const total = subtotal + delivery;

  const waLink = useMemo(() => {
    const text = `আসসালামু আলাইকুম, আমি অর্ডার করতে চাই।\nনাম: ${name}\nমোবাইল: ${phone}\nঠিকানা: ${address}\nপরিমাণ: ${qty} বোতল (১০ মি.লি.)\nমোট: ${total} টাকা (ক্যাশ অন ডেলিভারি)`;
    return `https://wa.me/88${HOTLINE}?text=${encodeURIComponent(text)}`;
  }, [name, phone, address, qty, total]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 3) return setError("অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।");
    if (!/^01[3-9]\d{8}$/.test(phone.trim()))
      return setError("সঠিক ১১ সংখ্যার মোবাইল নম্বর লিখুন (যেমন ০১৭XXXXXXXX)।");
    if (address.trim().length < 10) return setError("বিস্তারিত ঠিকানা লিখুন।");
    setError("");
    setPlaced({ code: `BH-${Math.floor(100000 + Math.random() * 899999)}`, total });
  }

  return (
    <section id="order" className="border-y border-border bg-secondary/40 py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-3xl text-cocoa md:text-4xl">অর্ডার ফরম</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            নিচের ফরমটি পূরণ করুন। পেমেন্ট শুধুমাত্র <strong>ক্যাশ অন ডেলিভারি</strong>—পণ্য হাতে
            পাওয়ার পর টাকা দেবেন।
          </p>
          <div className="surface-card mt-8 p-6">
            <p className="text-sm text-muted-foreground">ফোনে অর্ডার করতে চান?</p>
            <a href={`tel:${HOTLINE}`} className="text-2xl font-bold text-primary">
              {bn(`0${HOTLINE.slice(1)}`)}
            </a>
            <p className="mt-1 text-sm text-muted-foreground">প্রতিদিন সকাল ৯টা – রাত ৯টা</p>
          </div>
          <div className="surface-card mt-4 p-6">
            <h3 className="text-lg text-cocoa">ডেলিভারি চার্জ</h3>
            <p className="mt-2 text-muted-foreground">
              ঢাকার ভিতরে ৳{bn(60)} • ঢাকার বাইরে ৳{bn(120)}
            </p>
          </div>
        </div>

        {placed ? (
          <div className="surface-card p-8 md:p-10">
            <span className="grid size-14 place-items-center rounded-full bg-gradient-honey text-primary-foreground">
              <CheckIcon className="size-7" />
            </span>
            <h3 className="mt-6 text-2xl text-cocoa">অর্ডারটি গৃহীত হয়েছে!</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              আপনার অর্ডার নম্বর <strong className="text-cocoa">{placed.code}</strong>। আমাদের
              প্রতিনিধি অল্প সময়ের মধ্যে {bn(phone)} নম্বরে কল করে অর্ডারটি নিশ্চিত করবেন। মোট
              পরিশোধযোগ্য ৳{bn(placed.total)} (ক্যাশ অন ডেলিভারি)।
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-gradient-honey px-6 py-3 font-semibold text-primary-foreground shadow-soft"
              >
                হোয়াটসঅ্যাপে কনফার্ম করুন
              </a>
              <button
                onClick={() => setPlaced(null)}
                className="rounded-xl border border-border px-6 py-3 font-semibold text-cocoa transition-colors hover:bg-accent"
              >
                আরেকটি অর্ডার
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="surface-card space-y-5 p-8 md:p-10">
            <Field label="আপনার পূর্ণ নাম">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="যেমন: মোঃ রহিম উদ্দিন"
                className="input-base"
              />
            </Field>
            <Field label="মোবাইল নম্বর">
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                inputMode="numeric"
                placeholder="01XXXXXXXXX"
                className="input-base"
              />
            </Field>
            <Field label="পূর্ণ ঠিকানা">
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={3}
                placeholder="বাসা/হোল্ডিং, রোড, এলাকা, থানা ও জেলা"
                className="input-base resize-none"
              />
            </Field>
            <Field label="ডেলিভারি এলাকা">
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    ["dhaka", "ঢাকার ভিতরে"],
                    ["outside", "ঢাকার বাইরে"],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    type="button"
                    key={value}
                    onClick={() => setZone(value)}
                    className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                      zone === value
                        ? "border-primary bg-accent text-accent-foreground"
                        : "border-border text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </Field>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-secondary p-4">
              <div>
                <p className="text-xs font-semibold tracking-wide text-muted-foreground">
                  পরিমাণ (১০ মি.লি. বোতল)
                </p>
                <div className="mt-2 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="size-9 rounded-full bg-card text-lg font-bold text-cocoa shadow-soft"
                    aria-label="কমান"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-lg font-bold text-cocoa">{bn(qty)}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(50, q + 1))}
                    className="size-9 rounded-full bg-card text-lg font-bold text-cocoa shadow-soft"
                    aria-label="বাড়ান"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">
                  পণ্যমূল্য ৳{bn(subtotal)} + ডেলিভারি ৳{bn(delivery)}
                </p>
                <p className="text-2xl font-bold text-cocoa">সর্বমোট ৳{bn(total)}</p>
              </div>
            </div>

            {error && <p className="text-sm font-medium text-destructive">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-2xl bg-gradient-honey py-4 text-lg font-bold text-primary-foreground shadow-warm transition-transform active:scale-[0.99]"
            >
              অর্ডার কনফার্ম করুন
            </button>
            <p className="text-center text-xs text-muted-foreground">
              * পেমেন্ট শুধুমাত্র ক্যাশ অন ডেলিভারি
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-cocoa">{label}</span>
      {children}
    </label>
  );
}

const faqs = [
  {
    q: "মধু কি সত্যিই খাঁটি?",
    a: "জি। আমরা নিজেরা সংগ্রহ ও বোতলজাত করি। ভেজাল প্রমাণিত হলে সম্পূর্ণ টাকা ফেরত।",
  },
  {
    q: "ডেলিভারি পেতে কত দিন লাগে?",
    a: "ঢাকার ভিতরে ২৪–৪৮ ঘণ্টা, ঢাকার বাইরে ২–৪ কর্মদিবস।",
  },
  {
    q: "অগ্রিম টাকা দিতে হবে?",
    a: "না। আমরা শুধুমাত্র ক্যাশ অন ডেলিভারিতে পণ্য পাঠাই।",
  },
  {
    q: "মধু জমে গেলে কি নষ্ট?",
    a: "না। শীতকালে খাঁটি মধু কিছুটা জমে যেতে পারে—এটি বিশুদ্ধতারই লক্ষণ।",
  },
];

function Faq() {
  return (
    <section id="faq" className="py-20">
      <div className="mx-auto max-w-3xl px-5">
        <h2 className="text-center text-3xl text-cocoa md:text-4xl">সাধারণ জিজ্ঞাসা</h2>
        <div className="mt-10 space-y-3">
          {faqs.map((item) => (
            <details key={item.q} className="surface-card group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-cocoa">
                {item.q}
                <span className="text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-cocoa py-14 text-cocoa-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
        <div>
          <p className="text-2xl font-bold">bee2honeyBangladesh</p>
          <p className="mt-4 max-w-sm leading-relaxed opacity-70">
            প্রতিটি ঘরে খাঁটি মধু পৌঁছে দেওয়াই আমাদের লক্ষ্য। ছোট বোতল, বড় বিশ্বাস।
          </p>
        </div>
        <div className="space-y-2 md:text-right">
          <p className="font-semibold">যোগাযোগ</p>
          <p className="opacity-70">হটলাইন: {bn(`0${HOTLINE.slice(1)}`)}</p>
          <p className="opacity-70">ইমেইল: info@bee2honeybd.com</p>
          <p className="opacity-70">ঢাকা, বাংলাদেশ</p>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-cocoa-foreground/15 px-5 pt-6 text-center text-xs opacity-50">
        © {bn(2026)} bee2honeyBangladesh — সর্বস্বত্ব সংরক্ষিত।
      </div>
    </footer>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  );
}

function HexIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinejoin="round" d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
    </svg>
  );
}
