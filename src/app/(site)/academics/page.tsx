import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, GraduationCap, HeartHandshake, PencilLine } from "lucide-react";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Academics",
  description: "Learn about the academic stages and English-medium education at IMS School in Pakkana.",
};

const principles = [
  { title: "English-medium learning", text: "Develop confidence in reading, writing, speaking, and listening.", icon: BookOpen },
  { title: "Strong foundations", text: "Build understanding through steady practice in reading, mathematics, and science.", icon: PencilLine },
  { title: "Care and character", text: "Learn to work with others and take responsibility for your learning.", icon: HeartHandshake },
  { title: "Readiness for the next stage", text: "Build the study habits and subject knowledge needed to move forward.", icon: GraduationCap },
];

const stages = [
  { title: "Early years", text: "Storytelling, play, and activities help children begin to use language and numbers with confidence." },
  { title: "Primary school", text: "Pupils build the reading, writing, and mathematics skills they will use across subjects." },
  { title: "Middle school", text: "Pupils explore subjects in greater depth and practise working through problems independently." },
  { title: "High school", text: "Students build subject knowledge and prepare for exams and the next stage of education." },
];

export default function AcademicsPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-brand-soft/70 to-ground py-10 md:py-16">
        <div className="wrap grid items-center gap-7 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="eyebrow text-brand">Academics and curriculum</p>
            <h1 className="mt-3 max-w-2xl text-[clamp(2rem,5vw,3.75rem)] font-bold text-navy">
              Strong foundations for lifelong learning
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              English-medium schooling in {site.place}, with an emphasis on learning and character.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/admissions" className="btn btn-primary">Admissions</Link>
              <a href="#stages" className="btn btn-outline">View academic stages</a>
            </div>
          </div>
          <Image
            src="/images/campus-overview.jpeg"
            alt="IMS School campus"
            width={640}
            height={640}
            sizes="(min-width: 768px) 480px, calc(100vw - 2rem)"
            className="aspect-[4/3] w-full rounded-xl object-cover"
          />
        </div>
      </section>

      <section className="wrap py-12 md:py-16">
        <h2 className="text-3xl font-semibold md:text-4xl">How we teach</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(({ title, text, icon: Icon }) => (
            <li key={title} className="card p-5">
              <Icon className="size-6 text-brand" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="stages" className="bg-white py-12 md:py-16">
        <div className="wrap">
          <h2 className="text-3xl font-semibold md:text-4xl">Academic stages</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">
            Contact the school office for current classes, eligibility, syllabus details, and term dates.
          </p>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2">
            {stages.map(({ title, text }) => (
              <li className="card border-l-4 border-l-brand p-5" key={title}>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
          <Link href="/contact" className="btn btn-primary mt-6">Ask the school office</Link>
        </div>
      </section>
    </>
  );
}
