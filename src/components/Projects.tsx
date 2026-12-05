import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  Github,
  Layers,
  BookOpen,
  Play,
  Apple,
} from 'lucide-react';
import ProjectCaseStudyModal, { ProjectData } from './ProjectCaseStudyModal';
import ProjectCover from './ProjectCover';

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<ProjectData | null>(null);

  const filterTabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'enterprise', label: '🏢 Bharat Smart Services' },
    { id: 'client', label: '💼 Freelance Deployments' },
    { id: 'mobile', label: 'Mobile & IoT' },
    { id: 'fullstack', label: 'Full-Stack Web' },
    { id: 'ai', label: 'AI & ML Systems' },
  ];

  const projects: ProjectData[] = [
    {
      id: 'mock-interviewer',
      title: 'Mock Interviewer – Voice AI Interviewer with Scored Feedback',
      subtitle: 'Speaks each question, listens, follows up on your answer and scores it; runs fully on your own computer',
      category: 'ai',
      tag: '🔬 Open-Source AI Project',
      tech: ['LangGraph', 'LangChain', 'LlamaIndex', 'Ollama', 'FastAPI', 'faster-whisper', 'Kokoro TTS', 'Docker', 'LLM Evaluation'],
      github: 'https://github.com/gangireddymayur/mock-interviewer',
      screenshotFrame: 'browser',
      screenshots: [
        '/projects/mockinterviewer/interview-room.webp',
        '/projects/mockinterviewer/coding.webp',
        '/projects/mockinterviewer/report.webp',
        '/projects/mockinterviewer/dashboard.webp',
      ],
      color: 'from-teal-500 to-cyan-600',
      problem:
        'Practising for interviews alone is hard: nobody asks follow-up questions or tells you what was weak. With more companies using AI interviewers for first rounds, I wanted a realistic way to practise that keeps the resume private.',
      solution:
        'Built a voice interviewer that reads a resume and job description, asks about the real experience on the resume, speaks each question, listens to the answer, decides whether to follow up, opens a code editor for coding questions and scores every answer with a stronger example answer.',
      architecture: [
        'LangGraph state graph with interrupt and resume for each answer, saved in a SQLite checkpointer',
        'LangChain with a local Qwen3 8B model (Ollama) and structured output for questions, follow-ups and rubric scores',
        'LlamaIndex question bank with nomic-embed-text embeddings',
        'FastAPI backend, faster-whisper speech-to-text and Kokoro text-to-speech, all local',
        'One-command installers for macOS, Linux and Windows, Docker Compose and GitHub Actions CI',
      ],
      challenges: [
        'Trusting an LLM as a judge: I built a test set of weak, solid and strong answers before relying on the scores',
        'Answers end automatically after a pause, with a setting to turn it off for people who think slowly',
      ],
      impact: [
        'The scorer ranked 23 of 24 weak/solid/strong answer pairs correctly (Spearman correlation 0.93)',
        'Resume and answers never leave the computer: no cloud calls or API keys',
      ],
    },
    {
      id: 'leaflens',
      title: 'LeafLens – On-Device Plant Disease Detection',
      subtitle: 'Offline iOS & Android app with a fine-tuned CNN',
      category: 'ai',
      tag: '🔬 Open-Source ML Project',
      tech: ['PyTorch', 'MobileNetV3', 'ONNX Runtime', 'React', 'Capacitor', 'iOS', 'Android'],
      github: 'https://github.com/gangireddymayur/leaflens',
      screenshots: [
        '/projects/leaflens/home.jpg',
        '/projects/leaflens/result.jpg',
        '/projects/leaflens/about.jpg',
      ],
      color: 'from-emerald-500 to-green-600',
      problem:
        'Plant disease apps trained on clean lab photos fail on real field photos. My first model scored 99.8% on lab images but only 27% on real-world photos.',
      solution:
        'Fine-tuned a MobileNetV3 classifier on PlantVillage lab photos plus real-world PlantDoc photos, exported it to ONNX and ran it fully offline inside a Capacitor app on iOS and Android, with a confidence threshold that says "Not sure" instead of guessing.',
      architecture: [
        'PyTorch training with transfer learning, heavy augmentation and label smoothing',
        'ONNX export checked against PyTorch for matching outputs, run on-device with ONNX Runtime Web',
        'React and Capacitor app: camera or gallery photo, top-3 results, care guidance, downloadable PDF report',
        'Unit tests and GitHub Actions CI for the training package',
      ],
      challenges: [
        'Domain shift: lab-trained accuracy collapsed on real photos, so I retrained with a held-out real-world test set to measure honestly',
        'Two different backbones plateaued near 70%, so I stopped there and documented the limit instead of tuning for a nicer number',
      ],
      impact: [
        'Real-world top-1 accuracy rose from 27% to 69% (90% top-3) on held-out photos',
        'Runs offline; no photo leaves the phone',
      ],
    },
    {
      id: 'plant-health-rag',
      image: '/projects/covers/plant-rag.svg',
      title: 'Plant Health RAG – Cited Q&A with Honest Refusals',
      subtitle: 'Retrieval-augmented generation over 141 Wikipedia articles on Indian and US crops, fully local',
      category: 'ai',
      tag: '🔬 Open-Source ML Project',
      tech: ['Python', 'RAG', 'ChromaDB', 'Embeddings', 'Ollama', 'LLM Evaluation'],
      github: 'https://github.com/gangireddymayur/plant-health-rag',
      color: 'from-lime-500 to-emerald-600',
      problem:
        'Language models answer confidently even when they do not know. For plant-health questions, an invented answer is worse than none.',
      solution:
        'Built a RAG pipeline that retrieves the best passages from 141 Wikipedia articles on Indian and US crop diseases and pests, has a local LLM answer only from them with numbered citations, and refuses when the articles do not contain the answer.',
      architecture: [
        'Section-aware chunking and BAAI/bge-small-en-v1.5 embeddings stored in Chroma',
        'Dense retrieval with a similarity gate for refusing; BM25 and rank fusion were tested and compared',
        'Citation-constrained prompt on a local LLM (qwen3:8b via Ollama), no API key or cloud calls',
        '43 unit tests and GitHub Actions CI',
      ],
      challenges: [
        'Building a fair 153-question test set, including 29 unanswerable questions, and tuning only on the dev split',
        'Inspecting every failure by hand to separate retrieval misses from generation mistakes',
      ],
      impact: [
        'Right passage in the top 5 for 94% of questions; 92% of answers judged correct',
        'Answered 1 of 29 unanswerable questions; I documented every failure, including that case',
      ],
    },
    {
      id: 'chhupan-chhupai',
      title: 'Chhupan Chhupai – LLM Agents Playing Hide and Seek',
      subtitle: 'Two local AI agents in an isometric Indian village at night, measured over 1,300 rounds',
      category: 'ai',
      tag: '🔬 Open-Source AI Project',
      tech: ['LLM Agents', 'Ollama', 'qwen3', 'Structured Output', 'JavaScript', 'HTML Canvas', 'Python', 'LLM Evaluation'],
      github: 'https://github.com/gangireddymayur/chhupan-chhupai',
      demo: 'https://gangireddymayur.github.io/chhupan-chhupai/',
      demoLabel: 'Watch demo video',
      screenshotFrame: 'browser',
      screenshots: [
        '/projects/chhupan/village.webp',
        '/projects/chhupan/hider.webp',
        '/projects/chhupan/seeker.webp',
        '/projects/chhupan/found.webp',
      ],
      color: 'from-amber-500 to-orange-600',
      problem:
        'Agent demos usually show one good run. I wanted to know whether an LLM agent actually plays better than simple rules, and whether a bigger model, memory or the agents\' abilities change who wins.',
      solution:
        'Built a hide-and-seek game where two local LLM agents, Arjun and Meera, play each other in an isometric village drawn in code. Each turn the model picks one option from a shuffled list as structured JSON with one line of inner voice, which is shown as a thought bubble and spoken with the Mac\'s voices. The game\'s rules, not the model, decide who can see whom, so the AI cannot cheat.',
      architecture: [
        'qwen3:8b and qwen3:14b through Ollama, JSON-schema output with the choice before the thought',
        'Memory notes from earlier rounds (0 to 5 rounds, an ability), a repeat check and a scripted fallback brain',
        'Grid rules: light map, line of sight, BFS paths and a chance to notice a hidden player',
        'Isometric canvas renderer with cut-away houses and night lighting; a voice queue so lines never overlap',
        'Headless runner, Wilson 95% intervals, two-proportion tests and GitHub Actions CI',
      ],
      challenges: [
        'The model chose by list position (the same slot 24 of 24 times) until I shuffled the options',
        'The abilities first had no effect at all (48% vs 50%); the measurement showed my rule was never triggered, so I rewrote it',
      ],
      impact: [
        'The 8b hider did worse than a random one (found 72% vs 42%); the 14b hider was found only 20% of the time vs 80%',
        'Night vision now changes results (51% vs 37%); memory made no real difference (83% vs 78%)',
        'Runs fully on one MacBook Pro (M5 Pro, 24 GB); zero invalid AI answers in 12 experiments',
      ],
    },
    {
      id: 'bharat-smart-services',
      title: 'Bharat Smart Services – Smart Meter Reading, Billing & Live Energy Monitoring',
      subtitle: 'Capacitor Android/iOS App + Camera OCR + Native USB IR Dongle + Utility Billing',
      category: 'mobile',
      tag: '🏢 Bharat Smart Services (Current Role)',
      demo: 'https://play.google.com/store/apps/details?id=in.coral.met',
      playStore: 'https://play.google.com/store/apps/details?id=in.coral.met',
      appStore: 'https://apps.apple.com/in/app/bharat-smart-services/id1574717982',
      screenshots: [
        '/projects/bss/home.webp',
        '/projects/bss/insights.webp',
        '/projects/bss/devices.webp',
        '/projects/bss/demand.webp',
      ],
      tech: ['React 18', 'TypeScript', 'Capacitor.js', 'Java Native Plugins', 'USB Serial IRDA', 'OCR', 'Firebase Messaging', 'Android Widgets', 'iOS WidgetKit', 'Tailwind CSS'],
      color: 'from-blue-600 to-cyan-500',
      problem:
        'Electricity consumers and field staff across several discoms (TSSPDCL, TSNPDCL) needed one app to submit accurate meter readings, see live usage and demand, generate bills, and handle water board (HMWSSB) billing, without manual paperwork or errors from mismatched meter data.',
      solution:
        'Built a cross-platform React and Capacitor app. A user logs in with phone OTP and picks a profile, where backend-owned fields are locked and the rest can be edited. A meter reading comes from either camera OCR or a USB IR dongle, goes through a review page with checks against the previous reading, and is submitted to the billing backend. Home cards show Green Days, Demand Monitoring and Live Data using backend values.',
      architecture: [
        'Single API layer with TTL cache, in-flight de-duplication and write invalidation for all backend calls',
        'Custom Capacitor plugins for camera OCR, IR dongle scanning and home screen widgets',
        'IR dongle stack in Java: USB serial handshake, IRDA and 1/3-phase command tables, parsed readings returned to the web layer',
        'Multiple backends for main data, device telemetry, meter readings and OCR, with phone numbers for access tiers kept in one config file',
        'Push notifications through Firebase, with token re-registration when it changes',
      ],
      challenges: [
        'Keeping the camera reliable across retries and app backgrounding on different phones',
        'Matching the legacy Java app exactly when submitting readings and water bills, so backend records stay consistent',
        'Auditing app-side calculations and moving them to backend values to remove mismatched numbers',
        'Supporting new iOS UIScene requirements and an unknown IR dongle model on Android',
      ],
      impact: [
        'Live production app on Android and iOS for utility consumers',
        'Fewer server calls per screen, for example one call for all team members instead of one per member',
        'Water bills now show exactly what the water board returns',
      ],
    },
    {
      id: 'bharat-nilm-disaggregation',
      image: '/projects/covers/nilm.svg',
      title: 'NILM Energy Disaggregation – 5s Smart Meter Appliance AI',
      subtitle: 'R&D • CNNs vs Transformers vs XGBoost Benchmark on Pilot-Home Data',
      category: 'ai',
      categories: ['ai', 'enterprise'],
      tag: '🏢 Bharat Smart Services (R&D)',
      tech: [
        'Python',
        'XGBoost',
        'PyTorch (CNNs)',
        'Transformers',
        'Time-Series DSP',
        'Sliding-Window Features',
        'Pandas & NumPy',
        'Scikit-Learn',
        'FastAPI',
      ],
      color: 'from-emerald-500 to-cyan-500',
      problem:
        'Electric utilities and consumers had access to 5-second interval smart meter feeds capturing total household mains power (active and reactive power), but had zero visibility into individual appliance power draw without installing expensive sub-meters on every wall socket.',
      solution:
        'Engineered an end-to-end Non-Intrusive Load Monitoring (NILM) disaggregation engine trained on 5-second interval mains power paired with ground-truth appliance telemetry from 2 homes. Benchmarked deep learning 1D/2D CNNs and Temporal Transformers against tabular gradient boosted trees; XGBoost gave the best accuracy and the lightest inference on this data. The project was paused because labelled data from 2 homes could not support the planned 100-home rollout.',
      architecture: [
        'Ingestion of 5-second interval aggregate mains active power, reactive power, and voltage waveforms from smart meters',
        'Sliding-window signal segmentation extracting statistical, temporal, and on/off transient step-change features',
        'Systematic architectural benchmarking: evaluated 1D/2D Convolutional Neural Networks (CNNs), Temporal Transformers, and Gradient Boosted Decision Trees (XGBoost)',
        'Multi-target appliance classification & power consumption regression isolating individual appliance signatures from aggregate mains',
        'Fine-grained disaggregation across high-load residential appliances: Geyser (Water Heater), Air Conditioner (AC), Refrigerator, and Washing Machine',
      ],
      challenges: [
        'Concurrent Multi-Appliance Interference: Disentangling overlapping power signatures when an AC compressor cycles simultaneously with a washing machine agitation cycle or refrigerator defrost cycle',
        'Model Architecture Selection: While CNNs and Transformers captured deep temporal patterns, they demanded heavy compute and inference latency; XGBoost with sliding-window transient features achieved higher accuracy with a lightweight inference footprint on 5s windowed data',
        'Transient Inrush vs Steady State: Distinguishing between the high initial inductive motor inrush current (compressors/motors) and sustained resistive thermal draw (geyser heating elements)',
      ],
      impact: [
        '🎯 96% F1-Score on Geyser (water heater), reliably isolating high-power resistive cycles',
        '⚡ ~85% Average F1-Score across complex dynamic loads: Air Conditioner (AC), Refrigerator, and Washing Machine',
        '🏆 XGBoost outperformed Transformers and CNNs on 5-second windowed features for this dataset',
        '📌 Identified data as the blocker: results come from 2 homes, and scaling to 100 homes needs labelled data from many more households',
      ],
    },
    {
      id: 'bharat-nervenet-mcp',
      image: '/projects/covers/nervenet.svg',
      title: 'NerveNet – Privacy-First Enterprise AI Agent Platform (MCP)',
      subtitle: 'Model Context Protocol (MCP) • Server-Side PII Tokenization • Read-Only SQL Gateway for Utility Data',
      category: 'ai',
      categories: ['ai', 'enterprise'],
      tag: '🏢 Bharat Smart Services (Commercial)',
      tech: [
        'Model Context Protocol (MCP)',
        'Python',
        'Django & Channels (WebSockets)',
        'Claude API',
        'FastMCP',
        'MySQL',
        'React & TypeScript',
        'PII Tokenization',
        'Read-Only SQL Validation',
      ],
      color: 'from-purple-600 to-indigo-600',
      problem: 
        'Electricity utilities hold customer records (tariffs, meter readings, billing histories) that support staff need to query quickly, but sending identifiable customer data to a third-party LLM, or letting an AI write to a production database, is not acceptable.',
      solution: 
        'Built and deployed NerveNet, a commercial product sold to utilities and enterprise clients on contract. Staff ask questions in plain English; a Django backend streams answers over WebSockets. A server-side privacy engine replaces phone numbers and customer IDs with random tokens before anything reaches Claude and swaps them back just in time (for example when a SQL query runs). Data lives in MySQL behind a separate MCP server that only allows read-only SQL.',
      architecture: [
        'React + Zustand chat client over WebSockets (Django Channels / Daphne) with streamed responses',
        'ConversationManager runs the Claude tool loop: masked prompt in, tool call out, results back in',
        'PrivacyEngine: per-session token map (<//PHONE-xxxx//>), tokenizes prompts and tool results, detokenizes tool arguments and final answers on the server',
        'Database MCP server (FastMCP, separate stdio process): schema discovery, SQL validation, optimizer, query profiler, MySQL connection pool',
        'Token metering with per-user wallets, JWT auth and an admin dashboard for usage, models and privacy audit logs',
      ],
      challenges: [
        'Keeping the model useful while it only sees tokens: stable tokens for repeated values so multi-step reasoning and joins still work',
        'Making read-only SQL safe: a sqlparse-based validator with forbidden and allowed keyword sets that also inspects nested statements, plus automatic row limits',
        'Streaming long answers over WebSockets while detokenizing on the server and metering token cost per user',
      ],
      impact: [
        '🛡️ Customer identifiers never reach the cloud LLM: it works on tokens and the server restores them',
        '🔒 The AI can read but never modify utility data: only validated SELECT-style queries run',
        '⚡ Non-technical support staff can query tariffs, readings and billing history in plain English',
        '🧪 Test suites for the privacy engine, SQL validation, MCP tools and conversation flow',
      ],
    },
    {
      id: 'bharat-smart-home',
      title: 'Bharat Smart Home – Enterprise IoT & Lifestyle Automation Platform',
      subtitle: 'Unified Smart Home Ecosystem with Real-Time Device Orchestration',
      category: 'mobile',
      tag: '🏢 Bharat Smart Services (Current Role)',
      demo: 'https://play.google.com/store/apps/details?id=com.bharat.smarthome',
      playStore: 'https://play.google.com/store/apps/details?id=com.bharat.smarthome',
      appStore: 'https://apps.apple.com/in/app/bharat-smart-home-energy-iot/id6751056935',
      screenshots: [
        '/projects/bsh/home.webp',
        '/projects/bsh/geyser.webp',
        '/projects/bsh/room.webp',
        '/projects/bsh/automations.webp',
      ],
      tech: ['React', 'TypeScript', 'Capacitor', 'Tailwind CSS', 'State Machine', 'WebSockets', 'IoT Protocols'],
      color: 'from-indigo-600 to-purple-600',
      problem:
        'Consumer smart home applications suffer from fragmented device pairing workflows, complex industrial energy dashboards that confuse everyday users, and high command latency across distributed appliances.',
      solution:
        'Designed and built an enterprise-grade smart home automation platform featuring room-based organization, customizable lifestyle scenes, condition-based automation schedules, and household energy insights.',
      architecture: [
        'Hierarchical Room & Device Control Engine (lighting, climate, relays, smart plugs)',
        'Lifestyle Scene Orchestration & conditional automation scheduler with timer routines',
        'Cross-platform native mobile shell via Capacitor for iOS and Android',
        'Household energy insights translating raw kWh into cost estimates',
      ],
      challenges: [
        'Achieving sub-100ms UI responsiveness for device toggle state updates over fluctuating Wi-Fi connections',
        'Balancing deep energy consumption intelligence with an intuitive, clutter-free lifestyle UI',
      ],
      impact: [
        'Unified multi-room appliance control with instant feedback across mobile and web',
        'V1 production platform serving next-generation residential smart home automation',
      ],
    },
    {
      id: 'temple-donation-hub',
      demo: 'https://happy-shamir.103-69-196-157.plesk.page/login',
      image: '/projects/covers/temple-kiosk.svg',
      screenshotFrame: 'browser',
      screenshots: [
        '/projects/temple/layout-editor.webp',
        '/projects/temple/donations.webp',
        '/projects/temple/layouts.webp',
        '/projects/temple/content.webp',
      ],
      title: 'Temple Donation Signage Hub & Devotee Android TV Network',
      subtitle: 'Dynamic Zero-Fee UPI QR Kiosk + Native Android TV Devotee Signage',
      category: 'fullstack',
      categories: ['fullstack', 'mobile'],
      tag: '💼 Freelance Client Production',
      tech: ['React', 'TypeScript', 'Node.js', 'Express', 'MySQL', 'Kotlin', 'Jetpack Compose', 'ExoPlayer', 'UPI QR API'],
      color: 'from-amber-500 to-orange-600',
      problem:
        'Religious institutions and temples faced slow manual paper receipt issuance, massive donation queue bottlenecks during festivals, and lacked digital signage screens to acknowledge devotees and announce pooja schedules.',
      solution:
        'Engineered an end-to-end devotional donation kiosk and digital signage TV ecosystem combining a web-based administrative hub with dynamic zero-transaction-fee UPI QR codes and a native Android TV app.',
      architecture: [
        'Devotee Donation Kiosk with dynamic instant-payment UPI QR generation and Razorpay merchant fallback',
        'Native Android TV client built in Kotlin & Jetpack Compose with simple 6-character claiming codes',
        'ExoPlayer (media3) offline video/image caching enabling continuous resilient playback during network loss',
        'Real-time donation ledger analytics with automated database schema migrations (MariaDB/MySQL)',
      ],
      challenges: [
        'Constructing dynamic instant-settlement UPI payment payloads with automated verification polling without intermediary fees',
        'Ensuring 24/7 continuous video playlist looping without memory leaks on entry-level Android TV hardware',
      ],
      impact: [
        '🌐 Live admin portal — demo access available on request (see Contact)',
        'Eliminated manual cash and paper receipt queues during peak festival rush',
        'Deployed live on temple donation kiosks and large devotional Android TV screens',
      ],
    },
    {
      id: 'hostel-hub-pro',
      demo: 'https://awesome-hertz.103-69-196-157.plesk.page/',
      image: '/projects/covers/hostel-hub.svg',
      screenshotFrame: 'browser',
      screenshots: [
        '/projects/hostel/audit-report.webp',
        '/projects/hostel/students.webp',
        '/projects/hostel/permissions.webp',
        '/projects/hostel/reports.webp',
        '/projects/hostel/report-types.webp',
      ],
      title: 'Hostel Hub Pro & Flutter App – Smart Hostel Management System',
      subtitle: 'Multi-Tenant Web Platform (TanStack Start) + Flutter Companion App',
      category: 'fullstack',
      categories: ['fullstack', 'mobile'],
      tag: '💼 Freelance Client Production',
      tech: ['TanStack Start', 'React', 'TypeScript', 'Node.js', 'Express', 'MySQL', 'Flutter', 'Dart', 'QR Code'],
      color: 'from-cyan-500 to-blue-600',
      problem:
        'Hostel management in educational institutions faced manual paper logs, security bottlenecks at gates, delay in parent permission approvals, and poor visibility into student whereabouts.',
      solution:
        'Architected a full-stack multi-tenant platform serving Students, Parents, Staff, and Security Guards. Built a 5-step movement audit trail (student request → parent verification with live photo → warden review → gate exit → gate return, each with GPS), QR gate passes, bulk CSV student import and PDF audit reports. The admin web app is live; the Flutter student/parent app is built and its store release is planned.',
      architecture: [
        'Multi-Role Authorization (Student, Parent, Staff, Security Guard)',
        'Time-Restricted QR Permission Engine for Gate Scanners',
        'Companion Flutter cross-platform mobile app for students and parents',
        'Real-Time Student Flow & Hostel Occupancy Dashboard on Plesk MySQL',
        'PDF audit reports: daily, monthly, students outside, exit/return history and per-student dossiers',
      ],
      challenges: [
        'Preventing unauthorized cross-hostel access for staff assigned to all hostels vs specific hostels',
        'Strict date/time calculations ensuring gate permissions expire dynamically after 24 hours',
      ],
      impact: [
        '🌐 Live admin portal — demo access available on request (see Contact)',
        'Replaces paper gate registers with a verifiable digital audit trail for every outing',
        'Parent live-photo verification and GPS at each step make passes hard to fake or share',
      ],
    },
    {
      id: 'signage-hub',
      demo: 'https://agitated-satoshi.103-69-196-157.plesk.page/login',
      image: '/projects/covers/signagehub.svg',
      screenshotFrame: 'browser',
      screenshots: [
        '/projects/signagehub/layout-editor.webp',
        '/projects/signagehub/devices.webp',
        '/projects/signagehub/dashboard.webp',
      ],
      title: 'SignageHub – Hybrid Digital Signage & TV Network',
      subtitle: 'Cloud Control + Offline Edge Android TV Architecture',
      category: 'fullstack',
      categories: ['fullstack', 'mobile'],
      tag: '💼 Freelance Client Production',
      tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'Kotlin', 'Jetpack Compose', 'Ktor', 'SQLite'],
      color: 'from-blue-600 to-indigo-500',
      problem:
        'Commercial digital signage screens require zero downtime during internet outages and seamless zero-configuration device pairing across retail locations.',
      solution:
        'Built a hybrid cloud dashboard coupled with a compiled local Windows server bundle that broadcasts UDP local discovery packets to auto-pair native Android TV apps.',
      architecture: [
        'Cloud Control Dashboard for central media scheduling & dynamic layouts',
        'UDP Broadcast Discovery for zero-config local TV pairing',
        'SQLite local caching on Android TV units ensuring uninterrupted offline playlist playback',
      ],
      challenges: [
        'Maintaining frame-accurate video and image transitions on Android TV under memory constraints',
        'Bi-directional sync between local Windows SQLite server and cloud Supabase database',
      ],
      impact: [
        '🌐 Live admin portal — demo access available on request (see Contact)',
        'Continuous display playback guaranteed via offline local SQLite cache',
        'Zero manual IP configuration required for screen deployment',
      ],
    },
    {
      id: 'feedback-flow',
      image: '/projects/covers/feedback-flow.svg',
      title: 'Feedback Flow – Enterprise Kiosk Survey & Device Network',
      subtitle: 'Offline-First Tablet Management & Live Canvas Builder',
      category: 'fullstack',
      tag: '💼 Freelance Client Production',
      tech: ['React', 'Node.js', 'Express', 'SQLite', 'Jetpack Compose', 'TypeScript', 'Tailwind CSS'],
      color: 'from-teal-500 to-emerald-600',
      problem:
        'Brick-and-mortar storefronts struggle with collecting customer feedback due to lost internet connectivity on kiosk tablets and rigid non-customizable survey UI.',
      solution:
        'Engineered an offline-first survey engine featuring a drag-and-drop live brand canvas builder and sub-admin licensing for remote tablet fleets.',
      architecture: [
        'Drag-and-Drop Live Canvas Builder for instant brand styling',
        'Native Jetpack Compose Android app with local SQLite queued responses',
        'Automatic batch upload sync when network connectivity is restored',
      ],
      challenges: [
        'Preventing customer data loss during abrupt tablet power losses',
        'Sub-admin multi-device licensing verification',
      ],
      impact: [
        'Guaranteed zero feedback loss in offline retail environments',
        'Customizable theme engine for multi-brand storefront deployments',
      ],
    },
    {
      id: 'samarth',
      image: '/projects/covers/samarth.svg',
      title: 'Samarth – Intelligent Agriculture & Climate Q&A Engine',
      subtitle: 'Natural Language to SQL Conversational Analytics',
      category: 'ai',
      tag: '🔬 Research & AI System',
      tech: ['FastAPI', 'DuckDB', 'Python', 'SQL', 'NLP', 'Streamlit'],
      github: 'https://github.com/gangireddymayur/Samarth-theChatBot',
      color: 'from-emerald-500 to-teal-500',
      problem:
        'Non-technical agricultural policy makers and researchers struggle to extract actionable insights from vast, tabular Indian government crop yield and rainfall datasets.',
      solution:
        'Built a rule-based NL-to-SQL engine with no external LLM: regex intent recognition, entity extraction and fuzzy state/crop matching generate SQL that runs on DuckDB, and every answer shows the SQL behind it.',
      architecture: [
        'FastAPI backend with rule-based intent parsing and SQL templates',
        'DuckDB in-memory analytical database for high-speed aggregation',
        'Streamlit interactive dashboard with downloadable analytical charts and query audit logs',
      ],
      challenges: [
        'Mapping free-form questions to the right tables and overlapping year ranges without an LLM',
        'Ensuring exact state and district name matching across historical datasets',
      ],
      impact: [
        'Instant cross-domain query resolution without writing manual SQL queries',
        '100% auditability with live generated SQL view for researchers',
      ],
    },
    {
      id: 'ship-detection',
      image: '/projects/covers/ship-detection.svg',
      title: 'Satellite Ship Detection with YOLOv8',
      subtitle: 'High-Resolution Optical Satellite Imagery Analysis',
      category: 'ai',
      tag: '🔬 Research & AI System',
      tech: ['Python', 'YOLOv8', 'Computer Vision', 'PyTorch', 'OpenCV', 'Streamlit'],
      demo: 'https://shipdetectionyolov8.streamlit.app/',
      github: 'https://github.com/gangireddymayur/Ship_Detection_YOLOv8',
      color: 'from-indigo-500 to-blue-600',
      problem:
        'Maritime surveillance requires precise extraction of ship vessels from high-resolution satellite imagery across vast ocean surfaces with heavy cloud clutter.',
      solution:
        'Trained a YOLOv8 detector on labelled aerial ship imagery and built a Streamlit app that shows bounding boxes, per-ship confidence scores and detection heatmaps.',
      architecture: [
        'YOLO-format dataset with train / validation / test splits',
        'YOLOv8 convolutional neural network trained on satellite vessel datasets',
        'Interactive Streamlit inference interface for image uploads and real-time bounding box visualization',
      ],
      challenges: [
        'Distinguishing small vessels from wave crests and wakes',
        'Optimizing model inference time for high-resolution satellite tiles',
      ],
      impact: [
        'Published live interactive Streamlit web application',
      ],
    },
    {
      id: 'multimodal-emotion',
      image: '/projects/covers/emotion-detection.svg',
      title: 'Multimodal Emotion Detection System (Face + Voice)',
      subtitle: 'Dual-Stream Deep Learning Fusion Model',
      category: 'ai',
      tag: '🔬 Research & AI System',
      tech: ['Python', 'Streamlit', 'PyTorch', 'EfficientNet-B4', 'OpenCV', 'Librosa', 'MFCC'],
      github: 'https://github.com/gangireddymayur/Multimodal-Emotion-Detection-System--Face---Voice-/tree/main',
      color: 'from-violet-500 to-purple-600',
      problem:
        'Single-modality emotion recognition (facial only or voice only) fails in real-world scenarios due to ambiguous expressions or noisy audio environments.',
      solution:
        'Engineered a multimodal fusion AI system combining facial emotion predictions (EfficientNet-B4) and speech audio features (MFCCs + MLP) to yield robust final predictions.',
      architecture: [
        'Facial pipeline: OpenCV frame extraction + EfficientNet-B4 CNN',
        'Audio pipeline: Librosa MFCC extraction + Multi-Layer Perceptron (MLP)',
        'Decision-level fusion network combining confidence scores from both modalities',
      ],
      challenges: [
        'Synchronizing video frames with speech audio timestamps during real-time webcam streams',
        'Fusing conflicting predictions between facial expressions and tone of voice',
      ],
      impact: [
        'Improved emotion classification accuracy over single-modality models',
        'Real-time webcam mode and uploaded video processing',
      ],
    },
    {
      id: 'chit-fund-sys',
      image: '/projects/covers/chit-fund.svg',
      title: 'Chit Fund Management System – Live Financial Platform',
      subtitle: 'Private Client Production System Deployed on Render',
      category: 'fullstack',
      tag: '💼 Freelance Client Production',
      tech: ['Python', 'Flask', 'Firebase', 'Server-Side Auth', 'Render'],
      color: 'from-slate-600 to-gray-800',
      problem:
        'Private financial firm needed a secure, accurate financial ledger system to track monthly member subscriptions, auctions, payout balances, and late payment penalties.',
      solution:
        'Built a production Flask web system backed by Firebase Realtime Database with strict server-side financial calculations and access controls.',
      architecture: [
        'Flask backend API handling financial transaction formulas',
        'Firebase Realtime Database for instant balance updates',
        'Server-side authenticated session management deployed live on Render',
      ],
      challenges: [
        'Ensuring zero penny rounding errors in complex monthly dividend split calculations',
        'Strict audit logging for financial compliance',
      ],
      impact: [
        'Successfully managed client financial schemes with 100% ledger accuracy',
        'Continuous live production operation',
      ],
    },
  ];

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => {
          if (activeFilter === 'enterprise') return p.tag?.includes('Bharat Smart Services');
          if (activeFilter === 'client') return p.tag?.includes('Freelance');
          return p.category === activeFilter || p.categories?.includes(activeFilter);
        });

  return (
    <section id="projects" className="py-24 relative bg-[#09090B]">
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono">
            <Layers className="w-3.5 h-3.5" />
            <span>PORTFOLIO & CASE STUDIES</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Featured Production Projects
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Real-world systems, machine learning pipelines, and mobile applications built for production clients and institutional deployments.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-indigo-600 text-white border border-indigo-400/40 shadow-lg shadow-indigo-600/30'
                  : 'bg-[#111113] text-zinc-400 hover:text-white border border-white/10 hover:border-white/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid - 4 Columns in a row */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group rounded-2xl bg-[#111113] border border-white/10 overflow-hidden hover:border-indigo-500/40 transition-all duration-500 shadow-xl flex flex-col justify-between"
              >
                <div>
                  {/* Card Media */}
                  <div className="relative aspect-video overflow-hidden bg-zinc-900">
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 group-hover:opacity-30 transition-opacity z-10`}
                    />
                    <ProjectCover
                      project={project}
                      className="group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-transparent to-transparent opacity-90 z-20" />
                    
                    <div className="absolute top-3 left-3 right-3 z-30 flex flex-wrap items-center justify-between gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#111113]/90 text-white text-[10px] font-mono border border-white/10 backdrop-blur-md">
                        {project.category.toUpperCase()}
                      </span>
                      {project.tag && (
                        <span className="px-2 py-0.5 rounded-md bg-black/80 text-indigo-300 text-[9px] font-medium border border-indigo-500/30 backdrop-blur-md">
                          {project.tag}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 space-y-3">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-2 leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-[11px] text-zinc-400 font-mono mt-1 line-clamp-1">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-xs text-zinc-300 leading-relaxed line-clamp-3">
                      {project.solution}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {project.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-white/5 text-zinc-400 text-[10px] font-mono border border-white/5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="p-5 pt-3.5 flex items-center justify-between gap-2 border-t border-white/10 mt-2">
                  <button
                    onClick={() => setSelectedCaseStudy(project)}
                    className="h-8 px-3 bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-300 rounded-lg text-xs font-semibold border border-indigo-500/30 flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Case Study</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {project.playStore && (
                      <a
                        href={project.playStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-emerald-400 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors"
                        title="Google Play Store"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </a>
                    )}
                    {project.appStore && (
                      <a
                        href={project.appStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-indigo-400 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors"
                        title="Apple App Store"
                      >
                        <Apple className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.demo && !project.playStore && !project.appStore && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors"
                        title={project.demoLabel ?? 'Open live site'}
                      >
                        <Globe className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-colors"
                        title="GitHub Repository"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Case Study Drawer Modal */}
        <ProjectCaseStudyModal
          project={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
        />

      </div>
    </section>
  );
};

export default Projects;
