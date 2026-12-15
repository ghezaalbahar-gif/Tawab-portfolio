export const profile = {
    name: 'Ahmad Tawab Faqiri',
    initials: 'AF',
    role: 'Electrical & Electronics Engineer',
    headline: ['Electrical and Electronics Engineer', 'Power Engineer', 'IEEE Power & Energy Society Researcher'],
    location: 'Kabul, Afghanistan',
    photo: '/images/engineering-portrait.jpg',
    bio: [
        "Ahmad Tawab Faqiri is an Electrical and Power Systems Engineer with expertise in power infrastructure, renewable energy integration, grid stability, and advanced energy storage technologies. He holds a Bachelor's degree in Electrical and Electronics Engineering from Kabul University, graduating among the top five students in his class.",
        'His professional experience spans high-voltage substations, transmission and distribution networks, telecom DC microgrids, and distributed renewable energy systems. He has contributed to major infrastructure initiatives across Afghanistan, including 5 MW of solar deployment across 250 telecommunications sites, 10.4 MW of planned solar installations across 543 educational and healthcare facilities, and wind energy deployment at 35 remote telecommunications sites.',
        'He is a first-author researcher in IEEE Access, investigating hybrid battery-supercapacitor energy storage for transient mitigation and DC bus stabilization. His research and professional interests center on improving power system reliability, integrating distributed energy resources, and advancing resilient, efficient, and sustainable electricity infrastructure.',
    ],
    /** Set to '/files/ahmad-tawab-faqiri-cv.pdf' once the CV PDF is added to /public/files. */
    cvFile: null,
};
export const researchInterests = [
    {
        title: 'Power System Stability & Dynamic Analysis',
        text: 'Transient stability, voltage regulation, protection coordination, load dynamics, and power quality.',
    },
    {
        title: 'Renewable Energy Integration & Smart Grids',
        text: 'Distributed generation, grid interconnection, microgrid optimization, bidirectional power flow, and energy management.',
    },
    {
        title: 'Advanced Energy Storage & Power Electronics',
        text: 'Hybrid battery-supercapacitor systems, energy storage control, transient mitigation, and DC microgrid stability.',
    },
];
export const impact = [
    { value: '220 kV', label: 'High-Voltage Substations', sub: 'Khulm and Sheberghan projects' },
    { value: '63 MVA', label: 'Transformer Capacity', sub: 'Sheberghan AIS substation' },
    { value: '148 km', label: 'Distribution Networks', sub: 'Underground cables and overhead lines' },
    { value: '115', label: 'Distribution Assets', sub: 'Transformers and compact substations' },
    { value: '5 MW', label: 'Solar Deployment', sub: '250 AWCC telecommunications sites' },
    { value: '10.4 MW', label: 'Distributed Solar Programme', sub: 'SESEHA implementation, 543 installations' },
    { value: '35', label: 'Wind-Powered Sites', sub: 'Remote telecommunications infrastructure' },
    { value: '79%', label: 'Outage Reduction', sub: 'Reported reduction in identified BLVD-related outages' },
    { value: '86.4%', label: 'Transient Decay Reduction', sub: 'Experimental hybrid energy storage research' },
    { value: '598', label: 'Volunteer Hours', sub: 'Technical training and development initiatives' },
];
export const experience = [
    {
        role: 'Lead Power Engineer',
        company: 'Afghan Wireless Communication Company (AWCC)',
        period: 'September 2025 – Present',
        logo: '/images/logos/awcc.png',
        points: [
            'Leading telecom power system development and renewable energy integration.',
            'Managing solar, wind, and hybrid power engineering activities.',
            'Supervising technical teams, commissioning, and power system reliability.',
        ],
    },
    {
        role: 'Assistant Project Manager',
        company: 'PEAK International Trade (Tianjin) Co., Ltd.',
        period: 'April 2025 – October 2025',
        logo: '/images/logos/peak.png',
        points: [
            'Coordinated electrical engineering and project implementation.',
            'Managed site assessments, QA/QC, installation, and commissioning.',
            'Supervised field teams, contractors, and technical deliverables.',
        ],
    },
    {
        role: 'Senior Electrical Design & Solar Engineer',
        company: 'Shams Ghaznain Construction & Electrical Power Company (SGCC)',
        period: 'March 2024 – April 2025',
        logo: '/images/logos/sgcc.jpg',
        points: [
            'Designed substations, MV/LV distribution networks, and solar PV systems.',
            'Performed electrical calculations, technical assessments, and engineering reviews.',
            'Supported construction supervision, testing, and commissioning.',
        ],
    },
    {
        role: 'Maintenance Intern',
        company: 'Ariana Afghan Airlines',
        location: 'Kabul, Afghanistan',
        period: 'January 2024 – March 2024',
        logo: '/images/logos/ariana.png',
        points: [
            'Worked in the Maintenance Control Department under the supervision of senior engineers.',
            'Assisted with maintenance coordination, technical documentation, and aircraft maintenance control activities.',
            'Gained practical exposure to aviation maintenance procedures and engineering operations.',
        ],
    },
];
export const skills = [
    {
        title: 'Renewable Energy & Energy Storage',
        items: ['Solar PV Design', 'Wind Energy Systems', 'Hybrid Power Systems', 'Battery Energy Storage', 'LiFePO₄ Batteries', 'Supercapacitors'],
    },
    {
        title: 'Power Systems & Electrical Infrastructure',
        items: ['Telecom DC Microgrids (48V)', 'Rectifier Systems', 'HV/MV/LV Substations', 'Power Distribution', 'Protection Systems', 'Earthing & Grounding'],
    },
    {
        title: 'Electrical Design & Engineering',
        items: ['Electrical System Design', 'Single Line Diagrams', 'Cable Sizing', 'Load Calculations', 'Equipment Selection', 'Technical Specifications'],
    },
    {
        title: 'Testing, Commissioning & Maintenance',
        items: ['Electrical Testing', 'System Commissioning', 'Troubleshooting', 'QA/QC', 'Preventive & Corrective Maintenance', 'Site Acceptance Testing'],
    },
    {
        title: 'Power Monitoring & Data Analysis',
        items: ['RMS/NMS', 'Huawei NetEco', 'Eaton DITPM', 'Power Quality Analysis', 'Energy Monitoring', 'Performance Optimization', 'Root-Cause Analysis'],
    },
];
export const software = {
    advanced: ['AutoCAD', 'ETAP', 'PVsyst', 'PV*SOL', 'DIALux EVO', 'MATLAB/Simulink', 'Proteus', 'Microsoft Office', 'Adobe Creative Suite'],
    intermediate: ['PowerWorld', 'Siemens PSS', 'Python', 'ANSYS HFSS'],
};
export const awards = [
    {
        meta: 'Professional Recognition / 2025–2026',
        badge: 'AWARDS',
        title: 'Professional Awards & Recognition',
        text: 'Recognition of professional contributions and engineering performance from AWCC, UNV, Ariana Afghan Airlines, AERO, and SGCC.',
        tags: ['AWCC', 'UNV', 'SGCC', 'Ariana Afghan Airlines', 'AERO', 'Professional Achievement'],
        image: '/images/award-recognition.jpg',
        imageAlt: 'Collage of professional awards and certificates presented to Ahmad Tawab Faqiri',
    },
    {
        meta: 'Professional Membership / 2024–Present',
        badge: 'MEMBERSHIP',
        title: 'IEEE & Power & Energy Society Membership',
        text: 'IEEE member since 2024, with membership in the IEEE Power & Energy Society (PES), supporting professional engagement in electrical engineering and power systems.',
        tags: ['IEEE', 'IEEE PES', 'Electrical Engineering'],
        image: '/images/award-ieee-membership.jpg',
        imageAlt: 'IEEE membership certificate for Ahmad Tawab Faqiri',
    },
    {
        meta: 'English Language Certification / March 2024',
        badge: 'CERTIFICATION',
        title: 'TOEFL iBT – English Language Proficiency',
        text: 'Achieved a TOEFL iBT score of 109/120 — Reading 30, Listening 30, Speaking 24 and Writing 25 — demonstrating advanced English language proficiency.',
        tags: ['ETS', 'TOEFL iBT', 'English Proficiency'],
        image: '/images/toefl-score.jpg',
        imageAlt: 'Official TOEFL iBT score report showing a total score of 109 out of 120',
    },
    {
        meta: 'Technical Training / 2023',
        badge: 'TRAINING',
        title: 'Professional Training & Technical Development',
        text: 'Completed specialized training and workshops in power system protection, electromagnetic simulation, nanotechnology, and engineering management and leadership.',
        tags: ['Protective Relays', 'Magnetic Simulation', 'Nano-Engineering', 'Leadership'],
        image: '/images/award-training.jpg',
        imageAlt: 'Collage of professional training completion certificates awarded to Ahmad Tawab Faqiri',
        imageContain: true,
    },
];
export const volunteering = [
    {
        meta: 'Kabul, Afghanistan / 2026',
        badge: 'TECHNICAL LEADERSHIP',
        title: 'Volunteer Lead & Technical Trainer',
        org: 'Kabul University & Afghan Wireless Communication Company (AWCC)',
        text: 'Co-led an industry-academic capacity-building initiative, coordinating technical workshops and practical engineering training for more than 120 engineering students. Delivered hands-on instruction in power electronics, circuit analysis, hybrid energy systems, and electrical diagnostics.',
        stats: [
            { value: '120+', label: 'Engineering students' },
            { value: '234', label: 'Training hours' },
        ],
        tags: ['Kabul University', 'AWCC', 'Technical Training', 'Capacity Building'],
        image: '/images/volunteer-kabul-university.jpg',
        imageAlt: 'Engineering training session and certificate presentation at Kabul University',
    },
    {
        meta: 'Afghanistan / 2025',
        badge: 'UNITED NATIONS',
        title: 'Renewable Energy Data & Sizing Analyst',
        org: 'United Nations Volunteers (UNV) – UNDP ABADEI Project',
        text: 'Provided technical support for renewable energy planning through energy load profiling, solar PV system sizing, and battery storage analysis to support clean energy access for rural communities and public facilities across Afghanistan.',
        stats: [
            { value: '252', label: 'Volunteer hours' },
            { value: 'SDG 7', label: 'Affordable & Clean Energy' },
        ],
        tags: ['UNV', 'UNDP', 'ABADEI', 'Solar PV Sizing', 'Energy Access'],
        image: '/images/volunteer-unv.jpg',
        imageAlt: 'UNV certificate of appreciation for renewable energy data and sizing support',
    },
    {
        meta: 'Kabul, Afghanistan / 2024',
        badge: 'TECHNICAL EDUCATION',
        title: 'Volunteer Electrical Engineer & Lead Instructor',
        org: 'AERO – Construction Electrical Systems Training Program',
        text: 'Authored the training curriculum Fundamentals of Construction Electrical Systems and Power Tools and delivered practical technical training to more than 200 builders, laborers, and job seekers, strengthening electrical installation skills and workplace safety awareness.',
        stats: [
            { value: '200+', label: 'Trainees' },
            { value: '112', label: 'Training hours' },
        ],
        tags: ['AERO', 'Curriculum Development', 'Electrical Training', 'Workforce Development'],
        image: '/images/volunteer-aero.jpg',
        imageAlt: 'AERO certificate of trust and electrical training session',
        download: { label: 'Download Manual', file: '/files/aero-electrical-training-manual.pdf' },
    },
];
export const goals = [
    "My primary goal in pursuing a Master's degree in Electrical Engineering is to develop the advanced theoretical, analytical, and research capabilities required to address Afghanistan's growing power system challenges. Building on my professional experience in high-voltage infrastructure, renewable energy deployment, and electrical system stability, I intend to specialize in power system dynamics and stability, renewable energy integration, smart grids, power electronics, advanced energy storage, and grid-interactive distributed generation.",
    'During my studies, I aim to strengthen my expertise in advanced power system modelling, simulation, control strategies, and grid integration technologies, while further developing my research capabilities to translate complex engineering problems into practical solutions.',
    "Upon completing my degree, I intend to apply this knowledge to Afghanistan's power sector, particularly in strengthening transmission and distribution networks, integrating domestic solar and wind resources, improving grid stability, and developing reliable energy storage and microgrid solutions. I also aspire to contribute to technical research, engineering capacity development, and knowledge transfer by collaborating with national institutions, universities, and energy-sector organizations. Ultimately, my ambition is to help transform Afghanistan's considerable renewable energy potential into a reliable, interconnected, and sustainable electricity system, reducing dependence on imported power and expanding access to electricity.",
];
export const contact = {
    emails: ['tawab.faqiri@ieee.org', 'tawab.faqiri@afghan-wireless.com', 'tawabtawab73@gmail.com'],
    links: [
        {
            label: 'LinkedIn',
            href: 'https://www.linkedin.com/in/ahmad-tawab-faqiri-456425257?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
        },
        { label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Ahmad-Tawab-Faqiri' },
        { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=mvmv-OwAAAAJ&hl=en' },
        { label: 'ORCID', value: '0009-0004-0770-6978', href: 'https://orcid.org/0009-0004-0770-6978' },
    ],
};
export const marquee = [
    'AutoCAD',
    'ETAP',
    'PVsyst',
    'PV*SOL',
    'DIALux EVO',
    'MATLAB/Simulink',
    'Proteus',
    'PowerWorld',
    'Siemens PSS',
    'Python',
    'ANSYS HFSS',
    'SolidWorks',
];
export const marquee2 = [
    'Solar PV Design',
    'Wind Energy Systems',
    'Hybrid Power Systems',
    'Battery Energy Storage',
    'Supercapacitors',
    'Telecom DC Microgrids (48V)',
    'HV/MV/LV Substations',
    'Protection Systems',
    'Single Line Diagrams',
    'Power Quality Analysis',
    'QA/QC',
    'System Commissioning',
];
export const nav = [
    { label: 'About', href: '/#about' },
    { label: 'Research', href: '/#research' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Skills', href: '/#skills' },
    { label: 'Contact', href: '/#contact' },
];
export const cvRequestEmails = ['tawabtawab73@gmail.com', 'tawab.faqiri@ieee.org'];
export function requestHref(subject) {
    return `mailto:${cvRequestEmails.join(',')}?subject=${encodeURIComponent(subject)}`;
}
