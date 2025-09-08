# 💸 Personal Budget & Expense Tracker

Tired of watching money vanish into thin air? Same.  
That’s why I built this **Personal Budget & Expense Tracker**. A simple, fast, and actually _usable_ tool to help you take control of your finances without wrestling with clunky spreadsheets or overpriced apps.

Built for solo founders, students, and anyone who just wants to know:  
👉 _Where the hell did my money go?_

## 🎯 Context & Goals

Why did I build this?  
Because I wanted a **real SaaS MVP** in my portfolio that wasn’t just “hello world” with a database.  
I wanted something **people actually need** — and a personal expense tracker is the exact type of tool founders, students, freelancers, _everyone_ can relate to.

My goals were twofold:

1. **Learning Goals** –

    - Master Supabase RLS and how to design secure, multi-tenant databases.
    - Build a flexible filtering/aggregation system instead of static, one-size-fits-all queries.
    - Strengthen my SaaS backend muscle: focus on clean endpoints, scalability, and MVP-first thinking.

2. **Real-World Goals** –
    - Have a **convincing SaaS case study** for potential clients.
    - Show I can take an idea from _pain point → polished backend MVP_.
    - Prove I can ship projects quickly without sacrificing quality.

What does success look like?  
👉 A working MVP that feels like it could be launched tomorrow.  
👉 A project that makes potential clients say: _“Damn, this dev knows how to build SaaS backends that actually matter.”_

## 🛑 The Problem

Most expense trackers suck.  
They’re either:

-   Overloaded with features you’ll _never_ use,
-   Locked behind subscriptions that drain your wallet even more,
-   Or just plain boring and painful to use.

The result?  
People give up after 3 days, and the cycle of **“where did my cash go?”** keeps repeating.

I wanted to solve this for myself first, and then for anyone else tired of money slipping through their fingers without a clue.

## ✅ The Solution

I built a **Personal Budget & Expense Tracker** that’s fast, simple, and actually fun to use.  
No fluff. No bloat. No “premium-only” nonsense.

Here’s what it does:

-   🔍 **Track expenses** with just the essentials — amount, category, note, and date.
-   📊 **Aggregate & summarize** spending however you like (by category, date range, or both).
-   🔐 **Secure data** with Supabase policies so users only see their own stuff.
-   🚀 **Easy to seed & scale** — spin it up locally or deploy it live in minutes.

The goal? Keep it **lightweight, flexible, and ridiculously usable**, exactly what I wanted from day one.

## 🛠 Development Process

I didn’t just jump in blind — I broke the build down into clear, no-nonsense steps:

1. **Database First** – Started with a clean schema (`users` & `expenses`) and locked it down with RLS policies.
2. **CRUD Factory** – Built a reusable handler so I don’t rewrite the same boring Create/Get/Update/Delete logic.
3. **Filtering & Pagination** – Added flexible query options (`filter`, `limit`, `page`, `orderBy`) to make the API feel powerful out of the box.
4. **Aggregation** – Instead of hardcoding summaries, I made the system accept options. Now you can slice & dice expenses any way you want.
5. **Seeder Tool** – Whipped up a `seeder.js` to fill the DB with sample data in seconds (because testing without data is pain).
6. **Final Touches** – Error handling, clean responses, and docs in the `README.md` so anyone can spin it up instantly.

The entire process was about keeping it **scalable, developer-friendly, and fun to work with.**

## ✨ Key Features & Highlights

Here’s what makes this MVP a real SaaS-ready backend (not just another “toy project”):

-   **🔑 Authentication-Ready** – RLS policies ensure every expense belongs to the right user. No sneaky data leaks here.
-   **⚡️ CRUD at Scale** – Reusable CRUD factory that works across resources — plug in new tables, and you’re instantly productive.
-   **🎯 Smart Filtering** – Query like a pro with flexible operators (`gt`, `lt`, `eq`, etc.) plus pagination & ordering.
-   **📊 Flexible Aggregations** – Go beyond “monthly summaries.” The aggregation endpoint adapts to whatever options you throw at it.
-   **🧪 Seeder for Speed** – Populate your DB with realistic sample data in seconds. Test like it’s production.
-   **📂 Clean Project Structure** – Organized, modular, and production-ready. No spaghetti code.
-   **🚀 Deploy-Ready** – Works seamlessly with Supabase out of the box, meaning it’s SaaS-deployment friendly.

This isn’t just “expenses in a DB.” It’s a **solid, extensible backend foundation** any founder could build on.

## 🛠 Tech Stack & Tools

Here’s the toolbox I used to bring this project to life:

-   **⚡️ Node.js + Express** – The battle-tested duo for building fast, reliable APIs.
-   **🗄 Supabase (Postgres + Auth)** – My weapon of choice for database + authentication + RLS policies.
-   **📦 npm** – Managing dependencies.
-   **🌍 REST API** – Clean endpoints with flexible query options for maximum usability.
-   **🧑‍💻 JavaScript (ESM)** – Keeping it modern and snappy with ES Modules.
-   **📂 SQL Scripts** – `build.sql` for schema setup, `rls.sql` for security policies.
-   **⚙️ dotenv** – Simple, secure environment variable handling.

This stack strikes the perfect balance: **lean, fast, and 100% practical for MVPs**. No over-engineering, just pure impact.

## ⚔️ Challenges & Lessons Learned

No good project comes without battles. Here’s what I ran into and how I leveled up:

-   **🔒 Row-Level Security (RLS)**  
    At first, it was tricky making sure users could only access _their own_ expenses. Once I nailed the SQL policies, though, I realized how powerful RLS is for SaaS apps.

-   **📊 Flexible Filtering & Aggregation**  
    I didn’t want a boring “get all expenses” endpoint. Designing queryable filters (gt, lt, lte, etc.) and scalable aggregation taught me how to keep APIs _both simple and powerful_.

-   **🐛 Seeder Debugging**  
    Building the seeder was fun until I realized my random date/amount logic was messing up inserts. Fixed it with precision generators — now it works like a charm.

-   **⚡️ Speed vs. Simplicity**  
    I kept fighting the urge to over-engineer. Every time I thought “should I add X fancy feature?” → I reminded myself: _MVP first, shiny extras later._

**Biggest takeaway:** _SaaS MVPs don’t need to be flashy. They need to be functional, secure, and fast to build._

## 📈 Impact & Results

So, what did this project achieve?

-   **A Real SaaS-Ready Backend**  
    This isn’t a toy project. With auth, RLS, flexible queries, and clean aggregation, it’s the kind of backend that could power a production SaaS tomorrow.

-   **Portfolio Firepower**  
    Now when clients ask, _“Can you build a real SaaS MVP?”_ — I don’t just say yes.  
    I show them this. Case closed.

-   **Dev Growth**  
    I leveled up in:

    -   Secure multi-tenant data handling (Supabase + RLS)
    -   Designing queryable APIs (filtering, pagination, aggregation)
    -   Building clean, maintainable CRUD systems

-   **Confidence Boost**  
    Every new project feels less intimidating now. Why? Because I’ve proven to myself I can scope, build, and deliver a **lean, functional MVP** end-to-end.

In short: this project isn’t just an expense tracker. It’s a **statement piece** for my SaaS MVP dev journey.

## 🔍 Reflection & Learning

Looking back, here’s what I took away from this build:

-   **Constraints are blessings.**  
    Sticking to a lean stack (Supabase + Node.js + Express) forced me to be creative, efficient, and practical.

-   **Abstraction matters.**  
    My CRUD factory and flexible query system weren’t just “nice-to-haves.” They made the codebase scalable, readable, and future-proof.

-   **Security can’t be an afterthought.**  
    Row-Level Security (RLS) taught me the importance of designing for multi-tenancy **from day one**.

-   **Done > Perfect.**  
    Could I keep polishing forever? Sure. But shipping this, documenting it, and turning it into a case study is the real win.

This project wasn’t just about tracking expenses. It was about tracking my own **progress as a builder**. 🚀

## ✅ Conclusion & What’s Next

This project started as a simple “let me build a budget tracker”… and turned into a rock-solid **SaaS-ready backend MVP** that I can proudly showcase to clients.

I proved (to myself and future partners) that I can:

-   Take a real-world pain point
-   Scope it down to an MVP
-   Ship it fast, clean, and scalable

But this is just the **first boss battle**. 🎮  
Next up? I’ll be building more SaaS MVPs tackling different B2C problems — each sharper, each more client-ready.

Because in the end, it’s not just about code.  
It’s about **delivering trust, speed, and results** — and that’s what I bring to the table. 🚀
