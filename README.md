# Mika's Marshmallow Nails ♡

A responsive, frontend-only CMP 343 prototype. It runs in VS Code without installing packages or configuring a database.

## Partner and problem

Mika is an independent nail technician. Her clients currently call to schedule appointments, and she records appointments with pen and paper. When a call comes during a service, she may need to interrupt the client to check availability and write down a new appointment. The intended users are Mika and her clients.

The goal is to reduce interruptions and simplify appointment management while giving clients a professional way to explore nail designs, services, prices, and policies. Mika will know the broader problem is solved when clients can schedule without calling and she can manage those appointments reliably; this proposed success measure still needs her confirmation.

## Current workflow and desired solution

**Today:** Client calls → Mika checks her paper schedule (possibly interrupting a service) → Mika records the appointment by hand.

**Desired:** Client explores the website → selects a service and an available time → pays the deposit online → receives confirmation → Mika manages the appointment. This is the intended future workflow; the current prototype does not yet provide availability, payments, saved appointments, confirmations, or an owner dashboard.

The current tool is a paper schedule and phone calls. The website currently helps clients explore information and preview a request. The remaining gap is a secure, reliable booking system that actually handles the appointment without a phone call.

## Discovery log

### Conversation 1 — November 30, 2026

- **Format:** In person.
- **Background:** Mika is a self-taught nail artist who began by drawing designs on paper. She practiced using a mannequin hand and a nail kit before working on clients.
- **Partner's words:** “I’ve always wanted to do something with my talent, whether it was nails, hair, or even drawing.”
- **Discovery still to document:** The goals, daily workflow, pain points, and any measurements discussed in this conversation, if applicable.

### Conversation 2 — December 1, 2026

- **Format:** In person.
- **How the work grew:** Mika practiced on her mother; compliments at her mother's workplace led to inquiries and more clients.
- **Existing process and pain points:** Mika took appointments by phone without a website. Managing a growing number of clients became a lot, and some clients did not show up. She also used a paper schedule, as described in the project discovery information.
- **Desired solution:** A cute early-2000s-inspired website to help with appointments and make it easier for clients to explore her work and services.
- **Frequency:** Mika says interruptions occur during almost every appointment. The frequency of no-shows was not provided.

The dates and conversation summaries above come from the student's account. Both conversations were in person. The second conversation's narrative mixes Mika's experience and the student's explanation, so it is summarized rather than presented as a verbatim quote from Mika.

## Scope and architecture

- **Current MVP features:** responsive service and policy information, nail gallery, self-reported age gate, and a local booking preview.
- **Later:** real appointment storage, availability and overlap prevention, online deposit payments, confirmations, and secure owner management.
- **Not currently implemented:** live booking, payment processing, or an owner dashboard.

The browser loads HTML for structure, CSS for appearance, and JavaScript for interaction. JavaScript validates and displays a local preview; no booking data is sent to a server. Session storage remembers the self-reported age response in the current tab. These technologies make the prototype easy to run and inspect in a browser.

```text
Client → browser (HTML + CSS + JavaScript) → local booking preview
                                └→ session storage (age response only)
```

## Solution brief for Mika

Your website gives clients a place to view nail designs, services, prices, and studio policies. They can try a sample booking form, but it does not yet reserve a time or take payment. A future version could let clients book and pay a deposit online, reducing calls while you work. The next step is to confirm the no-show terms and choose a payment provider and booking setup.

## Demo evidence

Open `index.html` using the instructions below to demonstrate the age gate, gallery, service menu, policies, and booking preview. Add screenshots, a recording, or a live link here once available. The preview is not a confirmed appointment.

## Partner feedback

- **Date and format:** December 10, 2026; in person.
- **Mika’s feedback on the design:** “OMG, the website is so cute and what I asked for.”
- **Mika’s feedback on characters:** “The one thing I ask for is if you can create cute chibi version of herself for the website and ofc if said client is under 18.”
- **What worked:** Mika said she liked the website's appearance and that it matched what she requested.
- **What she wanted:** Chibi versions of herself, including a reaction for an under-18 visitor. These characters are now included in the age gate. She also requested a 50% online deposit and in-person payment of the balance; the booking and payment system remain future work. She later decided against music.
- **What did not work:** Mika reported that everything she asked for works. The current site remains a prototype; live booking and deposit payment are not yet implemented.

## Run it
1. Open this folder in VS Code.
2. Open `index.html` in a browser, or use the VS Code Live Server extension and choose **Open with Live Server**. An internet connection is needed for the optional web fonts; the page has fallback fonts.
3. Choose **Yes, I'm 18+** to see the site. The choice lasts for the browser tab's session. To see the gate again, open a new tab or clear this site's session storage in browser developer tools. Choose **No** to test the five-second Google redirect.

## What each file does
- `index.html` describes the page structure, accessible labels, navigation, policy details, and booking form.
- `styles.css` controls the Y2K-inspired layout, colors, responsive design, and reduced-motion preferences.
- `intro.js` controls the self-reported age gate, reactions, progress bar, redirect, and `sessionStorage`. This is a self-report, not identity or age verification.
- `script.js` builds the gallery from six local photos with descriptive alt text and supplies the shared service menu.
- `booking.js` validates a sample date and time against Eastern studio hours and displays a preview. It sends and saves nothing; it cannot check availability or reserve time.
- `assets/` is ready for the approved files.

## What remains before launch
- The six supplied nail photos are in `assets/nails/`. Confirm permission from the relevant rights holders to publish them before launch. The supplied logo is in `assets/logo.png`. The three character images are in `assets/characters/` and appear in the age-gate reactions.
- The service menu and booking choices use the five services, prices, and durations supplied in the screenshot. Time validation checks that the full service fits within opening hours; it cannot check availability.
- Real booking and deposit collection need a payment provider, backend, persistent storage, server-side validation, conflict prevention, privacy and owner access controls, and real confirmation. None is configured here. Do not collect real customer details with this prototype. A self-reported gate is not an identity check.
- Partner feedback: Mika loves the website and requested music on entry, a 50% online deposit, and payment of the balance in person. The user reports the photos are fine and browser testing works great. The no-show terms, music source, payment provider, and production setup still need confirmation. Complete any assignment submission requirements.

## Presentation talking points
HTML gives the page its structure, CSS changes its appearance at different screen sizes, and JavaScript responds to user actions. The intro uses a timer for progress or a countdown and session storage to remember a yes in the current tab. The booking form uses the browser's form validation and JavaScript to give a local preview; no database or network submission exists. Reduced-motion settings limit decorative animation.
