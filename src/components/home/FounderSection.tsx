import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Award, CheckCircle2, ArrowRight, ShieldCheck, Tv, Video, Play, Camera, Sparkles } from "lucide-react";
import { YoutubeIcon } from "@/components/shared/SocialIcons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FOUNDER_DATA } from "@/lib/constants/founder";
import { YOUTUBE_CHANNEL_URL, YOUTUBE_HANDLE } from "@/lib/whatsapp";

export function FounderSection() {
  return (
    <section className="py-20 md:py-24 bg-background border-b border-border relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Founder Portrait & Vital Stats Card */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 sm:p-7 rounded-3xl bg-card border border-border shadow-xl space-y-5">
              {/* Founder Portrait Frame */}
              <div className="relative aspect-4/5 w-full rounded-2xl overflow-hidden border border-border shadow-md group bg-muted">
                <Image
                  src="/images/founder-portrait.jpg"
                  alt={`${FOUNDER_DATA.name} (${FOUNDER_DATA.role}) addressing audience at sports conference`}
                  fill
                  className="object-cover object-[center_68%] group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />

                {/* Subtle gradient overlay at bottom for contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                {/* Verified Director Badge */}
                <div className="absolute top-3 right-3 z-10">
                  <Badge variant="default" className="text-[10px] font-bold uppercase tracking-wider bg-brand-primary text-white shadow-sm flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3" />
                    <span>Verified Director</span>
                  </Badge>
                </div>

                {/* Bottom Credential Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 z-10 text-white space-y-1">
                  <p className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white drop-shadow-sm">
                    {FOUNDER_DATA.name}
                  </p>
                  <p className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                    {FOUNDER_DATA.qualifications}
                  </p>
                  <p className="text-[11px] text-white/80 font-mono">
                    {FOUNDER_DATA.playingBackground}
                  </p>
                </div>
              </div>

              {/* Verified Metrics Row */}
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-2xl bg-muted/40 border border-border">
                  <p className="text-xl font-black text-foreground font-mono">{FOUNDER_DATA.experienceYears}</p>
                  <p className="text-[10px] font-bold uppercase text-muted-foreground mt-0.5">League Play</p>
                </div>
                <div className="p-3 rounded-2xl bg-muted/40 border border-border">
                  <p className="text-xl font-black text-foreground font-mono">{FOUNDER_DATA.childrenCoached.replace(" Children Coached", "")}</p>
                  <p className="text-[10px] font-bold uppercase text-muted-foreground mt-0.5">Athletes Coached</p>
                </div>
              </div>

              {/* Quick YouTube link */}
              <Button asChild className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider gap-2 shadow-xs py-4">
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <YoutubeIcon className="h-4 w-4 fill-current" />
                  <span>Host of {YOUTUBE_HANDLE}</span>
                </a>
              </Button>
            </div>
          </div>

          {/* Right Column: Narrative & Grounded Philosophy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <Badge variant="default" className="text-xs uppercase font-bold tracking-widest">
                Grounded Leadership
              </Badge>
              <h2 className="text-3xl sm:text-5xl font-black uppercase text-foreground tracking-tight leading-tight">
                Competitive Mastery. <br />
                <span className="text-brand-primary">Scientific Pedagogy.</span>
              </h2>
            </div>

            <p className="text-base text-muted-foreground leading-relaxed">
              {FOUNDER_DATA.bio}
            </p>

            {/* Core Manifesto Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-card border-l-4 border-brand-primary border-t border-r border-b border-border space-y-2 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-primary flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" /> Official Academy Philosophy
              </p>
              <p className="text-base sm:text-lg font-bold italic text-foreground leading-snug">
                &ldquo;{FOUNDER_DATA.philosophy}&rdquo;
              </p>
              <p className="text-xs text-muted-foreground">
                {FOUNDER_DATA.philosophyContext}
              </p>
            </div>

            {/* Quick Proof Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-muted/40 border border-border text-xs text-foreground flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-brand-primary shrink-0" />
                <span>MSDCA & Coaching Beyond Certified</span>
              </div>
              <div className="p-3 rounded-xl bg-muted/40 border border-border text-xs text-foreground flex items-center gap-2">
                <Award className="h-4 w-4 text-brand-primary shrink-0" />
                <span>TNCA & TDCA League Player</span>
              </div>
            </div>

            {/* Prominent Deep Link to Dedicated Founder Story */}
            <div className="pt-2">
              <Button asChild size="lg" className="font-bold text-xs uppercase tracking-wider gap-2 bg-brand-primary hover:bg-brand-primary-hover text-white shadow-md shadow-brand-primary/20">
                <Link href="/founder">
                  <span>Explore Founder Evidence, Timeline & Dialogues</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
