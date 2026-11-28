"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Quote } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SectionTitle } from "@/components/PageHero";
import { programIcons } from "@/components/programIcons";
import ProjectCard from "@/components/ProjectCard";
import { projectMeta } from "@/lib/content";

export default function HomeView() {
  const { t } = useLang();
  const h = t.home;

  return (
    <>
      {/* Hero */}
      <section className="pattern-bg relative overflow-hidden bg-linear-to-br from-brand-dark via-brand to-brand-dark text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:py-28 lg:grid-cols-[1fr_340px]">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-gold/20 px-4 py-1 text-sm font-medium text-gold-light ring-1 ring-gold/40">
              {h.badge}
            </span>
            <p className="mt-6 text-lg font-semibold text-gold-light">{t.brand.name}</p>
            <h1 className="mt-2 text-3xl font-bold sm:text-5xl">{h.heroTitle}</h1>
            <p className="mt-5 text-base text-white/85 sm:mt-6 sm:text-lg">{h.heroSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/donate" className="rounded-md bg-gold px-6 py-3 font-semibold text-white shadow hover:brightness-110">
                {h.heroCta1}
              </Link>
              <Link href="/programs" className="rounded-md border border-white/40 px-6 py-3 font-semibold hover:bg-white/10">
                {h.heroCta2}
              </Link>
            </div>
          </div>
          <div className="hidden lg:block">
            <Image
              src="/images/logo.webp"
              alt={t.brand.name}
              width={512}
              height={512}
              priority
              className="h-auto w-full drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 mx-auto -mt-10 max-w-5xl px-4">
        <div className="grid grid-cols-2 gap-4 rounded-xl bg-white p-5 shadow-lg sm:p-6 ring-1 ring-gray-100 md:grid-cols-4">
          {h.stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="ltr text-2xl font-bold text-brand sm:text-3xl">{s.value}</div>
              <div className="mt-1 text-sm text-gray-600">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Sadar message */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <SectionTitle title={h.messageTitle} />
        <div className="grid items-center gap-10 md:grid-cols-[320px_1fr]">
          <div className="mx-auto w-full max-w-[260px] sm:max-w-xs">
            <div className="overflow-hidden rounded-2xl shadow-xl ring-4 ring-gold/60">
              <Image
                src="/images/faisal-umar.webp"
                alt={h.sadarName}
                width={1122}
                height={1402}
                className="h-auto w-full"
                priority
              />
            </div>
          </div>
          <div className="relative rounded-2xl bg-brand-light p-6 sm:p-8">
            <Quote className="absolute -top-4 start-6 h-10 w-10 rounded-full bg-gold p-2 text-white" aria-hidden />
            <div className="space-y-4 text-gray-700">
              {h.messageBody.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-6 border-t border-brand/20 pt-4">
              <p className="text-lg font-bold text-brand-dark">{h.sadarName}</p>
              <p className="text-sm text-gray-600">{h.sadarRole}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="bg-gray-50 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle title={h.programsTitle} subtitle={h.programsSubtitle} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.programs.items.map((p, i) => {
              const Icon = programIcons[i];
              return (
                <div key={p.title} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-md">
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-brand-light text-brand">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-brand-dark">{p.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{p.body}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <Link href="/programs" className="inline-flex items-center gap-2 py-2 font-semibold text-brand hover:underline">
              {h.viewAll}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest projects */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
        <SectionTitle title={h.latestTitle} subtitle={h.latestSubtitle} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projectMeta
            .map((m, i) => ({ m, i }))
            .sort((a, b) => b.m.date.localeCompare(a.m.date))
            .slice(0, 3)
            .map(({ i }) => (
              <ProjectCard key={i} index={i} />
            ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/projects" className="inline-flex items-center gap-2 py-2 font-semibold text-brand hover:underline">
            {h.allProjects}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="pattern-bg bg-brand py-16 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-2xl font-bold sm:text-3xl">{h.ctaTitle}</h2>
          <p className="mt-4 text-white/85">{h.ctaBody}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/donate" className="rounded-md bg-gold px-6 py-3 font-semibold hover:brightness-110">
              {h.ctaButton}
            </Link>
            <Link href="/membership" className="rounded-md border border-white/40 px-6 py-3 font-semibold hover:bg-white/10">
              {h.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
