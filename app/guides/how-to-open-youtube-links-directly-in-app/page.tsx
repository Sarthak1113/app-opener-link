import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GuideFAQ } from "@/components/GuideFAQ";
import { ScrollRevealObserver } from "@/components/ScrollRevealObserver";
import {
  Calendar,
  Clock,
  ArrowRight,
  Zap,
  Smartphone,
  Settings,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Share2,
} from "lucide-react";

const pageUrl =
  "https://app-opener-link.vercel.app/guides/how-to-open-youtube-links-directly-in-app";

export const metadata: Metadata = {
  title: {
    absolute: "How to Open YouTube Links Directly in the YouTube App",
  },
  description:
    "How to open a YouTube video, Short and channel link directly in the YouTube app rather than in Chrome or Safari. Step by step guide for both Android and iPhone.",
  keywords: [
    "How to open YouTube links directly in the YouTube app",
    "Open YouTube links in app",
    "YouTube links opening in browser",
    "YouTube app opener",
    "open YouTube videos in app",
    "YouTube Shorts links",
    "YouTube deep links",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "How to Open YouTube Links Directly in the YouTube App",
    description:
      "How to open a YouTube video, Short and channel link directly in the YouTube app rather than in Chrome or Safari. Step by step guide for both Android and iPhone.",
    url: pageUrl,
    type: "article",
    publishedTime: "2026-12-02T00:00:00.000Z",
    modifiedTime: "2026-12-02T00:00:00.000Z",
    section: "Mobile Technology",
    tags: [
      "YouTube",
      "YouTube App Opener",
      "YouTube Deep Links",
      "YouTube Shorts",
      "Android",
      "iPhone",
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Open YouTube Links Directly in the YouTube App",
    description:
      "How to open a YouTube video, Short and channel link directly in the YouTube app rather than in Chrome or Safari. Step by step guide for both Android and iPhone.",
  },
};

const guideFaqs = [
  {
    id: "yt-faq-open-directly",
    question: "1. How do I open a YouTube link directly in the YouTube app?",
    answer:
      "Install the YouTube app and check the supported link settings on Android. On iPhone YouTube Universal Links will generally take care of supported YouTube URLs. You can also try the mobile YouTube website and see if tapping the Open option works.",
  },
  {
    id: "yt-faq-chrome",
    question: "2. Why do the YouTube links open in Chrome rather than in the YouTube app?",
    answer:
      "Your Android supported link settings may be turned off, or Chrome may be the one handling the URL. Check Settings → Apps → YouTube → Open by default and turn on supported links where available.",
  },
  {
    id: "yt-faq-shorts",
    question: "3. How do I open a YouTube Short directly in the YouTube app?",
    answer:
      "Tap a supported YouTube Shorts link (e.g. a youtube.com/shorts/ URL) from another app. If it opens in a browser then check the device's link handling settings or try a smart app opening link.",
  },
  {
    id: "yt-faq-instagram",
    question: "4. Can I open YouTube links from Instagram straight into YouTube?",
    answer:
      "Sometimes Instagram will open external URLs in its built-in browser. You can use the browser menu to open the link externally or use a smart app-opening link to help route the visitor to YouTube. The outcome will vary depending on the device and how Instagram handles the link.",
  },
  {
    id: "yt-faq-universal-links",
    question: "5. Does YouTube support Universal Links on iPhone?",
    answer:
      "Yes. YouTube do support Universal Links on iOS. That's according to the Google YouTube Help pages, which state that links from supported YouTube domains (youtube.com, m.youtube.com, and youtu.be) will open in the YouTube app.",
  },
  {
    id: "yt-faq-no-app",
    question: "6. Can I open YouTube links without having to install the YouTube app?",
    answer:
      "Yes, you can access YouTube links via a compatible web browser even if the app isn't installed. You'll just be using the browser experience rather than the native app.",
  },
  {
    id: "yt-faq-free",
    question: "7. Is AppOpener free to use?",
    answer:
      "You can visit the AppOpener website to generate smart app-opening links. For the current list of features and usage terms, please visit the website.",
  },
  {
    id: "yt-faq-platforms",
    question: "8. Does AppOpener work on both Android and iPhone?",
    answer:
      "AppOpener is designed to generate links for the various platforms it supports. The actual behavior will of course vary depending on the OS, browser, and applications installed. It's worth testing on both Android and iPhone.",
  },
];

const troubleshootingRows = [
  {
    problem: "YouTube links open in Chrome",
    solution: "Check YouTube’s supported-link settings on Android.",
  },
  {
    problem: "YouTube links open in Safari",
    solution: "Check YouTube Universal Links and use the mobile site’s Open option.",
  },
  {
    problem: "YouTube videos open inside Instagram",
    solution: "Use the external browser option where available.",
  },
  {
    problem: "YouTube Shorts open in a browser",
    solution: "Check the URL and test the link from another application.",
  },
  {
    problem: "YouTube app does not appear",
    solution: "Install or update the official YouTube application.",
  },
  {
    problem: "Some YouTube links work but others don’t",
    solution: "Different URLs and opening contexts may behave differently.",
  },
  {
    problem: "YouTube asks you to sign in again",
    solution: "Check whether you’re using the official app and the intended Google account.",
  },
];

export default function OpenYouTubeLinksGuidePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline:
      "How to Open YouTube Links Directly in the YouTube App (Android & iPhone)",
    description:
      "How to open a YouTube video, Short and channel link directly in the YouTube app rather than in Chrome or Safari. Step by step guide for both Android and iPhone.",
    keywords:
      "How to open YouTube links directly in the YouTube app, Open YouTube links in app, YouTube links opening in browser, YouTube app opener, open YouTube videos in app, YouTube Shorts links, YouTube deep links",
    url: pageUrl,
    datePublished: "2026-12-02T00:00:00.000Z",
    dateModified: "2026-12-02T00:00:00.000Z",
    author: {
      "@type": "Organization",
      name: "AppOpener",
      url: "https://app-opener-link.vercel.app",
    },
    publisher: {
      "@type": "Organization",
      name: "AppOpener",
      url: "https://app-opener-link.vercel.app",
      logo: {
        "@type": "ImageObject",
        url: "https://app-opener-link.vercel.app/favicon.ico",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guideFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://app-opener-link.vercel.app",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Guides",
        item: "https://app-opener-link.vercel.app/guides",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "How to Open YouTube Links Directly in the YouTube App",
        item: pageUrl,
      },
    ],
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Navbar />
      <ScrollRevealObserver />

      <main id="main-content" className="flex-1 py-10 sm:py-16">
        <article className="mx-auto max-w-4xl px-4 sm:px-6">
          {/* Breadcrumbs */}
          <div className="mb-8">
            <Breadcrumbs
              items={[
                { label: "Guides", href: "/guides" },
                { label: "Open YouTube Links in App" },
              ]}
            />
          </div>

          {/* Article Header */}
          <header className="mb-10 pb-8 border-b border-slate-200 reveal-on-scroll">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-3">
              <div className="flex items-center gap-1.5 font-medium">
                <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <time dateTime="2026-12-02">December 2, 2026</time>
              </div>
              <span className="text-slate-300">•</span>
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span>7 min read</span>
              </div>
              <span className="text-slate-300">•</span>
              <div className="flex flex-wrap gap-1.5">
                <span className="rounded-md bg-blue-100 text-blue-700 px-2 py-0.5 text-[11px] font-semibold">
                  YouTube
                </span>
                <span className="rounded-md bg-slate-100 text-slate-600 px-2 py-0.5 text-[11px] font-semibold">
                  Android &amp; iPhone
                </span>
                <span className="rounded-md bg-slate-100 text-slate-600 px-2 py-0.5 text-[11px] font-semibold">
                  YouTube Shorts
                </span>
                <span className="rounded-md bg-slate-100 text-slate-600 px-2 py-0.5 text-[11px] font-semibold">
                  Deep Links
                </span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 font-heading leading-tight mb-4">
              How to Open YouTube Links Directly in the YouTube App (Android &amp; iPhone)
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              How to open a YouTube video, Short and channel link directly in the YouTube app rather than in Chrome or Safari. Step by step guide for both Android and iPhone.
            </p>
          </header>

          {/* Article Body Content */}
          <div className="prose prose-slate max-w-none space-y-8 text-slate-700 leading-relaxed">
            {/* Introduction */}
            <section className="space-y-4 reveal-on-scroll">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-heading">
                Introduction
              </h2>
              <p>
                Have you ever clicked a YouTube video link thinking it was going to open in the YouTube app and it just loads in Chrome/Safari or some other browser?
              </p>
              <p>
                It can be rather frustrating actually, particularly if you already have YouTube installed and are logged into your account. You&apos;ll find yourself quite often ending up using the browser version rather than the app version and the experience in the browser is quite different.
              </p>
              <p>
                This can occur when opening a YouTube video link, a YouTube Short, a channel URL or a shared link from an app such as Instagram, WhatsApp, Facebook or Telegram.
              </p>
              <p>
                Fortunately there are a number of ways to have YouTube links open straight in the YouTube app. In this guide we&apos;ll look at how to open YouTube links in the app on both Android and iPhone, how to fix the common problems and how to use smart app opening links to make sharing much easier.
              </p>
            </section>

            {/* Why do YouTube links open in the browser */}
            <section className="space-y-4 pt-4 border-t border-slate-200 reveal-on-scroll">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-heading">
                Why do YouTube links open in the browser rather than the app?
              </h2>
              <p>YouTube links use standard web addresses such as:</p>

              <div className="not-prose rounded-xl border border-slate-200 bg-white p-4 shadow-2xs space-y-1.5 font-mono text-xs sm:text-sm text-slate-800 overflow-x-auto">
                <div>https://www.youtube.com/watch?v=VIDEO_ID</div>
                <div>https://youtu.be/VIDEO_ID</div>
                <div>https://www.youtube.com/shorts/VIDEO_ID</div>
                <div>https://www.youtube.com/@CHANNEL_NAME</div>
              </div>

              <p>
                When you tap one of those links your device will then decide whether to open the YouTube app or just load the web page in a browser. Some common reasons include:
              </p>

              <ul className="space-y-2.5 pl-5 list-disc text-slate-700">
                <li>YouTube isn&apos;t installed (or requires an update).</li>
                <li>Android&apos;s supported link settings are disabled.</li>
                <li>Your browser is handling the link rather than the YouTube app.</li>
                <li>You opened the URL via the application&apos;s built in browser.</li>
                <li>Your iPhone has previously been configured to open YouTube links in the browser.</li>
                <li>The particular link or opening method doesn&apos;t cause an app handoff.</li>
              </ul>

              <p>
                Understanding where the link is opened is important as a standard browser redirect is not quite the same problem as an in-app browser.
              </p>
            </section>

            {/* Android Guide */}
            <section className="space-y-4 pt-4 border-t border-slate-200 reveal-on-scroll">
              <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
                <Settings className="h-4 w-4" aria-hidden="true" />
                <span>Android Guide</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-heading !mt-1">
                How to Open YouTube Links Directly in the YouTube App on Android
              </h2>
              <p>
                Android will allow compatible apps to deal with supported website links. You can check whether YouTube is set up to handle its associated links. Follow these steps:
              </p>

              <div className="space-y-3 not-prose">
                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base font-heading mb-1">
                    Step 1: Open Android Settings
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Open <strong>Settings</strong> on your phone.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base font-heading mb-1">
                    Step 2: Find YouTube
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mb-1.5">
                    Navigate to:{" "}
                    <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-mono text-slate-800">
                      Settings → Apps → YouTube
                    </code>
                  </p>
                  <p className="text-xs text-slate-500">
                    Depending on your Android device you may need to select &apos;See all apps&apos; in order to find YouTube.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base font-heading mb-1">
                    Step 3: Open Default Link Settings
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mb-2">
                    Look for an option called:
                  </p>
                  <ul className="text-xs sm:text-sm text-slate-700 space-y-1 pl-4 list-disc mb-2">
                    <li>Open by default</li>
                    <li>Open supported links</li>
                    <li>Set as default</li>
                    <li>Opening links</li>
                  </ul>
                  <p className="text-xs text-slate-500">
                    The exact wording will of course depend on your Android version and your handset manufacturer.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base font-heading mb-1">
                    Step 4: Enable Supported Links
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mb-1.5">
                    If the option is available then <strong>&apos;Open supported links&apos;</strong> should be enabled.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Check whether YouTube&apos;s supported web addresses are selected.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base font-heading mb-1">
                    Step 5: Test a YouTube Link
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mb-1.5">
                    Open a YouTube video URL from WhatsApp, from Messages or from another app.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    If Android detects that YouTube is the app that&apos;s associated with that URL it should just open the video in YouTube.
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-500 italic">
                Note: These settings will vary from device to device (Samsung, OnePlus, Xiaomi, Motorola, Google Pixel and so on).
              </p>
            </section>

            {/* iPhone Guide */}
            <section className="space-y-4 pt-4 border-t border-slate-200 reveal-on-scroll">
              <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                <span>iPhone (iOS) Guide</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-heading !mt-1">
                How to Open YouTube Links Directly in the YouTube App on iPhone
              </h2>
              <p>
                Apple use Universal Links to link supported website URLs to their associated apps. YouTube support for Universal Links on iOS means that certain YouTube URLs will open in the YouTube app. Here’s what you can try:
              </p>

              <div className="space-y-3 not-prose">
                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base font-heading mb-1">
                    Step 1: Install or Update YouTube
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Open the Apple App Store and ensure you have the latest version of YouTube available.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base font-heading mb-1">
                    Step 2: Open a YouTube Link
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mb-1.5">
                    Try tapping a YouTube video link that&apos;s come in from Messages, Mail or one of the other apps.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    If Universal Links are working for that link and are opening context then your iPhone should take you straight to the YouTube app.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base font-heading mb-1">
                    Step 3: Enable YouTube Universal Links Again
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mb-2">
                    If YouTube links are still opening up on the mobile website then YouTube do have a way to turn the Universal Links back on:
                  </p>
                  <ul className="text-xs sm:text-sm text-slate-700 space-y-1 pl-4 list-disc">
                    <li>Open the YouTube mobile website in Safari.</li>
                    <li>Look for the &apos;Open&apos; option at the top of the mobile browser.</li>
                    <li>Tap &apos;Open&apos; to switch to the YouTube app.</li>
                    <li>You might also see a notification asking if you&apos;d like to open the link in YouTube. Select &apos;Open&apos; when that appears.</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base font-heading mb-1">
                    Step 4: Test the Link Again
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Go back to Messages or whatever app you were in and tap on the YouTube link.
                  </p>
                </div>
              </div>

              <div className="not-prose rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Important:</strong> Apple and YouTube have control over how Universal Links work. There&apos;s no one iPhone setting that will force every YouTube URL to open in the app in all circumstances.
              </div>
            </section>

            {/* Social Apps Section */}
            <section className="space-y-4 pt-4 border-t border-slate-200 reveal-on-scroll">
              <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>Social Media &amp; Messaging Apps</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-heading !mt-1">
                How to Open YouTube Links Shared on Instagram, WhatsApp and Facebook
              </h2>
              <p>
                This is one of the most common scenarios for creators and regular users. Suppose someone shares a YouTube video in their Instagram bio, Story or DM. If you tap the link then Instagram will likely just load the YouTube page in its own built in browser rather than switching to the YouTube app. The same thing can occur with links shared via other social apps.
              </p>
              <p>Here are some ways to handle it:</p>

              <div className="space-y-3 not-prose">
                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base font-heading mb-2">
                    Method 1: Use the Open in Browser Option
                  </h3>
                  <ol className="text-xs sm:text-sm text-slate-600 space-y-1 pl-4 list-decimal">
                    <li>Tap the YouTube link.</li>
                    <li>Just wait for the page to load.</li>
                    <li>Open the three dots menu / share menu.</li>
                    <li>Select an option such as &apos;Open in browser&apos;.</li>
                    <li>Once the page opens up in your normal browser, you have the option of &apos;Open in YouTube&apos;.</li>
                  </ol>
                  <p className="text-xs text-slate-500 mt-2">
                    The exact menu names will of course vary depending on the application and device.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base font-heading mb-2">
                    Method 2: Copy and Open the Link
                  </h3>
                  <ol className="text-xs sm:text-sm text-slate-600 space-y-1 pl-4 list-decimal">
                    <li>Press and hold the YouTube link.</li>
                    <li>Select Copy Link.</li>
                    <li>Open your regular browser.</li>
                    <li>Paste the URL into the browser.</li>
                    <li>Look for an option to open the video in the YouTube app.</li>
                  </ol>
                  <p className="text-xs text-slate-500 mt-2">
                    This can be useful where the original app doesn&apos;t have a direct &apos;open app&apos; option.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base font-heading mb-1.5">
                    Method 3: Use a Smart App-Opening Link
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    If you&apos;re regularly sharing YouTube videos then a smart app opening link can help cut down on the number of steps you have to take in the browser. Rather than just providing a standard YouTube URL you can generate a link which will direct the user to the YouTube app if their device and their web browsing context is such that it&apos;s appropriate to do so.
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-500">
                Learn more about why embedded browsers behave this way in our{" "}
                <Link
                  href="/guides/why-social-media-links-open-in-app-browser"
                  className="text-blue-600 font-medium hover:underline inline-flex items-center gap-1"
                >
                  <span>in-app browser guide</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </Link>
                .
              </p>
            </section>

            {/* Open YouTube Links Directly Using AppOpener */}
            <section className="space-y-4 pt-4 border-t border-slate-200 reveal-on-scroll">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-heading">
                Open YouTube Links Directly Using AppOpener
              </h2>
              <p>
                If you&apos;re a content creator, marketer or indeed anyone who&apos;s got a habit of sharing YouTube links then you might well want a simpler way of getting people to the native app. This is where AppOpener comes in.
              </p>
              <p>
                AppOpener is a web based &apos;smart link&apos; generator which will create app opening links for the various platforms it supports. Here’s how to use it:
              </p>

              <ol className="space-y-2 pl-5 list-decimal text-slate-700">
                <li>Copy the YouTube video / Short / channel URL.</li>
                <li>
                  Visit{" "}
                  <Link href="/" className="text-blue-600 font-semibold hover:underline">
                    AppOpener
                  </Link>
                  .
                </li>
                <li>Just paste your original YouTube link into the generator.</li>
                <li>Generate your smart app opening link.</li>
                <li>Copy the generated link.</li>
                <li>Share it via Instagram bios, WhatsApp messages, websites and other social media platforms.</li>
              </ol>

              <p>
                When someone opens your generated link they&apos;re taken to the YouTube app where that&apos;s available (and appropriate), with browser access as a fallback where the app isn&apos;t available.
              </p>

              <div className="not-prose rounded-xl border border-blue-200 bg-blue-50/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs sm:text-sm text-slate-700">
                    <strong className="text-slate-900">Try AppOpener:</strong>{" "}
                    Useful for content creators who want their audience to get to their YouTube videos, channels and content with a minimum of unnecessary steps.
                  </p>
                </div>
                <Link
                  href="/#generator"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition-colors shrink-0"
                >
                  <span>Create Smart Link</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <p className="text-xs sm:text-sm text-slate-500 italic">
                Remember: App opening is dependent on the OS, the installed app, the browser and the source app. No third party smart link can be guaranteed to open every URL directly in YouTube on every device.
              </p>
            </section>

            {/* Common YouTube Link Opening Problems Table */}
            <section className="space-y-4 pt-4 border-t border-slate-200 reveal-on-scroll">
              <div className="flex items-center gap-2 text-amber-600 text-xs font-bold uppercase tracking-wider">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                <span>Troubleshooting</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-heading !mt-1">
                Common YouTube Link Opening Problems and Solutions
              </h2>

              <div className="not-prose overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-2xs">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/80">
                      <th
                        scope="col"
                        className="py-3 px-4 font-bold text-slate-900 font-heading"
                      >
                        Problem
                      </th>
                      <th
                        scope="col"
                        className="py-3 px-4 font-bold text-slate-900 font-heading"
                      >
                        Possible solution
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {troubleshootingRows.map((row) => (
                      <tr
                        key={row.problem}
                        className="hover:bg-slate-50/70 transition-colors"
                      >
                        <td className="py-3 px-4 font-medium text-slate-900">
                          {row.problem}
                        </td>
                        <td className="py-3 px-4 text-slate-600">
                          {row.solution}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Frequently Asked Questions */}
            <section className="space-y-5 pt-4 border-t border-slate-200 reveal-on-scroll">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-heading">
                Frequently Asked Questions (FAQs)
              </h2>
              <GuideFAQ items={guideFaqs} />
            </section>

            {/* Final Thoughts */}
            <section className="space-y-4 pt-4 border-t border-slate-200 reveal-on-scroll">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-heading">
                Final Thoughts
              </h2>
              <p>
                Opening YouTube links directly in the YouTube application can make watching and sharing videos more convenient. Whether you’re opening a regular video, a YouTube Short or a channel link, checking your phone’s link settings can help resolve many browser-opening issues.
              </p>
              <p>
                For creators and people who share YouTube links frequently, smart app-opening links can offer another way to improve the visitor experience. Instead of asking everyone to manually switch between apps, you can generate a suitable link and share it wherever your audience can find you.
              </p>
            </section>

            {/* High-Intent Conversion Funnel Box */}
            <div className="reveal-on-scroll mt-12 rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50/80 via-white to-blue-50/40 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 not-prose">
              <div className="max-w-xl">
                <div className="flex items-center gap-2 mb-2 text-blue-700 text-xs font-bold uppercase tracking-wider">
                  <Zap className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>Make your YouTube links easier to open</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight font-heading">
                  Create a Smart YouTube App Opener Link
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  Try AppOpener and create your next smart app-opening link for videos, Shorts, or your channel.
                </p>
              </div>

              <Link
                href="/#generator"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-blue-700 transition-all shrink-0 active:scale-[0.96]"
              >
                <span>Generate smart link</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
