import { Network, Wrench, RadioTower, Users, Router, Cable, Wifi, ShieldCheck, Activity, Terminal, Cpu, Monitor, FileText, Radio, Lightbulb, MessageSquare, Search, Server } from 'lucide-react'

// Replace these placeholders with your real details.
export const CONTACT_EMAIL = 'mahmoud.saied3710@gmail.com'
export const CV_FILE = 'Mahmoud-Saied-CV.pdf' // put the file in /public
export const GITHUB = 'https://github.com/mahmoudsaied3710-art'
export const LINKEDIN = 'https://www.linkedin.com/in/mahmoud-saied7/'

export const PHONES = [
  { display: '+20 151 530 8235', tel: '+201515308235', whatsapp: '201515308235' },
  { display: '+20 128 987 3512', tel: '+201289873512', whatsapp: '201289873512' },
]

export const nav = [
  ['about', 'About'], ['skills', 'Skills'], ['certifications', 'Certifications'], ['projects', 'Project'],
  ['experience', 'Experience'], ['education', 'Education'], ['contact', 'Contact'],
]

export const interests = ['Network Engineering', 'IT Infrastructure', 'Network Operations Center (NOC)', 'IT Technical Support', 'System Administration', 'Fiber Optics and FTTH', 'Telecommunications']

export const skills = [
  { title: 'Networking', icon: Network, items: [['CCNA Networking Fundamentals', Network], ['Cisco Routing and Switching', Router], ['VLANs and Trunking', Cable], ['IP Addressing and Subnetting', Server], ['Routing Protocols', Activity], ['Network Troubleshooting', Search], ['Wireless Networking', Wifi], ['Network Security Fundamentals', ShieldCheck]] },
  { title: 'Tools and Technologies', icon: Wrench, items: [['Cisco Packet Tracer', Network], ['Wireshark', Activity], ['MATLAB', Cpu], ['LabVIEW', Cpu], ['Microsoft Office', FileText], ['Windows Administration', Monitor]] },
  { title: 'Telecommunications', icon: RadioTower, items: [['Fiber Optics Fundamentals', Cable], ['FTTH Fundamentals', Cable], ['Wireless Communication Systems', Radio], ['Telecommunications Networks', RadioTower]] },
  { title: 'Other Skills', icon: Users, items: [['Technical Documentation', FileText], ['Problem Solving', Terminal], ['Teamwork', Users], ['Communication', MessageSquare], ['Analytical Thinking', Lightbulb]] },
]

// Add `link` (certificate URL) and/or `image` (path in /public) when you have them.
export const certifications = [
  {
    name: 'CCNA Training',
    provider: 'NTI',
    link: 'certificates/ccna.pdf',
  },
  {
    name: 'Introduction to Cybersecurity',
    provider: 'Cisco',
    link: 'certificates/cybersecurity.pdf',
  },
  {
    name: 'Modern AI Introduction',
    provider: 'Cisco',
    link: 'certificates/modern-ai.pdf',
  },
  {
    name: 'IT Customer Support',
    provider: 'Cisco',
    link: 'certificates/it-support.pdf',
  },
  {
    name: 'Digital Forensics',
    provider: 'ITI',
    link: 'certificates/digital-forensics.pdf',
  },
  {
    name: 'Technical Support Fundamentals',
    provider: 'Google (Coursera)',
    link: 'https://coursera.org/verify/UF995OTG1MWZ',
  },
  {
    name: 'English for IT 1',
    provider: 'Cisco Networking Academy & OpenEDG',
    link: 'certificates/english-for-it-1.pdf',
  },
  {
    name: 'MCSE Training',
    provider: 'Training course',
    link: 'certificates/mcse.pdf',
  },
  {
    name: 'CCTV Training',
    provider: 'Training course',
    link: 'certificates/cctv.pdf',
  },
]

export const projects = [
  {
    title: 'USRP-Based Real-Time Prototyping of Cognitive Radio NOMA Systems (5G/6G)',
    description:
      'Designed and simulated Cognitive Radio and NOMA systems using MATLAB, analyzing spectrum efficiency, interference management, and BER, with real-time prototyping and validation using LabVIEW and NI USRP hardware.',
    tags: ['MATLAB', 'LabVIEW', 'USRP', '5G/6G'],
    image: 'projects/graduation-project.png',
  },
  {
    title: 'Virtual Networks Laboratory',
    description:
      'Built and tested virtual network topologies using Linux and CORE Network Emulator, configured communication between virtual nodes, and practiced network troubleshooting.',
    tags: ['Linux', 'CORE Emulator', 'Networking', 'Troubleshooting'],
  },
  {
    title: '5G Communication System Simulation',
    description:
      'Simulated a MIMO-OFDM 5G communication system in MATLAB and evaluated Bit Error Rate (BER) performance.',
    tags: ['MATLAB', 'MIMO-OFDM', '5G', 'Communications'],
  },
  {
    title: 'GEO Satellite Communication System',
    description:
      'Designed and simulated a geostationary satellite communication link and analyzed system parameters.',
    tags: ['Satellite', 'RF & Comms', 'Simulation'],
  },
  {
    title: '16-Bit ALU Design',
    description:
      'Designed and verified a 16-bit Arithmetic Logic Unit in Verilog using Xilinx ISE.',
    tags: ['Verilog', 'Xilinx ISE', 'Digital Design'],
  },
  {
    title: 'Smart Irrigation System',
    description:
      'Built and simulated an automated smart irrigation system using Atmel microcontrollers and Proteus.',
    tags: ['ATmega32', 'Proteus', 'Embedded Systems'],
  },
]
  repo: '', // add your GitHub repository URL here when available
}

// kind: Training | Hands-on practice. There is no employment entry because there is none yet.
export const timeline = [
  { kind: 'Training', title: 'Fiber Optics Training', org: 'WE', note: 'Training exposure to fiber-optic and access-network fundamentals.' },
  { kind: 'Training', title: 'CCNA', org: 'NTI', note: 'Routing, switching and network fundamentals.' },
  { kind: 'Training', title: 'Digital Forensics', org: 'ITI', note: '' },
  { kind: 'Hands-on practice', title: 'Networking and home lab experiments', org: 'Self-directed', note: 'Practical networking experiments, Ethernet cabling and basic network configuration.' },
  { kind: 'Hands-on practice', title: 'Router configuration and troubleshooting', org: 'Self-directed', note: '' },
  { kind: 'Hands-on practice', title: 'Troubleshooting and maintenance of electronic and mechanical devices', org: 'Self-directed', note: '' },
]
