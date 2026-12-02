"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: "faq-what",
    question: "What is an app opener link?",
    answer:
      "When links are shared on Instagram, TikTok, or Twitter, clicking them opens inside the social network's embedded webview. In this webview, visitors are logged out of external services like YouTube or Spotify. An app opener detects the user's mobile device and opens the destination directly inside the installed native mobile app.",
  },
  {
    id: "faq-mechanism",
    question: "How does AppOpener launch apps on Android and iOS?",
    answer:
      "On Android, the service generates Chrome Android Intent URLs (intent://...#Intent;package=...;end) that tell the operating system package manager to launch the official native app. On iOS, it triggers registered custom URL schemes (such as vnd.youtube://, instagram://, and spotify:) with a tactile touch trigger that iOS Safari security permits.",
  },
  {
    id: "faq-missing-app",
    question: "What happens if a visitor does not have the app installed?",
    answer:
      "If the mobile app is not installed, or if the link is clicked on a desktop computer, the redirect falls back smoothly to the standard web page in their default browser.",
  },
  {
    id: "faq-free",
    question: "Is there any limit on link generation?",
    answer:
      "No. You can paste any destination URL and generate instant app opener links with QR codes at any time.",
  },
  {
    id: "faq-instagram",
    question: "How do you open Instagram links in the Instagram app?",
    answer:
      "Copy your Instagram profile/Reel/post URL and paste it into AppOpener. Click 'Create Link' to generate a smart link. Share the generated link, and when someone clicks it AppOpener will attempt to open the Instagram app (if it's installed and supported).",
  },
  {
    id: "faq-youtube",
    question: "How do I open a YouTube link in the YouTube app?",
    answer:
      "Copy your YouTube video / Short / channel URL and paste it into AppOpener. Generate your smart link and share it anywhere. When someone clicks the link, AppOpener will try to open the content directly in the YouTube app (depending on their device and browser).",
  },
  {
    id: "faq-iphone",
    question: "Does AppOpener work on iPhone?",
    answer:
      "Yes. AppOpener detects iOS devices and redirects the link to the relevant app. If the app isn't available, it falls back to the browser.",
  },
  {
    id: "faq-android",
    question: "Does AppOpener work on Android?",
    answer:
      "Yes. AppOpener supports Android devices and uses intelligent link redirection to open URLs in the appropriate installed app. If the app is not available, the link will open in the browser.",
  },
  {
    id: "faq-is-free",
    question: "Is AppOpener free?",
    answer:
      "Yes, AppOpener is a free online 'smart link' generator. You can generate app-opening links without registering for an account or installing any additional app.",
  },
  {
    id: "faq-safe",
    question: "Is AppOpener safe to use?",
    answer:
      "AppOpener is set up with safe redirects which will preserve the original URL's query strings, UTM parameters and affiliate tracking IDs. Always check the destination URL before you open any shared link and only use links from sources you trust.",
  },
  {
    id: "faq-no-install",
    question: "Does it work without having to install another app?",
    answer:
      "Yes, AppOpener is a web tool so you don't need to download or install AppOpener at all. Just go to the site, paste your URL and generate your smart link. The destination will open in its native app if that app is installed on your device. If it isn't then the browser will fall back to the browser version.",
  },
];

export function FAQ() {
  // Keep all FAQ items expanded by default and always rendered in the DOM for accessibility and crawlability
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(FAQS.map((faq) => [faq.id, true]))
  );

  const toggleFaq = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="faq" aria-labelledby="faq-heading" className="py-14 border-t border-slate-200">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center mb-10 reveal-on-scroll">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-600 mb-1.5">
            Answers &amp; Help
          </span>
          <h2 id="faq-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-heading">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-2.5">
          {FAQS.map((faq) => {
            const isOpen = Boolean(openIds[faq.id]);
            const contentId = `${faq.id}-content`;

            return (
              <div
                key={faq.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs"
              >
                <button
                  type="button"
                  id={faq.id}
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  className="w-full flex min-h-[46px] items-center justify-between p-4 text-left text-xs sm:text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 shrink-0 ml-3 transition-transform duration-150 ${
                      isOpen ? "rotate-180 text-blue-600" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={contentId}
                  role="region"
                  aria-labelledby={faq.id}
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 pb-4 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
