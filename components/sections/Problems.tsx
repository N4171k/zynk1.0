'use client';

import { useState } from 'react';

export default function Problems() {
  const [openId, setOpenId] = useState<string | null>(null);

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
        'Agricultural productivity and food security are heavily dependent on the health of crops and livestock. Farmers, especially in remote or resource-limited areas, often face challenges in diagnosing and reporting diseases that affect their livestock and crops. Early diagnosis and timely reporting are crucial for effective disease management and prevention of widespread outbreaks. A mobile portal powered by Artificial Intelligence (AI) for disease diagnosis and reporting can revolutionize how farmers manage animal and plant health. Integrate AI-based software with existing NDLM to allow farmers to submit images and descriptions of disease signs and symptoms. The AI will generate suspected disease/condition reports with preventive measures and send alerts to veterinarians for appropriate action. Expected Outcomes: Enhanced Disease Diagnosis, Timely Reporting and Intervention, Increased Access to Expert Knowledge, Improved Farm Productivity, Data Collection and Analysis, Cost-Effective Disease Management, Empowerment and Education of Farmers.',
    },
    {
      id: 'PS3',
      theme: 'Blockchain & Cybersecurity',
      title: 'DDoS Protection System for Cloud: Architecture and Tool',
      description:
        'Many organizations are using Cloud for hosting their web applications. The attackers can try to attack these webservers for achieving Denial of Service attack. Specifically, Distributed Denial-of-Service (DDoS) attack is a malicious attempt to disrupt the normal traffic of a targeted server, service or network of Cloud infrastructure by overwhelming the target or its surrounding infrastructure with a flood of internet traffic. Therefore, it is essential to develop appropriate security tools to counter and protect against these attacks. A solution needs to be built by suitably designing the cloud architecture and developing some tool(s) to automatically detect and recover from the DDoS attack. Expected Solution: A set of developed tool(s) along with a suitable Cloud architecture to be demonstrated. The demonstrated website should be protected well against different types of DDoS attack. In case of an attack, the developed security tools should be able to automatically detect and protect a website hosted on cloud infrastructure against DDoS attacks. The solution should also demonstrate the automatic recovery from the attack.',
    },
    {
      id: 'PS4',
      theme: 'Blockchain & Cybersecurity',
      title: 'Software solutions to identify users behind Telegram, WhatsApp and Instagram based drug trafficking',
      description:
        'Use of encrypted messaging/social media apps like Telegram, WhatsApp and Instagram for drug trafficking are on the rise. Channels operating on Telegram and WhatsApp and Instagram handles are blatantly being misused by drug traffickers for offering various narcotic drugs and Psychotropic substances for sale. WhatsApp and Telegram channels and Instagram handles are created by drug traffickers to offer various drugs for sale to their subscribers. Customized Telegram bots are also created by some of the drug traffickers to sell drugs. Expected Solution: Development of a software solution to identify live Telegram and WhatsApp channels/bots and Instagram handles that are offering drugs for sale in India. Solution also should focus on triangulating identifiable parameters like IP address, mobile number, email id etc of the users behind the channel/bot/handle.',
    },
    {
      id: 'PS5',
      theme: 'Blockchain & Cybersecurity',
      title: 'Recovery of Deleted Data and Associated Metadata from XFS and Btrfs Filesystems',
      description:
        'Digital evidence has become increasingly crucial in forensic investigations. The recovery of deleted data from storage devices is essential for reconstructing timelines, identifying suspects, and uncovering critical information. Modern file systems like XFS and Btrfs, designed for performance and reliability, employ complex data structures that pose significant challenges for data recovery. When a file is deleted in these file systems, the data itself is not immediately erased; instead, the file system marks the allocated blocks as free for reuse. This delayed overwriting of data presents an opportunity for recovery, but it also requires specialized techniques. Expected Solution: An ideal solution would be a comprehensive data recovery technique specifically designed for XFS and Btrfs file systems that can efficiently recover deleted data, support a wide range of file types, extract complete metadata, and provide a user-friendly interface while ensuring data integrity.',
    },
    {
      id: 'PS6',
      theme: 'Clean & Green Technology',
      title: 'Use of Digital Technology to calculate Water Footprints for different Agricultural Products',
      description:
        'The water footprint measures the amount of water used to produce each of the goods and services we use. The water footprint helps us understand for what purposes our limited freshwater resources are being consumed. The increase in the amount of non-available water due to pollution and scarce groundwater level has added more water footprints. An increased water footprint directly affects the health and future of the citizens. Expected Solution: By using digital technologies like AI, Big Data, Blockchain etc. and computer languages, a user friendly app or website may be developed which can provide the water footprints of different items/final products we eat by feeding little inputs like name, or just by scanning through camera like Google lens. The app should support local languages; this will ensure the pan India usage and sensitize the people about water footprints of items they use in daily life.',
    },
    {
      id: 'PS7',
      theme: 'Clean & Green Technology',
      title: 'Downscaling of Satellite based air quality map using AI/ML',
      description:
        'Develop an AI/ML (Artificial Intelligence/Machine Learning) model to generate fine spatial resolution air quality map from coarse resolution satellite data. It should utilise existing python-based ML libraries. Developed model need to be validated with unseen independent data. Challenge: To utilise large satellite data having gaps under cloudy conditions, To select suitable ML algorithm and ensure optimal fitting of ML model for desired accuracy, To validate model output with unseen independent data. Desired Outcome: Fine resolution air quality map of NO2.',
    },
    {
      id: 'PS8',
      theme: 'MedTech / BioTech / HealthTech',
      title: 'Online testing and monitoring of quality of medicines and consumables',
      description:
        'Suitable technological module for testing and monitoring of quality of medicines and consumables being received in hospitals would be required so that the system ensures necessary compliance and rejection of low quality supplies without manual intervention. The system should automate the quality assurance process to ensure only approved medicines and consumables are received.',
    },
    {
      id: 'PS9',
      theme: 'MedTech / BioTech / HealthTech',
      title: 'Drug Inventory and supply chain Tracking system',
      description:
        'With the aim to provide "Right Quantity of Right Product on Right Place on Right Time in Right Condition at Right Cost for Right People" and also to streamline the distribution of drugs to institutions and ensure availability of drugs at all times, a new, innovative system named Drug Inventory and supply chain Tracking system is required. To improve efficiency and effectiveness of procurement and distribution systems through robust quality controls, To provide dashboard based online monitoring of all activities at each level, Tracking of vendor activities like preparation of Supply Order, Shipment etc., Monitoring of Drug consumption pattern at the Hospitals/Medical Institutions Level.',
    },
    {
      id: 'PS10',
      theme: 'MedTech / BioTech / HealthTech',
      title: 'Software for Speech Language Therapy Clinical Services',
      description:
        'The rehabilitation institutes involved in this activity face high therapy cases load and more number of student therapists with less number of therapy supervisors. Clinical services with respect to speech language therapy begins with patient allocation to the therapist. The therapist then prepares therapy plan with goals and activities. The respective case supervisor needs to check the therapy plan and provide the inputs for further continuation of regular therapy sessions. Expected Solution: The process needs to become digitized with the use of software where in right from the allocation of cases, therapy related documentation by both therapist and supervisor, clinical evaluation of therapy, feedback and clinical rating can be performed.',
    },
    {
      id: 'PS11',
      theme: 'Smart Education',
      title: 'Automated System for Career Advancements of the Faculties of Higher Education',
      description:
        'This problem requires an innovative approach to enhance the efficiency and transparency of faculty self-appraisal in the university settings. Through a robust web-based platform, the system should address the complexities associated with traditional evaluation processes. It should capture and manage intricate details of faculty activities, encompassing research publications, event participation, seminars, projects, and lectures. Expected Solutions: The primary objectives are to alleviate the challenges inherent in traditional paper-based processes. The platform should streamline and modernize faculty self-appraisal by implementing a secure, user-friendly web-based interface. Key features include: User Authentication, Data Collection Form (comprehensive Self Appraisal Form), Secure Database Management, Real-time capabilities for updating activities, and Admin Dashboard for viewing and sorting submissions.',    },
    {
      id: 'PS12',
      theme: 'Smart Education',
      title: 'Learning path dashboard for enhancing skills',
      description:
        'For a simplified and initial solution, input (publication record) can be provided in a consolidated single .bibtex file. However, it is desirable to provide input as an excel sheet. Instructor shall have educational resources files in different formats like pdf, word, etc. and hyper-links of relevant academic literature. The proposed solution should be able to: Display different reading statistics like reading time of a particular topic and total finishing time of a particular skill. The instructor should be able to easily create a learning path along with incorporating learning resources including videos. Progress made by the learner should be continuously updated. The desired solution must follow UX principles.',
    },
    {
      id: 'PS13',
      theme: 'Open Innovation',
      title: 'Open Innovation Challenge',
      description:
        'This is an open innovation problem statement category. Teams are welcome to identify and propose innovative solutions to real-world challenges not covered by the predefined problem statements. Your solution should demonstrate creativity, feasibility, and impact. Focus on identifying critical problems in any domain and proposing technology-driven solutions.',
    },
  ];

  const toggleProblem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="problems" style={styles.section}>
      <div style={styles.noise}></div>
      <div style={styles.inner}>
        <div style={styles.header}>
          <div>
            <div className="section-label" style={styles.sectionLabel}>
              Problem Statements
            </div>
            <h2 className="section-title" style={styles.title}>
              Your Challenge<br />Awaits.
            </h2>
          </div>
          <div style={styles.desc}>
            Each problem statement is drawn from nationally and industrially relevant domains. Teams select one challenge and build a feasible solution within the hackathon timeframe. Click any statement to reveal its full description.
          </div>
        </div>

        <div style={styles.grid}>
          {problems.map((problem) => (
            <div
              key={problem.id}
              className="ps-card reveal"
              onClick={() => toggleProblem(problem.id)}
              style={{
                ...styles.card,
                ...(openId === problem.id ? styles.cardOpen : {}),
              }}
            >
              <div style={styles.id}>{problem.id}</div>
              <div style={styles.content}>
                <div style={styles.theme}>{problem.theme}</div>
                <div style={styles.problemTitle}>{problem.title}</div>
                {openId === problem.id && (
                  <div style={styles.descriptionText}>{problem.description}</div>
                )}
              </div>
              {openId !== problem.id && (
                <div style={styles.toggle}>+</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  section: {
    padding: '8rem 5rem',
    background: 'var(--ink)',
    position: 'relative',
    overflow: 'hidden',
  },
  noise: {
    position: 'absolute',
    inset: 0,
    opacity: 0.03,
    pointerEvents: 'none',
  },
  inner: {
    maxWidth: '1440px',
    margin: '0 auto',
    position: 'relative',
  },
  header: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '4rem',
    alignItems: 'end',
    marginBottom: '4rem',
  },
  sectionLabel: {
    color: 'var(--blue-mid)',
  },
  title: {
    color: 'var(--white)',
  },
  desc: {
    color: 'rgba(255,255,255,0.45)',
    fontSize: '1rem',
    lineHeight: '1.8',
    fontWeight: 300,
  },
  grid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
  },
  card: {
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.08)',
    padding: '1.8rem 2.5rem',
    display: 'grid',
    gridTemplateColumns: 'auto 1fr auto',
    gap: '2rem',
    alignItems: 'center',
    cursor: 'pointer',
    transition: 'all 0.35s ease',
    position: 'relative',
    overflow: 'hidden',
  },
  cardOpen: {
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid rgba(45,106,255,0.4)',
    gridTemplateColumns: 'auto 1fr',
  },
  id: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '0.7rem',
    color: 'var(--blue-mid)',
    letterSpacing: '0.1em',
    minWidth: '44px',
  },
  content: {
    flex: 1,
  },
  theme: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '0.52rem',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.35)',
    marginBottom: '0.4rem',
  },
  problemTitle: {
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 600,
    fontSize: '1.05rem',
    color: 'rgba(255,255,255,0.9)',
    letterSpacing: '0.01em',
    lineHeight: '1.35',
  },
  descriptionText: {
    marginTop: '1.2rem',
    color: 'rgba(255,255,255,0.45)',
    fontSize: '0.92rem',
    lineHeight: '1.75',
    fontWeight: 300,
    borderTop: '1px solid rgba(255,255,255,0.08)',
    paddingTop: '1.2rem',
    gridColumn: '1 / -1',
  },
  toggle: {
    fontFamily: "'DM Mono', monospace",
    fontSize: '0.75rem',
    color: 'rgba(255,255,255,0.25)',
    transition: 'color 0.3s',
    flexShrink: 0,
    width: '28px',
    height: '28px',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
};
