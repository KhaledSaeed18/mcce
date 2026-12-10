import type { CurriculumYear } from "@/lib/curriculum/types";

const YEAR_1_FALL: CurriculumYear["semesters"][number] = {
  courses: [
    {
      code: "CENG507",
      corequisites: [],
      credits: 3,
      description:
        "This course introduces the student to the development of embedded systems from the ground up. The student is introduced to advanced microcontrollers (e.g., ARM Cortex-M) platform and related application development tool chain that can be used for creating embedded systems. Design and implementation of real-time embedded systems. This is a practical, project oriented course that allows the student to gain the required skills for creating embedded systems and applications.",
      kind: "course",
      name: "Embedded Systems",
      objectives: [
        "Introduce the architecture of ARM processors.",
        "Develop low-power embedded systems with hardware, software, and sensors.",
        "Build a programmable embedded platform from scratch and interface a variety of sensors.",
        "Use a real-time operating system (FreeRTOS) for multitasking.",
      ],
      prerequisites: [],
      requirementCategory: "core",
      topics: [
        "ARM Cortex-M architecture",
        "Real-time embedded systems",
        "FreeRTOS",
        "Sensor interfacing",
      ],
    },
    {
      code: "EENG527",
      corequisites: [],
      credits: 3,
      description:
        "The objective of this course is to build a good understanding of the principles of Digital Signal Processing starting from the theoretical analysis of Discrete Time Systems up to the design and implementation of Digital Filters. Topics include: Analog to Digital Conversion, sampling, quantization, coding, Z-transform and its applications, structures for FIR and IIR systems, design and implementation of Filters using: window, frequency sampling and equiripple filter. In order to provide students with strong foundation of engineering practices and perform a practical application of the acquired knowledges, some design and simulation examples using Matlab are covered.",
      kind: "course",
      name: "Digital Signal Processing",
      objectives: [
        "Introduce the fundamentals of digital signals and systems.",
        "Characterize signals and systems.",
        "Introduce the design of FIR and IIR filters and analyze the performance of these filters.",
      ],
      prerequisites: [],
      requirementCategory: "major-requirement",
      topics: [
        "Analog to digital conversion",
        "Sampling and quantization",
        "Z-transform",
        "FIR and IIR filter design",
      ],
    },
    {
      code: "EENG537",
      corequisites: [],
      credits: 3,
      description:
        "The course is an introduction to modern digital communications at a graduate/senior undergraduate level. The coverage emphasizes a conceptual understanding of principles, techniques, and fundamental limits in digital communication systems. This course covers modulation for digital communications over additive white Gaussian noise (AWGN) channels: bandpass and lowpass signal representation; signal space representation of waveforms; modulation; demodulation; optimum receivers for AWGN channels; probability of error analysis; channel coding; synchronization; an introduction to digital communication through band-limited channels.",
      kind: "course",
      name: "Digital Communications",
      objectives: [
        "Introduce the fundamental building blocks of modern digital communications systems.",
        "Analyze the performance of different digital modulation schemes.",
        "Introduce the Additive White Gaussian Noise (AWGN) channel model.",
        "Analyze optimum receivers for the AWGN channel.",
      ],
      prerequisites: [],
      requirementCategory: "major-requirement",
      topics: [
        "AWGN channel model",
        "Digital modulation",
        "Optimum receiver design",
        "Channel coding",
        "Synchronization",
      ],
    },
    {
      code: "ENGG515",
      corequisites: [],
      credits: 3,
      description:
        "This course covers core mathematical theories required by upper undergraduate and graduate engineering students. The course covers topics in operations research, graph theory, statistics and statistical inference that have a direct application to engineering applications.",
      kind: "course",
      name: "Advanced Engineering Mathematics",
      objectives: [
        "Understand graph theory, formulate engineering problems using graph theory, and apply known algorithms and tools to solve these problems.",
        "Acquire knowledge about Markov Chains and the ability to formulate engineering problems as Markov chains.",
        "Introduce queuing theory and its different models.",
        "Formulate nonlinear optimization problems and solve these problems using constrained and unconstrained algorithms.",
      ],
      prerequisites: [],
      requirementCategory: "core",
      topics: [
        "Operations research",
        "Graph theory",
        "Statistics and statistical inference",
      ],
    },
  ],
  id: "y1-fall",
  label: "Fall Semester",
  term: "fall",
};

const YEAR_1_SPRING: CurriculumYear["semesters"][number] = {
  courses: [
    {
      code: "CENG557",
      corequisites: [],
      credits: 3,
      description:
        "After introducing the basic network architecture terms represented by the TCP/IP stack in CENG415 (Communication networks) course, student needs a deeper look to the backbone terminologies of communication networks. The main objective of Advanced Network Architectures course is to describe the different network technologies that are used by the service providers (mainly of the Internet) in order to build an international communication network. The student will be first introduced to the major access technologies that run nowadays to help the end user accessing international networks. Then, an inside look to the core network architecture technologies such as SONET/SDH, ATM and MPLS will be given. The course will also provide the student with an outstanding knowledge about the Quality of Service and Quality of Experience as a major need in the communication networks.",
      kind: "course",
      name: "Advanced Network Architectures",
      objectives: [
        "Study backbone terminologies in detail.",
        "Introduce the different network technologies used by service providers.",
        "Study quality of service and quality of experience in communication networks.",
      ],
      prerequisites: ["ENGG515"],
      requirementCategory: "major-requirement",
      topics: [
        "SONET/SDH",
        "ATM",
        "MPLS",
        "Quality of Service (QoS)",
        "Quality of Experience (QoE)",
      ],
    },
    {
      code: "EENG587",
      corequisites: [],
      credits: 3,
      description:
        "This course introduces the applications and challenges of current and envisioned wireless systems, as well as the fundamental principles underlying wireless communications. Topics include: overview of current wireless standards, wireless channels characteristics and models, path loss, shadowing, noise, interference, link budget, flat and frequency selective properties of multipath fading, capacity limits, diversity and combining techniques, multiple antenna techniques MIMO and space-time coding, multicarrier modulation and orthogonal frequency division multiplexing OFDM, spread-spectrum and frequency hopping techniques, multi-user systems.",
      kind: "course",
      name: "Wireless Communication",
      objectives: [
        "Introduce the fundamental principles underlying wireless communications.",
        "Discuss and compare wireless standards.",
        "Introduce and analyze frequency division multiplexing schemes.",
        "Introduce and analyze frequency hopping schemes and multi-user systems.",
      ],
      prerequisites: ["EENG537"],
      requirementCategory: "major-requirement",
      topics: [
        "Multipath fading",
        "MIMO and space-time coding",
        "OFDM",
        "Spread-spectrum techniques",
        "Link budget analysis",
      ],
    },
    {
      code: "CENG675",
      corequisites: ["CENG557"],
      credits: 3,
      description:
        "This course introduces students to multimedia systems concepts: fundamentals, theory, current practices, and future trends. A brief revision of signals, LTI systems, Fourier Transforms, and sampling precedes an introduction to image, video, audio, and graphics representation. Coding standards and compression techniques for the three media types are studied next with a focus on current practices. Topics related to content distribution and quality of service over wired and wireless networks are discussed. The course also addresses watermarking and encryption techniques for intellectual property protection.",
      kind: "course",
      name: "Multimedia Networks",
      objectives: [],
      prerequisites: ["EENG527"],
      requirementCategory: "major-elective",
      topics: [
        "Image, video, and audio coding",
        "Compression standards",
        "Content distribution",
        "Watermarking and encryption",
      ],
    },
    {
      code: "CENG566",
      corequisites: ["CENG566L"],
      credits: 3,
      description:
        "This course introduces machine learning topics and algorithms. Machine learning uses techniques such as optimization, statistics, and programming among others to create a system that is able to process data provide predictions without human interference. Topics included: Datasets, Supervised and unsupervised learning, reinforced learning, decision trees, Clustering, pattern recognition. This course prepares students for research and industrial applications that utilize machine learning. This course is part of Data Science Track offered by the Department of Computer and Communication Engineering.",
      kind: "course",
      name: "Machine Learning",
      objectives: [
        "Teach the fundamental algorithms of machine learning.",
        "Introduce the concept of a single perceptron.",
        "Introduce single-layer multi-perceptron networks.",
        "Introduce multiple-layer perceptron networks.",
      ],
      prerequisites: ["EENG527", "ENGG515"],
      requirementCategory: "major-elective",
      topics: [
        "Supervised learning",
        "Unsupervised learning",
        "Reinforcement learning",
        "Decision trees",
        "Clustering",
        "Pattern recognition",
      ],
    },
    {
      code: "CENG566L",
      corequisites: ["CENG566"],
      credits: 1,
      description:
        "This lab course consists of a set of experiments that implement machine learning algorithms. Software programs will be created to simulate real life applications. The aim of this course is to enable students to analyze, and employ datasets, and implement supervised and unsupervised machine-learning algorithms.",
      kind: "lab",
      name: "Machine Learning Laboratory",
      objectives: [],
      prerequisites: ["ENGG515", "EENG527"],
      requirementCategory: "major-elective",
    },
  ],
  id: "y1-spring",
  label: "Spring Semester",
  term: "spring",
};

const CURRICULUM_YEAR_1: CurriculumYear = {
  id: "y1",
  label: "First Year",
  semesters: [YEAR_1_FALL, YEAR_1_SPRING],
  year: 1,
};

const YEAR_2_FALL: CurriculumYear["semesters"][number] = {
  courses: [
    {
      code: "CENG695A",
      corequisites: [],
      credits: 3,
      description:
        "Supervisor mentored engineering project, the first half of the master thesis. Groups of two students choose a topic with AI at its core, agree it with their supervisor, and review the literature systematically. By the end of the term the group submits chapters 1 to 5 of the department thesis template and a preliminary system design, and presents them to the thesis committee. Graded on weekly progress (30%), the final report (40%), and the final presentation (30%).",
      kind: "thesis",
      name: "Master Thesis Project (Part I)",
      note: "Taken in your second-to-last semester, with a GPA of 2.0 or above and at least 24 program credits completed. Students who miss a condition are dropped from the section.",
      objectives: [
        "Develop a solution to an identified engineering problem.",
        "Create a solution to an existing engineering problem as part of an engineering team.",
      ],
      prerequisites: ["EENG537", "EENG527", "CENG557", "ENGG515"],
      requirementCategory: "major-requirement",
      topics: [
        "Topic selection",
        "Systematic literature review",
        "Background and problem statement",
        "Non-technical aspects",
        "Preliminary system design",
      ],
    },
    {
      code: "ENGG550",
      corequisites: [],
      credits: 3,
      description:
        "This course covers the fundamentals of project management for engineering professionals. It reviews the project management framework in organizations and covers in depth the tools and techniques used in initiating, planning, executing, monitoring, controlling and concluding a project to achieve the set goals within schedule and budget targets. Real life engineering project examples are used to demonstrate the application of project management concepts to engineering projects. The course is aligned with the Project Management Institute's (PMI's) Project Management Body of Knowledge (PMBOK) and helps learners to prepare for PMI certification exams.",
      kind: "course",
      name: "Engineering Project Management and Control",
      note: "Also offered in Spring. Fall is the recommended term.",
      objectives: [],
      prerequisites: [],
      requirementCategory: "major-elective",
      topics: [
        "Project management framework",
        "PMBOK / PMI certification prep",
        "Schedule and budget control",
      ],
    },
    {
      code: "CENG625",
      corequisites: [],
      credits: 3,
      description:
        "This course provides a thorough understanding of modern applied cryptography for students in computer and communications engineering. The course teaches all modern cryptographic schemes of practical relevance, including AES, DES and 3DES, modes of operation, security services, RSA, Diffie-Hellman key exchange, user authentication, digital signature algorithms, and the SHA hash/MAC function family. Protocols and key establishment methods, including certificates and public-key infrastructure, are also introduced. In addition, the course covers the mathematical principles on which modern cryptography is based.",
      kind: "course",
      name: "Cryptography & Advanced Computer Security",
      objectives: [
        "Apply symmetric ciphers such as AES, DES, and 3DES with appropriate modes of operation.",
        "Apply asymmetric schemes including RSA and Diffie-Hellman key exchange.",
        "Use authentication, digital signatures, and SHA hash/MAC functions to provide security services.",
        "Explain certificate and public-key infrastructure based key establishment.",
        "Apply the mathematical principles underlying modern cryptography.",
      ],
      prerequisites: ["CENG557", "ENGG515"],
      requirementCategory: "major-elective",
      topics: [
        "AES, DES, and 3DES",
        "Modes of operation",
        "RSA and Diffie-Hellman",
        "Authentication and digital signatures",
        "SHA hash and MAC functions",
        "Certificates and PKI",
      ],
    },
    {
      code: "CENG645",
      corequisites: [],
      credits: 3,
      description:
        "This course aims to cover the breadth of topics relevant to state-of-the-art mobile communication networks. The course deals with the fundamental cellular network concepts such as frequency reuse, duplexing, handoff, trunking, frequency management, channel assignment, and antenna design. Covered systems include: Global System for Mobile communications (GSM), Interim Standard 95 (IS-95), Universal Mobile Telecommunications System (UMTS), also known as Wideband Code Division Multiple Access (WCDMA), 3GPP Long-Term Evolution (LTE), and WiMAX. The course also addresses physical layer aspects, Medium Access Control (MAC) layer, networking considerations, radio resource allocation, sharing, control and management in cellular networks, uplink and downlink scheduling issues, as well as capacity evolution for the radio access network.",
      kind: "course",
      name: "Mobile Communication",
      objectives: [
        "Describe the topics relevant to mobile communication networks.",
        "Explain the multiple mobile communications standards.",
        "Explain the multiple network layers as applied to mobile communications.",
      ],
      prerequisites: ["EENG587"],
      requirementCategory: "major-elective",
      topics: [
        "Cellular concepts and frequency reuse",
        "GSM and IS-95",
        "UMTS/WCDMA",
        "LTE and WiMAX",
        "MAC and radio resource management",
        "Uplink and downlink scheduling",
      ],
    },
    {
      code: "CENG646",
      corequisites: [],
      credits: 3,
      description:
        "The course delves into the fundamentals of exploring and extracting insights from datasets. Students learn essential preprocessing techniques to clean, transform, and prepare data for analysis, followed by an understanding of the data mining pipeline. The course emphasizes prominent data mining functions such as association rules mining, classification, and clustering, providing practical knowledge with popular algorithms. Evaluation methods for assessing performance of the models are also covered. The course includes a project on applying data mining functions to real-world datasets.",
      kind: "course",
      name: "Data Mining",
      objectives: [
        "Clean, transform, and prepare datasets for analysis using preprocessing techniques.",
        "Explain the stages of the data mining pipeline.",
        "Apply association rules mining, classification, and clustering algorithms.",
        "Evaluate model performance using standard evaluation methods.",
        "Complete an applied project on a real-world dataset.",
      ],
      prerequisites: ["CENG566"],
      requirementCategory: "major-elective",
      topics: [
        "Data preprocessing",
        "Data mining pipeline",
        "Association rules mining",
        "Classification",
        "Clustering",
        "Model evaluation",
      ],
    },
  ],
  id: "y2-fall",
  label: "Fall Semester",
  term: "fall",
};

const YEAR_2_SPRING: CurriculumYear["semesters"][number] = {
  courses: [
    {
      code: "CENG695B",
      corequisites: [],
      credits: 3,
      description:
        "Supervisor mentored engineering project, the second half of the master thesis. The same group continues the CENG695A project with the same supervisor and, usually, the same two committee members. The preliminary design becomes a detailed one, the system is implemented and evaluated, and the group completes the thesis report with its conclusion, abstract, and front matter, then presents the final work to the committee.",
      kind: "thesis",
      name: "Master Thesis Project (Part II)",
      objectives: [],
      prerequisites: ["CENG695A"],
      requirementCategory: "major-requirement",
      topics: [
        "Detailed system design",
        "Implementation",
        "Results and evaluation",
        "Conclusion and future work",
        "Final report and presentation",
      ],
    },
    {
      code: "CENG685",
      corequisites: [],
      credits: 3,
      description:
        "This course provides a thorough understanding of the modern advancements in information security, state-of-the-art techniques, standards and best practices for establishing trust in the digital space. Topics include: Identity and access management; Software development security; Security engineering; Security operations; Asset security; Risk management; Security assessment and testing; Trusted computing and multilevel security.",
      kind: "course",
      name: "Information Security",
      objectives: [],
      prerequisites: [],
      requirementCategory: "major-requirement",
      topics: [
        "Identity and access management",
        "Software development security",
        "Security operations",
        "Risk management",
        "Trusted computing",
      ],
    },
    {
      code: "CENG678",
      corequisites: [],
      credits: 3,
      description: null,
      kind: "course",
      name: "Image Processing and Computer Vision",
      objectives: [],
      prerequisites: ["CENG675", "CENG566", "EENG527", "ENGG515"],
      requirementCategory: "major-elective",
    },
    {
      code: "CENG679",
      corequisites: [],
      credits: 3,
      description: null,
      kind: "course",
      name: "Satellite and Space Communications",
      objectives: [],
      prerequisites: ["EENG587", "EENG537", "EENG527"],
      requirementCategory: "major-elective",
    },
  ],
  id: "y2-spring",
  label: "Spring Semester",
  term: "spring",
};

const CURRICULUM_YEAR_2: CurriculumYear = {
  id: "y2",
  label: "Second Year",
  semesters: [YEAR_2_FALL, YEAR_2_SPRING],
  year: 2,
};

export const CURRICULUM: CurriculumYear[] = [
  CURRICULUM_YEAR_1,
  CURRICULUM_YEAR_2,
];
