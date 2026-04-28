'use client';

import { useState } from 'react';

const problems = [
  {
    id: 'PS1',
    theme: 'Agriculture, FoodTech & Rural Development',
    title: 'Mobile App for Direct Market Access for Farmers',
    description:
      'Farmers often face challenges in accessing markets, leading to lower income due to middlemen. This gap restricts their ability to sell produce at fair prices. Create a mobile application that connects farmers directly with consumers and retailers. The app should include features for listing produce, negotiating prices, and managing transactions, thereby reducing dependence on intermediaries. Expected Solution: A user-friendly mobile platform that enables farmers to showcase their products and connect with buyers directly, enhancing their income potential.',
  },
  {
    id: 'PS2',
    theme: 'Agriculture, FoodTech & Rural Development',
    title: 'Farmers Disease Diagnostic/Reporting Portal Mobile Portal AI Based',
    description:
      'Agricultural productivity and food security are heavily dependent on the health of crops and livestock. Farmers, especially in remote or resource-limited areas, often face challenges in diagnosing and reporting diseases. A mobile portal powered by Artificial Intelligence (AI) for disease diagnosis and reporting can revolutionize how farmers manage animal and plant health. Integrate AI-based software with existing NDLM to allow farmers to submit images and descriptions of disease signs and symptoms. The AI will generate suspected disease/condition reports with preventive measures and send alerts to veterinarians.',
  },
  {
    id: 'PS3',
    theme: 'Blockchain & Cybersecurity',
    title: 'DDoS Protection System for Cloud: Architecture and Tool',
    description:
      'Many organizations are using Cloud for hosting their web applications. The attackers can try to attack these webservers for achieving Denial of Service attack. Distributed Denial-of-Service (DDoS) attack is a malicious attempt to disrupt the normal traffic of a targeted server, service or network. A solution needs to be built by suitably designing the cloud architecture and developing tool(s) to automatically detect and recover from the DDoS attack. Expected Solution: A set of developed tool(s) along with a suitable Cloud architecture to be demonstrated. The demonstrated website should be protected well against different types of DDoS attack.',
  },
  {
    id: 'PS4',
    theme: 'Blockchain & Cybersecurity',
    title: 'Software solutions to identify users behind Telegram, WhatsApp and Instagram based drug trafficking',
    description:
      'Use of encrypted messaging/social media apps like Telegram, WhatsApp and Instagram for drug trafficking are on the rise. Channels operating on Telegram and WhatsApp and Instagram handles are blatantly being misused by drug traffickers for offering various narcotic drugs and Psychotropic substances for sale. Expected Solution: Development of a software solution to identify live Telegram and WhatsApp channels/bots and Instagram handles that are offering drugs for sale in India. Solution also should focus on triangulating identifiable parameters like IP address, mobile number, email id etc of the users behind the channel/bot/handle.',
  },
  {
    id: 'PS5',
    theme: 'Blockchain & Cybersecurity',
    title: 'Recovery of Deleted Data and Associated Metadata from XFS and Btrfs Filesystems',
    description:
      'Digital evidence has become increasingly crucial in forensic investigations. The recovery of deleted data from storage devices is essential for reconstructing timelines, identifying suspects, and uncovering critical information. Modern file systems like XFS and Btrfs, designed for performance and reliability, employ complex data structures that pose significant challenges for data recovery. Expected Solution: An ideal solution would be a comprehensive data recovery technique specifically designed for XFS and Btrfs file systems that can efficiently recover deleted data, support a wide range of file types, and extract complete metadata.',
  },
  {
    id: 'PS6',
    theme: 'Clean & Green Technology',
    title: 'Use of Digital Technology to calculate Water Footprints for different Agricultural Products',
    description:
      'The water footprint measures the amount of water used to produce each of the goods and services we use. The water footprint helps us understand for what purposes our limited freshwater resources are being consumed. The increase in the amount of non-available water due to pollution and scarce groundwater level has added more water footprints. Expected Solution: By using digital technologies like AI, Big Data, Blockchain etc., a user friendly app or website may be developed which can provide the water footprints of different items/final products by feeding little inputs like name, or just by scanning through camera like Google lens. The app should support local languages.',
  },
  {
    id: 'PS7',
    theme: 'Clean & Green Technology',
    title: 'Downscaling of Satellite based air quality map using AI/ML',
    description:
      'Develop an AI/ML (Artificial Intelligence/Machine Learning) model to generate fine spatial resolution air quality map from coarse resolution satellite data. It should utilise existing python-based ML libraries. Developed model need to be validated with unseen independent data. Challenge: To utilise large satellite data having gaps under cloudy conditions, To select suitable ML algorithm and ensure optimal fitting of ML model for desired accuracy. Desired Outcome: Fine resolution air quality map of NO2.',
  },
  {
    id: 'PS8',
    theme: 'MedTech / BioTech / HealthTech',
    title: 'Online testing and monitoring of quality of medicines and consumables',
    description:
      'Suitable technological module for testing and monitoring of quality of medicines and consumables being received in hospitals would be required so that the system ensures necessary compliance and rejection of low quality supplies without manual intervention. The system should automate the quality assurance process.',
  },
  {
    id: 'PS9',
    theme: 'MedTech / BioTech / HealthTech',
    title: 'Drug Inventory and supply chain Tracking system',
    description:
      'With the aim to provide "Right Quantity of Right Product on Right Place on Right Time in Right Condition at Right Cost for Right People" and also to streamline the distribution of drugs to institutions and ensure availability of drugs at all times. To improve efficiency and effectiveness of procurement and distribution systems through robust quality controls, To provide dashboard based online monitoring of all activities at each level, Tracking of vendor activities like preparation of Supply Order, Shipment etc.',
  },
  {
    id: 'PS10',
    theme: 'MedTech / BioTech / HealthTech',
    title: 'Software for Speech Language Therapy Clinical Services',
    description:
      'The rehabilitation institutes involved in this activity face high therapy cases load and more number of student therapists with less number of therapy supervisors. Clinical services with respect to speech language therapy begins with patient allocation to the therapist. The therapist then prepares therapy plan with goals and activities. Expected Solution: The process needs to become digitized with the use of software where in right from the allocation of cases, therapy related documentation by both therapist and supervisor, clinical evaluation of therapy, feedback and clinical rating can be performed.',
  },
  {
    id: 'PS11',
    theme: 'Smart Education',
    title: 'Automated System for Career Advancements of the Faculties of Higher Education',
    description:
      'This problem requires an innovative approach to enhance the efficiency and transparency of faculty self-appraisal in the university settings. Through a robust web-based platform, the system should address the complexities associated with traditional evaluation processes. It should capture and manage intricate details of faculty activities, encompassing research publications, event participation, seminars, projects, and lectures. Expected Solutions: The primary objectives are to alleviate the challenges inherent in traditional paper-based processes and streamline faculty self-appraisal.',
  },
  {
    id: 'PS12',
    theme: 'Smart Education',
    title: 'Learning path dashboard for enhancing skills',
    description:
      'For a simplified and initial solution, input (publication record) can be provided in a consolidated single .bibtex file. Instructor shall have educational resources files in different formats like pdf, word, etc. The proposed solution should be able to: Display different reading statistics like reading time of a particular topic and total finishing time of a particular skill. The instructor should be able to easily create a learning path along with incorporating learning resources including videos. Progress made by the learner should be continuously updated.',
  },
  {
    id: 'PS13',
    theme: 'Open Innovation',
    title: 'Open Innovation Challenge',
    description:
      'This is an open innovation problem statement category. Teams are welcome to identify and propose innovative solutions to real-world challenges not covered by the predefined problem statements. Your solution should demonstrate creativity, feasibility, and impact. Focus on identifying critical problems in any domain and proposing technology-driven solutions.',
  },
];

export default function Home() {
  const [openId, setOpenId] = useState<string | null>(null);

  const togglePS = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>ZYNK — Industry Based Hackathon 2026</title>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Barlow+Condensed:wght@300;400;600;700;800;900&family=Barlow:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        <style>{`
          :root {
            --blue: #1A8CFF;
            --blue-bright: #4DAAFF;
            --blue-glow: rgba(26,140,255,0.25);
            --blue-dim: #0d5fa3;
            --dark: #080C12;
            --dark-2: #0E1520;
            --dark-3: #14202E;
            --dark-card: #111926;
            --white: #F0F5FF;
            --grey: #7A8FAA;
            --accent: #00FFCC;
            --accent-dim: rgba(0,255,204,0.15);
            --border: rgba(26,140,255,0.2);
          }

          *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
          html { scroll-behavior: smooth; }
          body {
            background: var(--dark);
            color: var(--white);
            font-family: 'Barlow', sans-serif;
            overflow-x: hidden;
            line-height: 1.6;
          }

          body::before {
            content: '';
            position: fixed; inset: 0;
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E");
            opacity: 0.025;
            pointer-events: none;
            z-index: 0;
          }

          .grid-bg {
            position: fixed; inset: 0;
            background-image:
              linear-gradient(rgba(26,140,255,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(26,140,255,0.04) 1px, transparent 1px);
            background-size: 60px 60px;
            pointer-events: none;
            z-index: 0;
          }

          section, header, footer, nav { position: relative; z-index: 1; }

          nav {
            position: fixed; top: 0; left: 0; right: 0;
            z-index: 100;
            display: flex; align-items: center; justify-content: space-between;
            padding: 1rem 4rem;
            background: rgba(8,12,18,0.85);
            backdrop-filter: blur(20px);
            border-bottom: 1px solid var(--border);
          }

          .nav-logo {
            font-family: 'Barlow Condensed', sans-serif;
            font-weight: 900; font-size: 1.6rem;
            letter-spacing: 0.12em;
            color: var(--blue);
            text-transform: uppercase;
          }

          .nav-tag {
            font-family: 'Space Mono', monospace;
            font-size: 0.65rem;
            color: var(--grey);
            letter-spacing: 0.15em;
            text-transform: uppercase;
          }

          .nav-cta {
            font-family: 'Space Mono', monospace;
            font-size: 0.7rem;
            padding: 0.5rem 1.2rem;
            border: 1px solid var(--blue);
            color: var(--blue);
            text-decoration: none;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            transition: all 0.2s;
            background: none;
            cursor: pointer;
          }
          .nav-cta:hover { background: var(--blue); color: var(--dark); }

          #hero {
            min-height: 100vh;
            display: flex; flex-direction: column; justify-content: center; align-items: center;
            text-align: center;
            padding: 8rem 2rem 4rem;
            position: relative;
            overflow: hidden;
          }

          .hero-glow {
            position: absolute;
            width: 700px; height: 700px;
            background: radial-gradient(circle, rgba(26,140,255,0.15) 0%, transparent 65%);
            top: 50%; left: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
          }

          .hero-pill {
            display: inline-flex; align-items: center; gap: 0.5rem;
            background: var(--dark-3);
            border: 1px solid var(--border);
            padding: 0.4rem 1rem;
            border-radius: 100px;
            font-family: 'Space Mono', monospace;
            font-size: 0.65rem;
            letter-spacing: 0.15em;
            text-transform: uppercase;
            color: var(--blue-bright);
            margin-bottom: 2rem;
            animation: fadeUp 0.8s ease both;
          }

          .hero-pill::before {
            content: '';
            width: 6px; height: 6px;
            background: var(--accent);
            border-radius: 50%;
            animation: pulse 2s infinite;
          }

          @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.4; transform: scale(0.8); }
          }

          .hero-super {
            font-family: 'Barlow Condensed', sans-serif;
            font-weight: 300;
            font-size: clamp(0.9rem, 2vw, 1.2rem);
            letter-spacing: 0.5em;
            text-transform: uppercase;
            color: var(--grey);
            margin-bottom: 0.5rem;
            animation: fadeUp 0.8s 0.1s ease both;
          }

          .hero-title {
            font-family: 'Barlow Condensed', sans-serif;
            font-weight: 900;
            font-size: clamp(5rem, 18vw, 14rem);
            line-height: 0.88;
            letter-spacing: -0.01em;
            text-transform: uppercase;
            background: linear-gradient(135deg, #fff 30%, var(--blue-bright) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: fadeUp 0.8s 0.2s ease both;
          }

          .hero-subtitle {
            font-family: 'Barlow Condensed', sans-serif;
            font-weight: 600;
            font-size: clamp(1rem, 3vw, 1.8rem);
            letter-spacing: 0.3em;
            text-transform: uppercase;
            color: var(--blue);
            margin-top: 0.5rem;
            animation: fadeUp 0.8s 0.3s ease both;
          }

          .hero-tagline {
            margin-top: 2rem;
            font-weight: 300;
            font-size: clamp(0.9rem, 1.5vw, 1.1rem);
            color: var(--grey);
            letter-spacing: 0.05em;
            animation: fadeUp 0.8s 0.4s ease both;
          }

          .hero-tagline span { color: var(--white); font-weight: 500; }

          .hero-event-bar {
            margin-top: 3rem;
            display: flex; gap: 2px;
            animation: fadeUp 0.8s 0.5s ease both;
          }

          .event-chip {
            background: var(--dark-card);
            border: 1px solid var(--border);
            padding: 0.8rem 1.5rem;
            display: flex; flex-direction: column; align-items: center;
            gap: 0.2rem;
          }

          .event-chip:first-child { border-radius: 8px 0 0 8px; }
          .event-chip:last-child { border-radius: 0 8px 8px 0; }

          .chip-label {
            font-family: 'Space Mono', monospace;
            font-size: 0.55rem;
            letter-spacing: 0.2em;
            text-transform: uppercase;
            color: var(--blue);
          }

          .chip-value {
            font-family: 'Barlow Condensed', sans-serif;
            font-weight: 700;
            font-size: 1rem;
            letter-spacing: 0.05em;
            text-transform: uppercase;
          }

          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(24px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .section-label {
            font-family: 'Space Mono', monospace;
            font-size: 0.6rem;
            letter-spacing: 0.25em;
            text-transform: uppercase;
            color: var(--blue);
            display: flex; align-items: center; gap: 0.8rem;
            margin-bottom: 1.5rem;
          }

          .section-label::after {
            content: '';
            height: 1px;
            flex: 1;
            max-width: 60px;
            background: var(--blue);
            opacity: 0.4;
          }

          .section-title {
            font-family: 'Barlow Condensed', sans-serif;
            font-weight: 800;
            font-size: clamp(2.5rem, 6vw, 4.5rem);
            line-height: 0.95;
            text-transform: uppercase;
            letter-spacing: -0.01em;
          }

          #problems {
            padding: 8rem 4rem;
            background: var(--dark-2);
            border-top: 1px solid var(--border);
          }

          .problems-inner { max-width: 1400px; margin: 0 auto; }

          .problems-intro {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
            align-items: end;
            margin-bottom: 4rem;
          }

          .problems-desc {
            color: var(--grey);
            font-size: 1rem;
            line-height: 1.8;
            font-weight: 300;
          }

          .ps-grid {
            display: flex;
            flex-direction: column;
            gap: 2px;
          }

          .ps-card {
            background: var(--dark-card);
            border: 1px solid var(--border);
            padding: 2rem 2.5rem;
            display: grid;
            grid-template-columns: auto 1fr auto;
            gap: 2rem;
            align-items: center;
            cursor: pointer;
            transition: all 0.3s;
            position: relative;
            overflow: hidden;
          }

          .ps-card::before {
            content: '';
            position: absolute;
            left: 0; top: 0; bottom: 0;
            width: 3px;
            background: var(--blue);
            transform: scaleY(0);
            transition: transform 0.3s;
            transform-origin: bottom;
          }

          .ps-card:hover { border-color: var(--blue); background: var(--dark-3); }
          .ps-card:hover::before { transform: scaleY(1); }

          .ps-id {
            font-family: 'Space Mono', monospace;
            font-size: 0.75rem;
            color: var(--blue-bright);
            letter-spacing: 0.1em;
            min-width: 40px;
          }

          .ps-content { flex: 1; }

          .ps-theme {
            font-family: 'Space Mono', monospace;
            font-size: 0.55rem;
            letter-spacing: 0.15em;
            text-transform: uppercase;
            color: var(--blue);
            margin-bottom: 0.4rem;
            opacity: 0.8;
          }

          .ps-title {
            font-family: 'Barlow Condensed', sans-serif;
            font-weight: 700;
            font-size: 1.15rem;
            letter-spacing: 0.03em;
            text-transform: uppercase;
          }

          .ps-desc {
            display: none;
            margin-top: 1rem;
            color: var(--grey);
            font-size: 0.9rem;
            line-height: 1.7;
            font-weight: 300;
            border-top: 1px solid var(--border);
            padding-top: 1rem;
          }

          .ps-card.open .ps-desc { display: block; }

          .ps-toggle {
            font-family: 'Space Mono', monospace;
            font-size: 0.8rem;
            color: var(--grey);
            transition: color 0.3s;
            flex-shrink: 0;
          }

          .ps-card:hover .ps-toggle { color: var(--blue); }
          .ps-card.open .ps-toggle { color: var(--blue); }

          .ps-card.open {
            grid-template-columns: auto 1fr;
            border-color: var(--blue);
            background: var(--dark-3);
          }

          .ps-card.open::before { transform: scaleY(1); }
          .ps-card.open .ps-toggle { display: none; }

          footer {
            padding: 2rem 4rem;
            border-top: 1px solid var(--border);
            display: flex; justify-content: space-between; align-items: center;
            background: var(--dark);
          }

          .footer-brand {
            font-family: 'Barlow Condensed', sans-serif;
            font-weight: 900;
            font-size: 1.2rem;
            letter-spacing: 0.15em;
            color: var(--blue);
          }

          .footer-info {
            font-family: 'Space Mono', monospace;
            font-size: 0.6rem;
            color: var(--grey);
            letter-spacing: 0.1em;
            text-align: center;
            line-height: 1.8;
          }

          .footer-tag {
            font-family: 'Space Mono', monospace;
            font-size: 0.6rem;
            color: var(--grey);
            letter-spacing: 0.1em;
          }

          @media (max-width: 900px) {
            nav { padding: 1rem 1.5rem; }
            #problems { padding: 5rem 1.5rem; }
            .problems-intro { grid-template-columns: 1fr; gap: 2rem; }
            footer { flex-direction: column; gap: 1rem; text-align: center; padding: 2rem 1.5rem; }
          }
        `}</style>
      </head>
      <body>
        <div className="grid-bg"></div>

        <nav>
          <div className="nav-logo">ZYNK</div>
          <div className="nav-tag">Industry Based Hackathon · AUMP · 2026</div>
          <a href="#problems" className="nav-cta">Problem Statements ↓</a>
        </nav>

        <section id="hero">
          <div className="hero-glow"></div>
          <div className="hero-pill">Industry Based Hackathon — April 30, 2026</div>
          <div className="hero-super">Amity University Madhya Pradesh</div>
          <h1 className="hero-title">ZYNK</h1>
          <div className="hero-subtitle">Industry Based Hackathon</div>
          <p className="hero-tagline">
            <span>Think. Build. Innovate.</span> · Shaping Solutions for Tomorrow.
          </p>
          <div className="hero-event-bar">
            <div className="event-chip">
              <span className="chip-label">Date</span>
              <span className="chip-value">30th April 2026</span>
            </div>
            <div className="event-chip">
              <span className="chip-label">Time</span>
              <span className="chip-value">9:30 AM – 5:00 PM</span>
            </div>
            <div className="event-chip">
              <span className="chip-label">Venue</span>
              <span className="chip-value">E-Block Seminar Hall</span>
            </div>
            <div className="event-chip">
              <span className="chip-label">For</span>
              <span className="chip-value">Students from AUMP</span>
            </div>
          </div>
        </section>

        <section id="problems">
          <div className="problems-inner">
            <div className="problems-intro">
              <div>
                <div className="section-label">Problem Statements</div>
                <h2 className="section-title">Your Challenge<br/>Awaits.</h2>
              </div>
              <div className="problems-desc">
                13 problem statements across multiple domains. Select one and build a feasible solution within the hackathon timeframe. Click any statement to reveal its full description.
              </div>
            </div>

            <div className="ps-grid">
              {problems.map((problem) => (
                <div
                  key={problem.id}
                  className={`ps-card ${openId === problem.id ? 'open' : ''}`}
                  onClick={() => togglePS(problem.id)}
                >
                  <div className="ps-id">{problem.id}</div>
                  <div className="ps-content">
                    <div className="ps-theme">{problem.theme}</div>
                    <div className="ps-title">{problem.title}</div>
                    <div className="ps-desc">{problem.description}</div>
                  </div>
                  {openId !== problem.id && (
                    <div className="ps-toggle">[ + ]</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer>
          <div className="footer-brand">ZYNK</div>
          <div className="footer-info">
            Industry Based Hackathon · Amity University Madhya Pradesh<br />
            30th April 2026 · E-Block Seminar Hall
          </div>
          <div className="footer-tag">Think. Build. Innovate.</div>
        </footer>
      </body>
    </html>
  );
}
