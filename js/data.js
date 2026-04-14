/**
 * ============================================================
 *  DATA LAYER — Simulated Relational Database
 *  Tables: Students, Courses, Teachers, CourseTeachers,
 *          TimeSlots, Registrations, ExamSchedules,
 *          Payments, TransactionLog
 * ============================================================
 */

const DB = (() => {
  /* ───────────── Seed: Courses (20 CS courses) ───────────── */
  const _defaultCourses = [
    { id: 'C001', name: 'Data Structures & Algorithms',   code: 'CS201', credits: 4,
      description: 'Arrays, linked lists, stacks, queues, trees, graphs, hashing, sorting and searching with time-space complexity analysis.' },
    { id: 'C002', name: 'Database Management Systems',    code: 'CS202', credits: 4,
      description: 'ER modelling, relational algebra, SQL, normalization (1NF–BCNF), transactions, concurrency control and crash recovery.' },
    { id: 'C003', name: 'Operating Systems',               code: 'CS203', credits: 4,
      description: 'Process scheduling, synchronization, deadlocks, memory management, virtual memory, file systems and I/O subsystems.' },
    { id: 'C004', name: 'Computer Networks',               code: 'CS204', credits: 3,
      description: 'OSI & TCP/IP models, data-link protocols, IP addressing, routing algorithms, transport layer, DNS, HTTP and network security.' },
    { id: 'C005', name: 'Machine Learning',                code: 'CS301', credits: 4,
      description: 'Regression, classification, SVMs, decision trees, random forests, k-NN, clustering, dimensionality reduction and model evaluation.' },
    { id: 'C006', name: 'Artificial Intelligence',         code: 'CS302', credits: 4,
      description: 'Search algorithms (BFS, DFS, A*), game playing, constraint satisfaction, Bayesian networks, Markov models and planning.' },
    { id: 'C007', name: 'Web Technologies',                code: 'CS205', credits: 3,
      description: 'HTML5, CSS3, JavaScript ES6+, DOM manipulation, REST APIs, Node.js basics, React fundamentals and responsive design.' },
    { id: 'C008', name: 'Software Engineering',            code: 'CS206', credits: 3,
      description: 'SDLC models, Agile & Scrum, requirements engineering, UML, design patterns (GoF), testing strategies and CI/CD pipelines.' },
    { id: 'C009', name: 'Cloud Computing',                 code: 'CS303', credits: 3,
      description: 'Virtualization, IaaS/PaaS/SaaS, AWS core services, Docker containers, Kubernetes orchestration and serverless architectures.' },
    { id: 'C010', name: 'Cyber Security',                  code: 'CS304', credits: 3,
      description: 'Symmetric & asymmetric cryptography, PKI, firewalls, IDS/IPS, ethical hacking, OWASP Top 10 and digital forensics basics.' },
    { id: 'C011', name: 'Compiler Design',                 code: 'CS305', credits: 4,
      description: 'Lexical analysis, parsing (LL, LR), syntax-directed translation, intermediate code, code optimization and code generation.' },
    { id: 'C012', name: 'Theory of Computation',           code: 'CS306', credits: 3,
      description: 'Finite automata, regular expressions, context-free grammars, pushdown automata, Turing machines and decidability.' },
    { id: 'C013', name: 'Computer Architecture',           code: 'CS207', credits: 4,
      description: 'Instruction set design, pipelining, cache memory hierarchy, branch prediction, multicore processors and GPU architecture.' },
    { id: 'C014', name: 'Distributed Systems',             code: 'CS401', credits: 3,
      description: 'Clock synchronization, mutual exclusion, leader election, consensus (Paxos/Raft), replication and fault tolerance.' },
    { id: 'C015', name: 'Natural Language Processing',     code: 'CS402', credits: 4,
      description: 'Tokenization, POS tagging, named entity recognition, word embeddings, sequence models (RNN/LSTM) and transformer architecture.' },
    { id: 'C016', name: 'Computer Graphics',               code: 'CS307', credits: 3,
      description: 'Rasterization, 2D/3D transformations, viewing pipeline, shading models, texture mapping and ray tracing fundamentals.' },
    { id: 'C017', name: 'Big Data Analytics',              code: 'CS403', credits: 3,
      description: 'Hadoop ecosystem, MapReduce, Spark, Hive, data lakes, stream processing (Kafka) and NoSQL databases (MongoDB, Cassandra).' },
    { id: 'C018', name: 'Internet of Things',              code: 'CS308', credits: 3,
      description: 'Sensor networks, MQTT/CoAP protocols, edge computing, Arduino/Raspberry Pi interfacing and IoT security challenges.' },
    { id: 'C019', name: 'Blockchain Technology',           code: 'CS404', credits: 3,
      description: 'Distributed ledgers, consensus mechanisms, smart contracts (Solidity), Ethereum, Hyperledger and DApp development.' },
    { id: 'C020', name: 'Deep Learning',                   code: 'CS405', credits: 4,
      description: 'Perceptrons, CNNs, RNNs, GANs, autoencoders, transfer learning, attention mechanisms and training at scale with GPUs.' },
  ];

  /* ───────────── Seed: Teachers (30 teachers) ───────────── */
  const _defaultTeachers = [
    { id: 'T001', name: 'Dr. Rajesh Kumar',       experience: 15,
      bio: 'Dr. Rajesh Kumar is a distinguished professor specializing in algorithm design and competitive programming. He has published over 40 research papers in top-tier ACM and IEEE journals, and has guided 12 PhD scholars. He has been instrumental in establishing the university\'s ACM-ICPC training program, which has produced multiple national finalists.' },
    { id: 'T002', name: 'Prof. Sunita Agarwal',   experience: 12,
      bio: 'Prof. Sunita Agarwal brings extensive industry experience as a former Lead Database Architect at Infosys R&D. She specializes in query optimization, distributed databases, and real-time analytics pipelines. She has filed 3 patents on adaptive indexing strategies and regularly consults for enterprise data migration projects.' },
    { id: 'T003', name: 'Dr. Amit Joshi',         experience: 18,
      bio: 'Dr. Amit Joshi is renowned for his contributions to OS kernel development. He has actively contributed patches to the Linux kernel and authored two widely-adopted textbooks on operating system internals. His research on real-time scheduling algorithms is cited in over 300 academic publications worldwide.' },
    { id: 'T004', name: 'Prof. Kavita Deshmukh',  experience: 10,
      bio: 'Prof. Kavita Deshmukh is a network security researcher with 8 granted patents. She heads the university\'s Cyber Defense Lab and serves as a technical consultant for CERT-In. Her work on intrusion detection systems using deep learning has been recognized with the Young Scientist Award from DST.' },
    { id: 'T005', name: 'Dr. Vikram Malhotra',    experience: 20,
      bio: 'Dr. Vikram Malhotra is a pioneer in machine learning research in India. He has built and deployed AI solutions across 3 Fortune 500 companies and leads a research lab focused on explainable AI. He serves on the editorial board of the Journal of Machine Learning Research and has mentored over 50 graduate students.' },
    { id: 'T006', name: 'Prof. Neha Saxena',      experience: 8,
      bio: 'Prof. Neha Saxena transitioned from a successful career as a full-stack developer at Flipkart to academia. She built platforms serving over 1 million users and brings practical industry knowledge to her teaching. She is an active contributor to React and Node.js open-source ecosystems.' },
    { id: 'T007', name: 'Dr. Sanjay Bhatt',       experience: 14,
      bio: 'Dr. Sanjay Bhatt is a software engineering methodologist and certified Agile coach. He has consulted for Wipro, TCS, and HCL on process improvement and DevOps transformation. His book on Agile metrics and project estimation is considered a standard reference in Indian engineering colleges.' },
    { id: 'T008', name: 'Prof. Meenakshi Raman',  experience: 16,
      bio: 'Prof. Meenakshi Raman has collaborated extensively with ISRO on satellite communication signal processing. She developed adaptive beamforming algorithms used in India\'s GSAT series. Her 16 years of combined research and teaching have produced numerous award-winning student projects in DSP.' },
    { id: 'T009', name: 'Dr. Pradeep Nambiar',    experience: 11,
      bio: 'Dr. Pradeep Nambiar specializes in AI and NLP research. He led the MeitY-funded project to develop language processing tools for 8 Indian regional languages. His work on low-resource language models has been presented at ACL, EMNLP, and NAACL conferences.' },
    { id: 'T010', name: 'Prof. Anita Kulkarni',   experience: 9,
      bio: 'Prof. Anita Kulkarni is a cloud infrastructure specialist holding AWS Solutions Architect Professional and Google Cloud Professional certifications. She has designed multi-region cloud architectures for banking and healthcare sectors and runs the university\'s Cloud Innovation Lab.' },
    { id: 'T011', name: 'Dr. Manish Tiwari',      experience: 13,
      bio: 'Dr. Manish Tiwari is a cyber security expert and certified ethical hacker (CEH, OSCP). He has trained over 500 security professionals and conducted vulnerability assessments for government agencies. He also runs a popular cybersecurity blog with 100K+ monthly readers.' },
    { id: 'T012', name: 'Prof. Lakshmi Venkat',   experience: 17,
      bio: 'Prof. Lakshmi Venkat is an embedded systems architect with deep expertise in RTOS and automotive firmware. She has designed real-time control systems for Bosch and Continental, and her research on fail-safe embedded architectures is widely cited in automotive engineering literature.' },
    { id: 'T013', name: 'Dr. Harish Chandra',     experience: 22,
      bio: 'Dr. Harish Chandra is a veteran educator with 22 years in data structures and algorithms. He authored the most-referenced DSA textbook across Indian universities, used by over 200 institutions. His teaching methodology combines theoretical rigor with extensive problem-solving workshops.' },
    { id: 'T014', name: 'Prof. Rekha Pillai',     experience: 7,
      bio: 'Prof. Rekha Pillai is a young and dynamic database researcher specializing in NewSQL and distributed databases. She completed her PhD from IIT Bombay and has published papers on CockroachDB and TiDB internals. She actively mentors student teams for Smart India Hackathon.' },
    { id: 'T015', name: 'Dr. Suresh Raghavan',    experience: 19,
      bio: 'Dr. Suresh Raghavan is an operating systems guru with over 25 publications in SOSP and OSDI. He has consulted on OS-level security for Indian defense projects and contributed to the development of a custom RTOS for satellite payloads at ISRO.' },
    { id: 'T016', name: 'Prof. Deepa Mishra',     experience: 10,
      bio: 'Prof. Deepa Mishra is a networking expert and Cisco Certified Internetwork Expert (CCIE #45892). She has a decade of experience designing enterprise campus and WAN networks for Tata Communications and has trained 300+ CCNA/CCNP candidates.' },
    { id: 'T017', name: 'Dr. Arun Shankar',       experience: 15,
      bio: 'Dr. Arun Shankar is a deep learning specialist who co-developed an open-source DL framework used by 50K+ researchers globally. His research focuses on efficient inference on edge devices, and he has published at NeurIPS, ICML, and CVPR.' },
    { id: 'T018', name: 'Prof. Swati Jain',       experience: 6,
      bio: 'Prof. Swati Jain is a modern web technologies enthusiast and active open-source contributor. She has spoken at JSConf India and ReactConf, and her YouTube channel on full-stack development has 200K+ subscribers. She brings energy and practical skills to the classroom.' },
    { id: 'T019', name: 'Dr. Ramesh Iyer',        experience: 16,
      bio: 'Dr. Ramesh Iyer is a compiler design expert with deep knowledge of LLVM internals. He contributed to the GCC optimizer and has authored a comprehensive guide on modern compiler construction. His students have interned at compiler teams at Google, Apple, and Intel.' },
    { id: 'T020', name: 'Prof. Geeta Sharma',     experience: 14,
      bio: 'Prof. Geeta Sharma specializes in formal languages and automata theory. She has a gift for making abstract concepts tangible with visualizations and interactive tools. Her online course on Theory of Computation on NPTEL has been taken by 80,000+ learners.' },
    { id: 'T021', name: 'Dr. Anil Kapoor',        experience: 20,
      bio: 'Dr. Anil Kapoor is a computer architecture veteran who spent 10 years at Intel designing cache coherence protocols. He holds 6 patents on branch prediction algorithms and now leads the university\'s High-Performance Computing research group.' },
    { id: 'T022', name: 'Prof. Nisha Kumari',     experience: 11,
      bio: 'Prof. Nisha Kumari researches distributed consensus and fault-tolerant systems. She has contributed to the Apache ZooKeeper project and published extensively on Raft-based replication. She organizes the annual Distributed Systems Workshop at the university.' },
    { id: 'T023', name: 'Dr. Siddharth Menon',    experience: 9,
      bio: 'Dr. Siddharth Menon is an NLP researcher who completed postdoctoral work at Stanford NLP Group. His research on multilingual transformers for Indian languages won the Best Paper Award at COLING 2024. He actively mentors students for competitive NLP challenges on Kaggle.' },
    { id: 'T024', name: 'Prof. Ritika Bose',      experience: 8,
      bio: 'Prof. Ritika Bose specializes in computer graphics and game engine design. She previously worked at Ubisoft on rendering pipelines and has developed an open-source educational ray tracer. Her graphics programming workshops are among the most popular at the university.' },
    { id: 'T025', name: 'Dr. Pranav Gupta',       experience: 12,
      bio: 'Dr. Pranav Gupta is a big data specialist with expertise in the Hadoop and Spark ecosystems. He has built data pipelines processing 10TB+ daily at Amazon and now brings that scale-thinking to his classroom. He is a Databricks Certified Developer.' },
    { id: 'T026', name: 'Prof. Vandana Singh',    experience: 7,
      bio: 'Prof. Vandana Singh focuses on IoT systems and edge computing. She has built smart campus solutions and her research on energy-efficient sensor networks has been funded by DST. She collaborates with Bosch India on industrial IoT projects.' },
    { id: 'T027', name: 'Dr. Kunal Mehta',        experience: 10,
      bio: 'Dr. Kunal Mehta is a blockchain researcher and Ethereum core contributor. He has audited smart contracts worth $50M+ in DeFi protocols and developed a Solidity security analysis tool. He teaches blockchain with a strong emphasis on practical security considerations.' },
    { id: 'T028', name: 'Prof. Divya Rajan',      experience: 13,
      bio: 'Prof. Divya Rajan is a deep learning expert specializing in generative models. Her research on medical image synthesis using GANs has been adopted by two hospital chains. She chairs the university\'s AI Ethics Committee and advocates for responsible AI deployment.' },
    { id: 'T029', name: 'Dr. Ashok Patel',        experience: 17,
      bio: 'Dr. Ashok Patel is a software engineering veteran with 17 years split between Microsoft and academia. He led the testing infrastructure team for Azure DevOps and now teaches advanced software quality assurance and formal verification methods.' },
    { id: 'T030', name: 'Prof. Madhavi Rao',      experience: 11,
      bio: 'Prof. Madhavi Rao specializes in cloud-native application development. She has architected microservices systems for Zoho Corporation and holds all three AWS Associate certifications. Her lab projects emphasize production-grade DevOps practices with Terraform and Kubernetes.' },
  ];

  /* ───── CourseTeachers (each course: 2-3 teachers) ───── */
  const _defaultCourseTeachers = [
    // C001 — DSA
    { courseId: 'C001', teacherId: 'T001', enrolledCount: 25, maxCapacity: 60 },
    { courseId: 'C001', teacherId: 'T013', enrolledCount: 18, maxCapacity: 60 },
    // C002 — DBMS
    { courseId: 'C002', teacherId: 'T002', enrolledCount: 30, maxCapacity: 60 },
    { courseId: 'C002', teacherId: 'T014', enrolledCount: 12, maxCapacity: 60 },
    // C003 — OS
    { courseId: 'C003', teacherId: 'T003', enrolledCount: 22, maxCapacity: 60 },
    { courseId: 'C003', teacherId: 'T015', enrolledCount: 35, maxCapacity: 60 },
    // C004 — CN
    { courseId: 'C004', teacherId: 'T004', enrolledCount: 28, maxCapacity: 60 },
    { courseId: 'C004', teacherId: 'T016', enrolledCount: 15, maxCapacity: 60 },
    // C005 — ML
    { courseId: 'C005', teacherId: 'T005', enrolledCount: 38, maxCapacity: 60 },
    { courseId: 'C005', teacherId: 'T017', enrolledCount: 20, maxCapacity: 60 },
    // C006 — AI
    { courseId: 'C006', teacherId: 'T009', enrolledCount: 29, maxCapacity: 60 },
    { courseId: 'C006', teacherId: 'T005', enrolledCount: 21, maxCapacity: 60 },
    // C007 — Web Tech
    { courseId: 'C007', teacherId: 'T006', enrolledCount: 27, maxCapacity: 60 },
    { courseId: 'C007', teacherId: 'T018', enrolledCount: 8,  maxCapacity: 60 },
    // C008 — SE
    { courseId: 'C008', teacherId: 'T007', enrolledCount: 19, maxCapacity: 60 },
    { courseId: 'C008', teacherId: 'T029', enrolledCount: 31, maxCapacity: 60 },
    // C009 — Cloud
    { courseId: 'C009', teacherId: 'T010', enrolledCount: 16, maxCapacity: 60 },
    { courseId: 'C009', teacherId: 'T030', enrolledCount: 22, maxCapacity: 60 },
    // C010 — Cyber Security
    { courseId: 'C010', teacherId: 'T011', enrolledCount: 23, maxCapacity: 60 },
    { courseId: 'C010', teacherId: 'T004', enrolledCount: 37, maxCapacity: 60 },
    // C011 — Compiler Design
    { courseId: 'C011', teacherId: 'T019', enrolledCount: 14, maxCapacity: 60 },
    { courseId: 'C011', teacherId: 'T020', enrolledCount: 26, maxCapacity: 60 },
    // C012 — Theory of Computation
    { courseId: 'C012', teacherId: 'T020', enrolledCount: 18, maxCapacity: 60 },
    { courseId: 'C012', teacherId: 'T019', enrolledCount: 33, maxCapacity: 60 },
    // C013 — Computer Architecture
    { courseId: 'C013', teacherId: 'T021', enrolledCount: 20, maxCapacity: 60 },
    { courseId: 'C013', teacherId: 'T012', enrolledCount: 11, maxCapacity: 60 },
    // C014 — Distributed Systems
    { courseId: 'C014', teacherId: 'T022', enrolledCount: 15, maxCapacity: 60 },
    { courseId: 'C014', teacherId: 'T010', enrolledCount: 28, maxCapacity: 60 },
    // C015 — NLP
    { courseId: 'C015', teacherId: 'T023', enrolledCount: 10, maxCapacity: 60 },
    { courseId: 'C015', teacherId: 'T009', enrolledCount: 24, maxCapacity: 60 },
    // C016 — Computer Graphics
    { courseId: 'C016', teacherId: 'T024', enrolledCount: 13, maxCapacity: 60 },
    { courseId: 'C016', teacherId: 'T008', enrolledCount: 30, maxCapacity: 60 },
    // C017 — Big Data
    { courseId: 'C017', teacherId: 'T025', enrolledCount: 17, maxCapacity: 60 },
    { courseId: 'C017', teacherId: 'T002', enrolledCount: 34, maxCapacity: 60 },
    // C018 — IoT
    { courseId: 'C018', teacherId: 'T026', enrolledCount: 9,  maxCapacity: 60 },
    { courseId: 'C018', teacherId: 'T012', enrolledCount: 21, maxCapacity: 60 },
    // C019 — Blockchain
    { courseId: 'C019', teacherId: 'T027', enrolledCount: 11, maxCapacity: 60 },
    { courseId: 'C019', teacherId: 'T011', enrolledCount: 19, maxCapacity: 60 },
    // C020 — Deep Learning
    { courseId: 'C020', teacherId: 'T017', enrolledCount: 25, maxCapacity: 60 },
    { courseId: 'C020', teacherId: 'T028', enrolledCount: 16, maxCapacity: 60 },
  ];

  const _defaultTimeSlots = [
    { id: 'TS01', label: '9:00 AM – 12:00 PM', start: '09:00', end: '12:00' },
    { id: 'TS02', label: '1:30 PM – 4:30 PM',  start: '13:30', end: '16:30' },
  ];

  /* ──── Persistence ──── */
  const STORAGE_KEY = 'crs_database';
  const SESSION_KEY = 'crs_session';

  function _seedDB() {
    return {
      students:       [],
      courses:        structuredClone(_defaultCourses),
      teachers:       structuredClone(_defaultTeachers),
      courseTeachers:  structuredClone(_defaultCourseTeachers),
      timeSlots:      structuredClone(_defaultTimeSlots),
      registrations:  [],
      examSchedules:  [],   // generated when course is registered
      payments:       [],   // exam fee payment records
      transactionLog: [],
    };
  }

  function _loadOrSeed() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        // ensure new tables exist for upgrades
        if (!parsed.examSchedules) parsed.examSchedules = [];
        if (!parsed.payments) parsed.payments = [];
        return parsed;
      } catch (_) { /* corrupt → reseed */ }
    }
    const seed = _seedDB();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }

  let _data = _loadOrSeed();

  function _persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(_data));
  }

  /* ──── Exam schedule generator ──── */
  function _generateExamSchedule(registrationId, courseId) {
    const base = new Date();
    // CT-1: ~3 weeks out, CT-2: ~7 weeks, CT-3: ~11 weeks, Final: ~15 weeks
    const offsets = [
      { type: 'CT-1',        weekOffset: 3,  fee: 500  },
      { type: 'CT-2',        weekOffset: 7,  fee: 500  },
      { type: 'CT-3',        weekOffset: 11, fee: 500  },
      { type: 'Final Exam',  weekOffset: 15, fee: 1500 },
    ];
    offsets.forEach((o, i) => {
      const examDate = new Date(base);
      examDate.setDate(examDate.getDate() + o.weekOffset * 7 + Math.floor(Math.random() * 5));
      const examId = `EX-${registrationId}-${i + 1}`;
      _data.examSchedules.push({
        id: examId,
        registrationId,
        courseId,
        type: o.type,
        date: examDate.toISOString().split('T')[0],
        fee: o.fee,
      });
      _data.payments.push({
        id: `PAY-${examId}`,
        examId,
        registrationId,
        courseId,
        amount: o.fee,
        status: 'unpaid',  // unpaid | paid
        paidAt: null,
      });
    });
  }

  /* ══════════════════════════════════════
   *  PUBLIC API
   * ══════════════════════════════════════ */
  return {
    /* --- Getters --- */
    getStudents()        { return structuredClone(_data.students); },
    getCourses()         { return structuredClone(_data.courses); },
    getTeachers()        { return structuredClone(_data.teachers); },
    getCourseTeachers()  { return structuredClone(_data.courseTeachers); },
    getTimeSlots()       { return structuredClone(_data.timeSlots); },
    getRegistrations()   { return structuredClone(_data.registrations); },
    getTransactionLog()  { return structuredClone(_data.transactionLog); },
    getExamSchedules()   { return structuredClone(_data.examSchedules); },
    getPayments()        { return structuredClone(_data.payments); },

    /* --- Finders --- */
    findStudentByEmail(email) {
      return structuredClone(_data.students.find(s => s.email === email)) || null;
    },
    findStudentById(id) {
      return structuredClone(_data.students.find(s => s.id === id)) || null;
    },
    findCourseById(id) {
      return structuredClone(_data.courses.find(c => c.id === id)) || null;
    },
    findTeacherById(id) {
      return structuredClone(_data.teachers.find(t => t.id === id)) || null;
    },

    /* --- Student self-registration --- */
    registerStudent(name, email, password, cgpa) {
      if (_data.students.some(s => s.email === email)) {
        return { success: false, message: 'An account with this email already exists.' };
      }
      const id = 'S' + (_data.students.length + 1).toString().padStart(4, '0');
      const student = { id, name, email, password, department: 'Computer Science', cgpa: parseFloat(cgpa) };
      _data.students.push(student);
      _persist();
      return { success: true, message: 'Account created successfully!', student: structuredClone(student) };
    },

    /* --- Auth --- */
    authenticate(email, password) {
      const student = _data.students.find(s => s.email === email && s.password === password);
      if (!student) return null;
      return structuredClone(student);
    },

    /* --- Teachers for course (filtered < 40, sorted ascending) --- */
    getAvailableTeachersForCourse(courseId) {
      const mappings = _data.courseTeachers
        .filter(ct => ct.courseId === courseId && ct.enrolledCount < 40);
      mappings.sort((a, b) => a.enrolledCount - b.enrolledCount);
      return mappings.map(ct => {
        const t = _data.teachers.find(t => t.id === ct.teacherId);
        return { ...structuredClone(t), enrolledCount: ct.enrolledCount, maxCapacity: ct.maxCapacity };
      });
    },

    /* --- Registration queries --- */
    getStudentRegistrations(studentId) {
      return structuredClone(_data.registrations.filter(r => r.studentId === studentId));
    },
    isAlreadyRegistered(studentId, courseId) {
      return _data.registrations.some(r => r.studentId === studentId && r.courseId === courseId);
    },
    getStudentCredits(studentId) {
      return _data.registrations
        .filter(r => r.studentId === studentId)
        .reduce((sum, r) => {
          const c = _data.courses.find(c => c.id === r.courseId);
          return sum + (c ? c.credits : 0);
        }, 0);
    },

    /* --- Exam / Payment queries --- */
    getExamsByRegistration(registrationId) {
      return structuredClone(_data.examSchedules.filter(e => e.registrationId === registrationId));
    },
    getStudentExams(studentId) {
      const regIds = _data.registrations.filter(r => r.studentId === studentId).map(r => r.id);
      return structuredClone(_data.examSchedules.filter(e => regIds.includes(e.registrationId)));
    },
    getStudentPayments(studentId) {
      const regIds = _data.registrations.filter(r => r.studentId === studentId).map(r => r.id);
      return structuredClone(_data.payments.filter(p => regIds.includes(p.registrationId)));
    },
    getPaymentForExam(examId) {
      return structuredClone(_data.payments.find(p => p.examId === examId)) || null;
    },

    /* --- Pay for an exam --- */
    payExamFee(paymentId) {
      const pay = _data.payments.find(p => p.id === paymentId);
      if (!pay) return { success: false, message: 'Payment record not found.' };
      if (pay.status === 'paid') return { success: false, message: 'Already paid.' };
      pay.status = 'paid';
      pay.paidAt = new Date().toISOString();
      _persist();
      return { success: true, message: 'Payment successful!' };
    },

    /* ──── Course Registration (transactional) ──── */
    registerCourse(studentId, courseId, teacherId, timeSlotId) {
      const log = [];
      const txId = 'TX-' + Date.now();
      log.push({ txId, action: 'Transaction Started',          ts: new Date().toISOString() });
      log.push({ txId, action: 'Validating student existence', ts: new Date().toISOString() });

      const student = _data.students.find(s => s.id === studentId);
      if (!student) {
        log.push({ txId, action: 'Rollback executed — student not found', ts: new Date().toISOString() });
        _data.transactionLog.push(...log); _persist();
        return { success: false, message: 'Student not found.', log };
      }

      log.push({ txId, action: 'Validating course existence', ts: new Date().toISOString() });
      const course = _data.courses.find(c => c.id === courseId);
      if (!course) {
        log.push({ txId, action: 'Rollback executed — course not found', ts: new Date().toISOString() });
        _data.transactionLog.push(...log); _persist();
        return { success: false, message: 'Course not found.', log };
      }

      log.push({ txId, action: 'Checking duplicate registration', ts: new Date().toISOString() });
      if (this.isAlreadyRegistered(studentId, courseId)) {
        log.push({ txId, action: 'Rollback executed — duplicate', ts: new Date().toISOString() });
        _data.transactionLog.push(...log); _persist();
        return { success: false, message: 'Already registered for this course.', log };
      }

      log.push({ txId, action: 'Savepoint Created',              ts: new Date().toISOString() });
      log.push({ txId, action: 'Validating seat availability',   ts: new Date().toISOString() });

      const mapping = _data.courseTeachers.find(ct => ct.courseId === courseId && ct.teacherId === teacherId);
      if (!mapping || mapping.enrolledCount >= mapping.maxCapacity) {
        log.push({ txId, action: 'Rollback executed — section full or invalid', ts: new Date().toISOString() });
        _data.transactionLog.push(...log); _persist();
        return { success: false, message: 'Section full or invalid.', log };
      }

      log.push({ txId, action: 'Inserting registration record',   ts: new Date().toISOString() });
      const regId = 'R' + (_data.registrations.length + 1).toString().padStart(4, '0');
      _data.registrations.push({
        id: regId, studentId, courseId, teacherId, timeSlotId,
        registeredAt: new Date().toISOString(),
      });

      log.push({ txId, action: 'Updating enrollment count (+1)',  ts: new Date().toISOString() });
      mapping.enrolledCount += 1;

      log.push({ txId, action: 'Generating exam schedule',        ts: new Date().toISOString() });
      _generateExamSchedule(regId, courseId);

      log.push({ txId, action: 'Commit successful',               ts: new Date().toISOString() });
      _data.transactionLog.push(...log);
      _persist();

      return { success: true, message: `Registered for ${course.name}!`, log, registrationId: regId };
    },

    /* ──── Drop course ──── */
    dropRegistration(registrationId) {
      const log = [];
      const txId = 'TX-' + Date.now();
      log.push({ txId, action: 'Transaction Started',           ts: new Date().toISOString() });

      const idx = _data.registrations.findIndex(r => r.id === registrationId);
      if (idx === -1) {
        log.push({ txId, action: 'Rollback — not found', ts: new Date().toISOString() });
        _data.transactionLog.push(...log); _persist();
        return { success: false, message: 'Registration not found.', log };
      }

      const reg = _data.registrations[idx];
      log.push({ txId, action: 'Savepoint Created',              ts: new Date().toISOString() });
      _data.registrations.splice(idx, 1);
      log.push({ txId, action: 'Deleting registration + exams',  ts: new Date().toISOString() });

      // Remove related exams + payments
      _data.examSchedules = _data.examSchedules.filter(e => e.registrationId !== registrationId);
      _data.payments = _data.payments.filter(p => p.registrationId !== registrationId);

      const mapping = _data.courseTeachers.find(ct => ct.courseId === reg.courseId && ct.teacherId === reg.teacherId);
      if (mapping && mapping.enrolledCount > 0) mapping.enrolledCount -= 1;

      log.push({ txId, action: 'Commit successful', ts: new Date().toISOString() });
      _data.transactionLog.push(...log);
      _persist();

      const course = _data.courses.find(c => c.id === reg.courseId);
      return { success: true, message: `Dropped ${course ? course.name : 'course'}.`, log };
    },

    /* Reset */
    resetDatabase() {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(SESSION_KEY);
      _data = _loadOrSeed();
    },
  };
})();
