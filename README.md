# Senior Care RO

**Marketplace for reliable home caregivers for elderly people in Romania.**

## The Problem

Romania has ~4.1 million people over 65. Over 1.3 million live alone. Formal home care covers only ~6% of those who need it. Millions of adult children work abroad and can't help day-to-day. Families struggle to find trustworthy, verified caregivers. Existing options are fragmented (Facebook groups, agencies with high fees, informal recommendations).

Demand is high and growing. Supply of organized, verified, bookable care is low — especially outside the biggest cities.

## The Solution

A simple platform where:

- Families post needs or browse verified caregivers
- Caregivers create profiles, set rates, availability
- Bookings, payments, and basic reviews happen in one place
- Start focused: Bucharest + Cluj-Napoca, then expand

No complex matching AI. Just search, filter, book, pay. Keep it stupid simple.

## Monetization (realistic)

- 12–15% commission on completed bookings
- Or monthly subscription for caregivers who want more visibility (99–199 RON)
- Premium family plan for multiple bookings / priority support
- Later: insurance partnerships, background check fees

Target: 50 active caregivers and 100 bookings/month within 6 months → solid side income, then full-time.

## Tech Stack (KISS + enterprise-grade enough)

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Supabase (auth, Postgres, storage, realtime)
- Stripe or local payment (Netopia / EuPlatesc later)
- Deploy on Vercel + Supabase (free tiers to start)

## Action Plan — How to Start

### Week 1–2: Validate
1. Talk to 10 families (Facebook groups "îngrijire vârstnici", local Facebook, friends of friends).
2. Talk to 5–10 potential caregivers (current informal ones, nursing students, retired nurses).
3. Confirm willingness to pay 15% or 150 RON/month.

### Week 3–4: Build MVP
- Caregiver profiles + search
- Simple booking request
- Admin to approve caregivers
- Manual payment first (Revolut / bank transfer)

### Month 2: Launch soft
- Recruit 15–20 caregivers in Bucharest (offer free first month)
- Post in family groups, targeted Facebook ads (small budget)
- Get first 10 paid bookings

### Month 3–6: Iterate
- Add reviews + payments
- Expand to Cluj
- Track retention

## Local Setup

```bash
npm install
cp .env.example .env.local
# Add your Supabase keys
npm run dev
```

## Deploy

1. Push to GitHub
2. Connect Vercel
3. Set env vars
4. Supabase project (free)

Clean, reusable structure. Fork and adapt for other cities or services.

---

Built for real problems, not demos.
