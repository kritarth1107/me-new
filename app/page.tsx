import React from 'react';
import { ExternalLink, BookOpen } from 'lucide-react';

/**
 * Kritarth Agrawal Portfolio
 * Theme: Architectural Minimalist (White)
 * Stack: React, TypeScript, Tailwind CSS
 */

const SectionTitle = ({ number, title }: { number: string; title: string }) => (
  <h2 className="text-[0.8rem] mt-20 mb-8 tracking-[3px] text-gray-500 uppercase flex items-center after:content-[''] after:flex-1 after:h-[1px] after:bg-gray-200 after:ml-5 font-extrabold">
    {number}. {title}
  </h2>
);

const Tag = ({ text }: { text: string }) => (
  <span className="text-[0.7rem] font-semibold bg-gray-100 px-2 py-1 text-black uppercase tracking-tighter">
    {text}
  </span>
);

const App: React.FC = () => {
  const articles = [
    {
      title: "AI Coding Tools Are Brilliant Prototypers — and Dangerous Architects",
      desc: "Analysis of the architectural risks in AI-generated codebases and the necessity of human-led infrastructure design.",
      link: "https://medium.com/gitconnected/ai-coding-tools-are-brilliant-prototypers-and-dangerous-architects-9f83125ea346",
      source: "Level Up Coding"
    },
    {
      title: "What I Learned Building zkFHE Systems in Production",
      desc: "10,000+ reads. Deep dive into cryptographic optimization.",
      link: "https://medium.com/it-chronicles/what-i-learned-building-zkfhe-systems-in-production-42dfe5afcbee",
      source: "Medium"
    },
    {
      title: "I Built a Database Engine From Scratch in Rust",
      desc: "5,000+ reads. Explaining MVCC and storage engines.",
      link: "https://levelup.gitconnected.com/i-built-a-database-engine-from-scratch-in-rust-heres-what-i-learned-7eadd8679805",
      source: "Level Up Coding"
    },
    {
      title: "Why AI Agents Still Can't Send Money",
      desc: "The infrastructure gap leading to Proovs.",
      link: "https://kritarthagrawal.medium.com/why-ai-agents-still-cant-send-money-the-infrastructure-problem-nobody-s-talking-about-8755aacfc5f4",
      source: "Medium"
    }
  ];

  const projects = [
    {
      meta: "Current // 2026 — Present",
      title: "Proovs",
      desc: "Verifiable authorization infrastructure for AI agents. An OAuth-equivalent protocol for autonomous systems enabling enterprises to cryptographically prove authorization scope and maintain immutable audit trails.",
      tags: ["Cryptography", "Rust", "Distributed Systems", "TypeScript"],
      link: "https://proovs.io"
    },
    {
      meta: "Open Source // 2024",
      title: "GraniteDB",
      desc: "A production-grade NoSQL database engine built from scratch in Rust. Implements ACID transactions (MVCC), Write-Ahead Logging (WAL), and AES-256-GCM encryption.",
      tags: ["Rust", "Database Internals", "Storage Engines"],
      link: "https://github.com/kritarth1107/GraniteDB"
    },
    {
      meta: "Founding // 2021 — 2026",
      title: "Airchains",
      desc: "Blockchain infrastructure company. Raised $1.5M. Built production zkSNARK and FHE systems. Optimized cryptographic proof generation from 30s to <8s.",
      tags: ["zkSNARKs", "FHE", "Go", "Solidity"]
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-black selection:text-white p-5 md:p-20 font-sans"
         style={{
           backgroundImage: `linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)`,
           backgroundSize: '40px 40px'
         }}>
      
      <div className="max-w-[850px] mx-auto bg-white p-6 md:p-10 border border-gray-200 shadow-[20px_20px_0px_#e5e5e5]">
        
        {/* HEADER */}
        <header>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-2">
            Kritarth Agrawal
          </h1>
          <p className="text-lg md:text-xl font-medium mb-5">
            Builder. Writer. Infrastructure obsessed.
          </p>
          
          <div className="flex flex-wrap gap-6 text-[0.8rem] font-mono text-gray-500 mb-8 uppercase tracking-widest">
            <a href="mailto:singhalkritarth@gmail.com" className="hover:text-black border-b border-gray-200 hover:border-black transition-colors">Email</a>
            <a href="https://twitter.com/kritarthagrawal" className="hover:text-black border-b border-gray-200 hover:border-black transition-colors">X / Twitter</a>
            <a href="https://linkedin.com/in/kritarthagrawal" className="hover:text-black border-b border-gray-200 hover:border-black transition-colors">LinkedIn</a>
            <a href="https://kritarthagrawal.medium.com" className="hover:text-black border-b border-gray-200 hover:border-black transition-colors">Medium</a>
            <a href="https://github.com/kritarth1107" className="hover:text-black border-b border-gray-200 hover:border-black transition-colors">GitHub</a>
          </div>

          <div className="bg-gray-50 border-l-4 border-black p-5 font-mono text-sm leading-relaxed">
            <strong className="text-black">[NODE_STATUS]:</strong> Building Proovs (AI Authorization)
          </div>
        </header>

        {/* 01. BACKGROUND */}
        <section>
          <SectionTitle number="01" title="Background" />
          <p className="text-xl text-gray-500 mb-8 max-w-[90%] font-normal">
            I am a technical founder who has spent nine years building infrastructure where trust is the core primitive.
          </p>
          <div className="space-y-4 text-gray-800">
            <p>From zero-knowledge systems to emergency COVID response architectures, I build for environments where failure has life-threatening or systemic consequences. I specialize in the "boring" infrastructure that makes high-stakes technology possible.</p>
            <p><strong>Current Mission:</strong> Bridging the authorization gap in autonomous systems. I'm building Proovs to provide the cryptographic audit trails that AI agents currently lack.</p>
          </div>
        </section>

        {/* 02. PROJECTS */}
        <section>
          <SectionTitle number="02" title="Selected Projects" />
          
          {projects.map((project, idx) => (
            <div key={idx} className="mb-16">
              <div className="font-mono text-[0.75rem] text-gray-500 uppercase tracking-widest mb-3">
                {project.meta}
              </div>
              <h3 className="text-xl font-black uppercase mb-3">{project.title}</h3>
              <p className="mb-4 text-gray-800">{project.desc}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => <Tag key={tag} text={tag} />)}
              </div>
              {project.link && (
                <a href={project.link} className="inline-flex items-center gap-2 border-b border-black font-medium hover:bg-black hover:text-white pb-0.5">
                  Follow the build <ExternalLink size={14} />
                </a>
              )}
            </div>
          ))}

          <div className="mb-16">
            <div className="font-mono text-[0.75rem] text-gray-500 uppercase tracking-widest mb-3">
              Public Sector // 2023
            </div>
            <h3 className="text-xl font-black uppercase mb-3">NFT-Based Land Registry</h3>
            <p className="text-gray-800">Digitized property records across 27,000 acres for NKDA using 500,000 NFTs on Polygon. Featured in <strong>Forbes India</strong> as a landmark case for blockchain-based public trust.</p>
          </div>

          <div className="mb-16">
            <div className="font-mono text-[0.75rem] text-gray-500 uppercase tracking-widest mb-3">
              Emergency Service // 2020
            </div>
            <h3 className="text-xl font-black uppercase mb-3">COVID Authorization System</h3>
            <p className="text-gray-800">Architected system processing 500K+ movement permits during lockdowns. Maintained 99.9% uptime when failures meant delayed medical and essential services.</p>
          </div>
        </section>

        {/* 03. KNOWLEDGE */}
        <section>
          <SectionTitle number="03" title="Knowledge" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {[
              { 
                cat: "Cryptography", 
                items: ["zkSNARKs (Groth16, PLONK)", "FHE (BFV, CKKS)", "Verification Circuits", "Confidential Computing"] 
              },
              { 
                cat: "Systems", 
                items: ["BFT Distributed Networks", "DB Internals (WAL, MVCC)", "High-Concurrency (500K+)", "Cloud Native / K8s"] 
              },
              { 
                cat: "Engineering", 
                items: ["Rust (Systems Engineering)", "TypeScript (SDKs / Tooling)", "Go (Distributed Services)", "Solidity (EVM)"] 
              },
              { 
                cat: "Security", 
                items: ["Zero-Trust Architecture", "AES-256-GCM / Argon2", "Compliance Audit Trails", "Penetration Assessment"] 
              }
            ].map((section, idx) => (
              <div key={idx} className="pt-5 border-t border-gray-200">
                <h4 className="text-sm font-black uppercase mb-4 tracking-tighter">{section.cat}</h4>
                <ul className="space-y-2">
                  {section.items.map(item => (
                    <li key={item} className="flex items-center gap-3 font-mono text-[0.85rem] text-gray-700">
                      <span className="w-3 h-[1px] bg-black"></span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 04. WRITING */}
        <section>
          <SectionTitle number="04" title="Featured Writing" />
          <p className="text-lg text-gray-500 mb-10 max-w-[90%]">15,000+ global readers. Explaining complex infrastructure through public documentation.</p>
          
          <div className="space-y-12">
            {articles.map((article, idx) => (
              <div key={idx} className="group">
                <h3 className="text-xl font-black uppercase mb-2 flex items-center gap-2">
                  {article.title}
                </h3>
                <p className="font-mono text-sm text-gray-500 mb-3">{article.desc}</p>
                <div className="flex items-center gap-4">
                  <span className="text-[0.7rem] uppercase tracking-widest text-gray-400 font-bold">{article.source}</span>
                  <a href={article.link} className="inline-flex items-center gap-1 border-b border-black font-semibold hover:bg-black hover:text-white pb-0.5 text-sm uppercase tracking-tighter">
                    Read Article <BookOpen size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 05. PRINCIPLES */}
        <section>
          <SectionTitle number="05" title="Operating Principles" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div>
              <h4 className="text-sm font-black uppercase mb-3">Problem-First Engineering</h4>
              <p className="text-sm text-gray-700">At Airchains, I optimized for technical elegance. With Proovs, I am prioritizing 20+ enterprise validation conversations before finalizing code. Tech-first dies; problem-first survives.</p>
            </div>
            <div>
              <h4 className="text-sm font-black uppercase mb-3">Critical Infrastructure</h4>
              <p className="text-sm text-gray-700">In government systems, downtime isn't an inconvenience—it's systemic failure. I apply the same gravity to AI authorization that I applied to emergency COVID permits.</p>
            </div>
          </div>
        </section>

        {/* 06. NOW */}
        <section>
          <SectionTitle number="06" title="Now" />
          <p className="font-mono text-xs text-gray-400 mb-6 uppercase italic">Last updated: April 2026</p>
          <ul className="space-y-4 font-mono text-sm">
            <li className="flex items-start gap-3">
              <span className="w-3 h-[1px] bg-black mt-2.5"></span> 
              <span><strong>Building:</strong> Proovs (AI agent authorization). Recruiting early design partners and refining the core protocol.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-3 h-[1px] bg-black mt-2.5"></span> 
              <span><strong>Fundraising:</strong> Actively looking for VC partners for a pre-seed round. <a href="mailto:singhalkritarth@gmail.com" className="border-b border-black hover:bg-black hover:text-white">Contact me</a> if you are investing in infrastructure or autonomous systems.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-3 h-[1px] bg-black mt-2.5"></span> 
              <span><strong>Joining:</strong> Interested in joining an existing high-impact team for ambitious infrastructure challenges.</span>
            </li>
          </ul>
        </section>

        {/* FOOTER */}
        <footer className="mt-32 pt-10 border-t border-gray-200 flex flex-col md:flex-row justify-between gap-5 font-mono text-[0.7rem] text-gray-400 uppercase tracking-widest">
          <div>&copy; 2026 KRITARTH AGRAWAL</div>
          <div>STATUS: ARCH_MIN_REACT_TS_V3.4</div>
        </footer>
      </div>
    </div>
  );
};

export default App;