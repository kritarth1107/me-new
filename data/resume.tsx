import React from "react";
import { Icons } from "@/components/icons";

export interface WorkItem {
  company: string;
  href?: string;
  visitUrl?: string;
  tags: string[];
  badges: string[];
  location: string;
  title: string;
  monogram: string;
  logoUrl?: string;
  accent: string;
  start?: string;
  end: string;
  description: string;
}

export interface ProjectItem {
  title: string;
  logoUrl?: string;
  iconUrl?: string;
  previewUrl?: string;
  href: string;
  dates: string;
  active: boolean;
  description: string;
  technologies: string[];
  accent: string;
  eyebrow: string;
  links: {
    type: "Website" | "Source";
    href: string;
  }[];
}

export interface ArticleItem {
  slug: string;
  title: string;
  date: string;
  displayDate: string;
  publication: string;
  description: string;
  href: string;
  tags: string[];
  reads?: string;
  coverImage?: string;
}

export const DATA = {
  name: "Kritarth Agrawal",
  firstName: "Kritarth",
  initials: "KA",
  url: "https://kritarthagrawal.com",
  location: "Bengaluru, India",
  locationLink: "https://www.google.com/maps/place/Bengaluru",
  heroTitle: "Hi, I'm Kritarth",
  description:
    "Technical founder & systems engineer. Building AI care infrastructure at Kavach and verifiable privacy cores for autonomous agents.",
  summary:
    "I am a technical founder who has spent nine years building infrastructure where trust is the core primitive—from [zero-knowledge and FHE systems](https://medium.com/it-chronicles/what-i-learned-building-zkfhe-systems-in-production-42dfe5afcbee) to emergency COVID response architectures. Currently building [Kavach CareOS](https://kavach.care), an AI care companion for families in India, alongside fast local cryptography and security tooling in Rust, Go, and TypeScript. I also share lessons from production systems with 15,000+ readers on [Medium](https://kritarthagrawal.medium.com/).",
  avatarUrl: "/me.jpg",
  email: "admin@kritarthagrawal.com",
  navbar: [
    { href: "/", label: "Home" },
  ],
  contact: {
    email: "admin@kritarthagrawal.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/kritarth1107",
        icon: Icons.github,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/kritarthagrawal/",
        icon: Icons.linkedin,
      },
      X: {
        name: "X",
        url: "https://x.com/KritarthAgrawal",
        icon: Icons.x,
      },
      Medium: {
        name: "Medium",
        url: "https://kritarthagrawal.medium.com/",
        icon: Icons.medium,
      },
    },
  },

  skills: [
    { name: "Rust", icon: Icons.rust },
    { name: "TypeScript", icon: Icons.typescript },
    { name: "Go", icon: Icons.go },
    { name: "Solidity", icon: Icons.solidity },
    { name: "Python", icon: Icons.python },
    { name: "Kotlin", icon: Icons.kotlin },
    { name: "React", icon: Icons.react },
    { name: "Next.js", icon: Icons.nextjs },
    { name: "Node.js", icon: Icons.nodejs },
    { name: "PostgreSQL", icon: Icons.postgres },
    { name: "Docker", icon: Icons.docker },
    { name: "Kubernetes", icon: Icons.kubernetes },
    { name: "zkSNARKs & FHE", icon: Icons.zk },
    { name: "AI Agents", icon: Icons.ai },
  ],

  work: [
    {
      company: "Kavach Care",
      visitUrl: "https://kavach.care",
      tags: ["AI Care", "Healthcare", "WhatsApp"],
      href: "https://kavach.care",
      badges: ["Full-time", "On-site"],
      location: "Bengaluru, Karnataka, India",
      title: "Co-founder & CTO",
      monogram: "K.",
      logoUrl: "/kavach-logo.png",
      accent: "#18181b",
      start: "Jul 2026",
      end: "Present",
      description:
        "Building Kavach CareOS, an AI care companion that helps families coordinate medicines, reports, and daily care through familiar WhatsApp conversations.",
    },
    {
      company: "Zeroknow Technologies",
      tags: ["AI Research", "AI Development", "R&D"],
      badges: [],
      location: "Raipur, Chhattisgarh, India",
      title: "Director",
      monogram: "Z",
      logoUrl: "/zeroknow-logo.svg",
      accent: "#c6e949",
      start: "May 2026",
      end: "Present",
      description: "Directing research and development at Zeroknow, an AI agency focused on exploring emerging methods and building practical AI applications.",
    },

    {
      company: "Stealth Startup",
      tags: ["Privacy", "Security", "AI Agents"],
      href: "https://github.com/kritarth1107",
      badges: ["Full-time", "Remote"],
      location: "San Francisco Bay Area",
      title: "Founder",
      monogram: "S",
      logoUrl: "/kavach-icon.png",
      accent: "#09090b",
      start: "Jan 2026",
      end: "Present",
      description:
        "Building local, verifiable privacy and security tools that let autonomous agents use data and services within clear, provable permissions.",
    },
    {
      company: "Airchains",
      visitUrl: "https://airchains.io",
      tags: ["Blockchain", "Privacy Infrastructure", "Engineering"],
      href: "https://airchains.io",
      badges: ["Full-time"],
      location: "Dubai, United Arab Emirates",
      title: "Co-founder & CTO",
      monogram: "A",
      logoUrl: "/airchains-icon.png",
      accent: "#111827",
      start: "Dec 2021",
      end: "Jul 2025",
      description:
        "Co-founded and led engineering for blockchain and privacy infrastructure, including proof-generation improvements from 30 seconds to under 8 seconds.",
    },
    {
      company: "Nirala Wealth",
      visitUrl: "https://www.niralawealth.com/",
      tags: ["WealthTech", "Fintech", "Advisory"],
      href: "https://www.niralawealth.com/",
      badges: ["Part-time", "Remote"],
      location: "Remote",
      title: "Technical Advisor",
      monogram: "NW",
      logoUrl: "/nirala-wealth.png",
      accent: "#1e3a8a",
      start: "Nov 2022",
      end: "May 2024",
      description:
        "Advised on secure, paperless investment workflows and the technology supporting wealth-management operations and customer experiences.",
    },
    {
      company: "Retcons Technology",
      visitUrl: "https://retcons.in/",
      tags: ["GovTech", "Enterprise Software", "Engineering"],
      href: "https://retcons.in/",
      badges: ["Full-time"],
      location: "Raipur, Chhattisgarh, India",
      title: "Chief Technical Officer",
      monogram: "RT",
      logoUrl: "/retcons.png",
      accent: "#27272a",
      start: "May 2020",
      end: "Aug 2022",
      description:
        "Led delivery of government and enterprise software, including high-volume COVID movement-permit systems designed for reliable public use.",
    },
    {
      company: "Blockchain District Hyderabad",
      tags: ["Blockchain", "Community", "Cryptography"],
      href: "https://www.linkedin.com/in/kritarthagrawal/",
      badges: ["Freelance"],
      location: "Hyderabad, Telangana, India",
      title: "Member",
      monogram: "BD",
      logoUrl: "/blockchain-district.png",
      accent: "#0f766e",
      start: "Jun 2021",
      end: "Oct 2021",
      description:
        "Contributed to blockchain and cryptography initiatives, engaging with Hyderabad’s startup and developer community around emerging technologies.",
    },
    {
      company: "Social Ninja",
      visitUrl: "https://socialninja.in/",
      tags: ["Android", "Mobile Development", "Digital Agency"],
      href: "https://socialninja.in/",
      badges: [],
      location: "Raipur, Chhattisgarh, India",
      title: "Android Developer",
      monogram: "SN",
      logoUrl: "/socialninja-logo.png",
      accent: "#111827",
      start: "Aug 2018",
      end: "Dec 2019",
      description: "Developed Android applications for agency clients, contributing to mobile product features and software delivery across customer projects.",
    },
    {
      company: "Freelance Application Development",
      tags: ["Android", "Web Development", "Full-Stack"],
      href: "https://www.linkedin.com/in/kritarthagrawal/",
      badges: ["Freelance"],
      location: "India",
      title: "Full-Stack & Mobile Engineer",
      monogram: "FA",
      logoUrl: "/kavach-icon.png",
      accent: "#475569",
      start: "Jan 2018",
      end: "May 2020",
      description:
        "Delivered web and mobile products for businesses and startups, taking projects from early requirements through implementation and launch.",
    },
  ] satisfies WorkItem[],

  projects: [
    {
      title: "PocketHunter",
      logoUrl: "/pockethunter-logo.png",
      href: "https://github.com/kritarth1107/pockethunter",
      dates: "Nov 2026",
      active: true,
      eyebrow: "CRYPTO FORENSICS",
      accent: "#1e293b",
      description:
        "Pen-drive cryptocurrency forensics for Windows and Linux. Collects crypto artifacts and evidence from target machines without installing anything, then analyzes it cleanly on the investigator's PC.",
      technologies: ["Go", "TypeScript", "Forensics", "Incident Response", "CLI"],
      links: [
        { type: "Website", href: "https://pockethunter.kritarthagrawal.com" },
        { type: "Source", href: "https://github.com/kritarth1107/pockethunter" },
      ],
    },
    {
      title: "Lurkwire",
      logoUrl: "/lurkwire-wordmark-light.svg",
      iconUrl: "/lurkwire-icon.svg",
      previewUrl: "/project-previews/lurkwire-command-palette.png",
      href: "https://github.com/kritarth1107/lurkwire",
      dates: "Nov 2026",
      active: true,
      eyebrow: "AI SECURITY BROWSER",
      accent: "#18181b",
      description:
        "An AI-native security browser for developers, pentesters, and bug bounty hunters. Combines Chromium with an intercepting MITM proxy, Repeater, fuzzer, scanner, and local or BYO LLMs.",
      technologies: ["TypeScript", "Electron", "MITM Proxy", "AppSec", "LLM"],
      links: [{ type: "Source", href: "https://github.com/kritarth1107/lurkwire" }],
    },
    {
      title: "Proovs",
      logoUrl: "/proovs-wordmark-light.svg",
      iconUrl: "/proovs-icon.svg",
      href: "https://proovs.tech",
      dates: "2026",
      active: true,
      eyebrow: "VERIFIABLE AI AUTHORIZATION",
      accent: "#312e81",
      description:
        "An OAuth-like authorization protocol for autonomous agents. Proovs lets an agent cryptographically prove the scope of its permission, with an immutable audit trail.",
      technologies: ["AI Agents", "Cryptography", "Authorization"],
      links: [{ type: "Website", href: "https://proovs.tech" }],
    },
    {
      title: "GraniteDB",
      logoUrl: "/granitedb-wordmark.png",
      iconUrl: "/granitedb-stone.png",
      href: "https://github.com/kritarth1107/GraniteDB",
      dates: "May 2025 - Present",
      active: true,
      eyebrow: "RUST STORAGE ENGINE",
      accent: "#292524",
      description:
        "A tree-architecture memory database for AI agents and document-oriented NoSQL engine built from scratch in Rust. Implements crash-safe write-ahead logging (WAL), snapshots, MVCC, and AES-256-GCM encryption.",
      technologies: ["Rust", "WAL", "MVCC", "AES-256-GCM", "Agent Memory"],
      links: [{ type: "Source", href: "https://github.com/kritarth1107/GraniteDB" }],
    },
    {
      title: "Airchains Junction",
      iconUrl: "/airchains-icon.png",
      href: "https://github.com/airchains-network/junction",
      dates: "Airchains",
      active: true,
      eyebrow: "BLOCKCHAIN SETTLEMENT LAYER",
      accent: "#111827",
      description:
        "Airchains’ settlement layer for coordinating rollups, with WASM smart contract support, batch verification, and IBC integration.",
      technologies: ["Go", "Cosmos SDK", "WASM", "Rollups", "IBC"],
      links: [{ type: "Source", href: "https://github.com/airchains-network/junction" }],
    },
    {
      title: "Mahajaan",
      logoUrl: "/mahajaan-logo.svg",
      iconUrl: "/mahajaan-favicon.ico",
      previewUrl: "/project-previews/mahajaan.png",
      href: "https://mahajaan.com/",
      dates: "2026",
      active: true,
      eyebrow: "RETAIL ERP & AI",
      accent: "#14532d",
      description:
        "An AI-powered retail ERP for Indian shops, bringing GST billing and POS, inventory, party ledgers, purchases, reports, and staff workflows into one dashboard—with Hindi and English AI insights.",
      technologies: ["GST Billing", "POS", "Inventory", "Khata Ledger", "Hindi/English AI"],
      links: [{ type: "Website", href: "https://mahajaan.com/" }],
    },
    {
      title: "DoqSeal",
      logoUrl: "/doqseal-logo-light.svg",
      href: "https://github.com/kritarth1107/doqseal-ai-engine",
      dates: "Mar 2026 - Sep 2026",
      active: true,
      eyebrow: "DOCUMENT INTELLIGENCE",
      accent: "#1e1b4b",
      description:
        "Document intelligence platform for diagnostic centres and ops teams. Converts uploaded PDFs and medical scans into structured data via Indic OCR, VLMs, and LangGraph-powered RAG chat.",
      technologies: ["Python", "TypeScript", "Indic OCR", "LangGraph", "RAG"],
      links: [],
    },
    {
      title: "Agent Cryptography Cores",
      href: "https://github.com/kritarth1107/FormProof",
      dates: "Sep 2026 - Oct 2026",
      active: true,
      eyebrow: "VERIFIABLE AI INFRA",
      accent: "#311042",
      description:
        "In-process Rust libraries for autonomous agents: Groth16 JSON schema proofs (FormProof), sparse Merkle non-membership (Absence), DH-PSI memory overlap (BlindOverlap), PIR retrieval (BlindDex), macaroon tokens (toolgate), and Continuum.",
      technologies: ["Rust", "Groth16", "Sparse Merkle", "DH-PSI", "MCP"],
      links: [{ type: "Source", href: "https://github.com/kritarth1107/FormProof" }],
    },
    {
      title: "Pocketstore",
      iconUrl: "/pocketstore-icon.svg",
      href: "https://github.com/kritarth1107/pocketstore",
      dates: "Apr 2025 - Oct 2026",
      active: true,
      eyebrow: "OPEN SOURCE NPM",
      accent: "#0c4a6e",
      description:
        "Lightweight, zero-dependency, type-safe storage library (@m4dm4x/pocketstore) for browser and Node.js/SSR environments with key namespacing, TTL expiration, and optional obfuscation.",
      technologies: ["TypeScript", "Node.js", "SSR", "localStorage", "npm"],
      links: [],
    },
  ] satisfies ProjectItem[],

  articles: [
    {
      slug: "tools-i-actually-use",
      title: "Tools I Actually Use, Not Tools With Good Marketing",
      date: "2026-05-07",
      displayDate: "May 7, 2026",
      publication: "Medium",
      description:
        "A builder's honest take on the dev tools that disappeared into my workflow—Bruno, Playwright, Temporal, Claude Code, Linear, and Sentry.",
      href: "https://kritarthagrawal.medium.com/tools-i-actually-use-not-tools-with-good-marketing-3ff3f65bedc8",
      coverImage: "https://cdn-images-1.medium.com/max/1024/1*-S7-zl6hwslQY1g57dxD5w.png",
      tags: ["DevTools", "Workflow", "Engineering"],
    },
    {
      slug: "interviewed-40-ctos-ai-agent-security",
      title: "I Interviewed 40 CTOs About AI Agent Security. Here's What Scared Them",
      date: "2026-04-24",
      displayDate: "Apr 24, 2026",
      publication: "Beyond Localhost",
      description:
        "Lessons from three months of conversations with CTOs on AI authorization, zero-knowledge boundaries, and agent tool-call risk.",
      href: "https://medium.com/beyond-localhost/i-interviewed-40-ctos-about-ai-agent-security-heres-what-scared-them-69c72d7194da",
      coverImage: "https://miro.medium.com/v2/resize:fit:900/format:webp/1*Iklr61h_dvMNRGiQNGLQQg.png",
      tags: ["AI Agents", "Authorization", "Security"],
    },
    {
      slug: "ai-coding-tools-brilliant-prototypers",
      title: "AI Coding Tools Are Brilliant Prototypers — and Dangerous Architects",
      date: "2026-03-30",
      displayDate: "Mar 30, 2026",
      publication: "Level Up Coding",
      description:
        "Why vibe-coding your way to production is a bet you'll probably lose, and why human-led infrastructure design remains non-negotiable.",
      href: "https://levelup.gitconnected.com/ai-coding-tools-are-brilliant-prototypers-and-dangerous-architects-9f83125ea346",
      coverImage: "https://miro.medium.com/v2/resize:fit:900/format:webp/1*aln819d1o9kDiyLKuT6MnQ.png",
      tags: ["AI Infrastructure", "Architecture", "Engineering"],
    },
    {
      slug: "database-engine-from-scratch-in-rust",
      title: "I Built a Database Engine From Scratch in Rust. Here's What I Learned.",
      date: "2026-03-13",
      displayDate: "Mar 13, 2026",
      publication: "Level Up Coding",
      reads: "5,000+ reads",
      description:
        "Building GraniteDB from scratch in Rust—storage engines, write-ahead logs, MVCC, and what breaks when you write a database yourself.",
      href: "https://levelup.gitconnected.com/i-built-a-database-engine-from-scratch-in-rust-heres-what-i-learned-7eadd8679805",
      coverImage: "https://miro.medium.com/v2/resize:fit:900/format:webp/1*_OAojiZiLJJ5RyMxcV_Wog.png",
      tags: ["Rust", "Databases", "GraniteDB"],
    },
    {
      slug: "zkfhe-systems-in-production",
      title: "What I Learned Building zkFHE Systems in Production",
      date: "2026-02-27",
      displayDate: "Feb 27, 2026",
      publication: "IT Chronicles",
      reads: "10,000+ reads",
      description:
        "Moving beyond research papers to implement zero-knowledge fully homomorphic encryption for real-world privacy layers.",
      href: "https://medium.com/it-chronicles/what-i-learned-building-zkfhe-systems-in-production-42dfe5afcbee",
      coverImage: "https://cdn-images-1.medium.com/max/1024/1*k0Xyt717bJ_57fOfo-DwQw.jpeg",
      tags: ["zkFHE", "Cryptography", "Privacy"],
    },
    {
      slug: "why-ai-agents-cant-send-money",
      title: "Why AI Agents Still Can't Send Money, the Infrastructure Problem Nobody's Talking About",
      date: "2026-02-18",
      displayDate: "Feb 18, 2026",
      publication: "Medium",
      description:
        "Cross-border payments, stablecoins, and why autonomous agents expose every gap in payment authorization and rails.",
      href: "https://kritarthagrawal.medium.com/why-ai-agents-still-cant-send-money-the-infrastructure-problem-nobody-s-talking-about-8755aacfc5f4",
      coverImage: "https://miro.medium.com/v2/resize:fit:900/format:webp/1*7o7CX0Rx66DS4OKkt821oQ.png",
      tags: ["AI Payments", "Stablecoins", "Agents"],
    },
    {
      slug: "money-moves-people-dont",
      title: "Money Moves. People Don't. And That's the Problem",
      date: "2026-02-07",
      displayDate: "Feb 7, 2026",
      publication: "Medium",
      description:
        "Examining global remittance friction, stablecoin rails, and privacy-preserving financial infrastructure.",
      href: "https://kritarthagrawal.medium.com/money-moves-people-dont-and-that-s-the-problem-bbc9f0267b02",
      coverImage: "https://cdn-images-1.medium.com/max/1024/1*B0h96q76YGHsvMvGMEfY1g.png",
      tags: ["Remittances", "Fintech", "Privacy"],
    },
    {
      slug: "pocketstore-localstorage-session-management",
      title: "Pocketstore: A Modern Take on LocalStorage & Session Management in JavaScript/TypeScript",
      date: "2025-04-18",
      displayDate: "Apr 18, 2025",
      publication: "Medium",
      description:
        "Why browser storage needs built-in TTL expiration, SSR-safe fallbacks, namespacing, and clean TypeScript ergonomics.",
      href: "https://kritarthagrawal.medium.com/pocketstore-a-modern-take-on-localstorage-session-management-in-javascript-typescript-68d9e0fa239e",
      coverImage: "https://cdn-images-1.medium.com/max/1024/1*hy-w9FbnT3rYABgOA9Evbg.png",
      tags: ["TypeScript", "Open Source", "Pocketstore"],
    },
    {
      slug: "quantum-cryptography-blockchain-savior",
      title: "Quantum Cryptography: The Blockchain Savior We Never Knew We Needed",
      date: "2024-12-11",
      displayDate: "Dec 11, 2024",
      publication: "Medium",
      description:
        "Exploring post-quantum cryptography, quantum-resistant keys, and how distributed ledgers prepare for quantum threats.",
      href: "https://kritarthagrawal.medium.com/quantum-cryptography-the-blockchain-savior-we-never-knew-we-needed-58c1b76d0cf6",
      coverImage: "https://cdn-images-1.medium.com/max/1024/1*MNfMtpAnf_n7nyCUeB32ow.png",
      tags: ["Post-Quantum", "zkFHE", "Blockchain"],
    },
    {
      slug: "secret-sauce-blockchain-confidentiality",
      title: "The Secret Sauce for Blockchain Confidentiality",
      date: "2024-11-29",
      displayDate: "Nov 29, 2024",
      publication: "Medium",
      description:
        "How fully homomorphic encryption and zero-knowledge proofs unlock confidential computation for finance, healthcare, and enterprise.",
      href: "https://kritarthagrawal.medium.com/the-secret-sauce-for-blockchain-confidentiality-068fefc27536",
      coverImage: "https://cdn-images-1.medium.com/max/480/1*NqTiGx2RO8cnrjMFq2aPSw.gif",
      tags: ["FHE", "Confidentiality", "Blockchain"],
    },
  ] satisfies ArticleItem[],
};

