// Research areas. Each gets its own page (the "page" file), a menu entry ("nav") and a card on the home page ("card").
// To add an area: add an entry here and copy one of the area .html files, changing data-area to the new id.
// highlights: { text, who } — "who" lists the lab members (current or former) involved; names matching the People page are linked.
// reports: optional technical reports { year, title, url }.
// papers: title fragments (case-insensitive) matched against data/publications.js; matches are listed under "Selected papers".
const THOMAS = "Thomas Haines";
const ARCHIVE = "https://gitlab.anu.edu.au/u1113289/thomas-public-paper";

window.RESEARCH = [
  {
    id: "e-voting",
    page: "e-voting.html",
    nav: "E-voting",
    card: "Audits of national internet voting systems, verified verifiers, and new protocols with everlasting privacy, coercion resistance and post-quantum security.",
    title: "Electronic voting",
    lede: "We research the security of electronic voting, with the aim of ensuring these systems deserve the trust placed in them.",
    body: [
      "Most electronic voting systems operate within a legislative framework which specifies security requirements. Our research aims to determine whether deployed systems actually meet these requirements, and to develop the tools and techniques needed to build systems which do.",
      "We have examined over a dozen deployed systems, either as part of a formal audit process or externally. The findings vary in severity, but in many cases they have resulted in changes to the systems, including those used to elect governments in Switzerland, Estonia, New South Wales and the Australian Capital Territory. The vendors involved also supply systems in other countries; since those systems are closed to scrutiny, it is unclear whether they were also updated.",
      "Systems of this complexity are notoriously difficult to assure, so to achieve high confidence we use formal methods, in particular machine-checked proofs in Coq and EasyCrypt of core components such as mix nets, shuffle arguments and verifiers. We also design new schemes, with a particular focus on everlasting privacy, coercion resistance and security against quantum computers.",
      "Throughout, we aim to give a clear description of what security a system offers, without telling the public what level of security they should demand. This matters in a space where vendors often promise the moon and deliver a barely functioning flashlight."
    ],
    highlights: [
      { text: "Thomas is a mandated expert for the Swiss Federal Chancellery's examination of the Swiss internet voting system (2021–2029). This work is independent of his ANU employment." },
      { text: "Played a part in the 2019 disclosure which led to the withdrawal of the Swiss Post e-voting system.", who: [THOMAS] },
      { text: "Reverse-engineered a specification of Estonia's IVXV system as implemented, with an executable TLA+ model, and found several previously unknown vulnerabilities (IACR ePrint 2026/2576).", who: ["Tingfeng Yu", THOMAS] },
      { text: "Found an attack on individual verifiability in Estonia's IVXV system (VOTING 2023).", who: ["Anggrio Sutopo", THOMAS] },
      { text: "Member of the ACT Electoral Commission's Electoral Integrity Advisory Panel; on the panel's advice the online voting system was withdrawn.", who: [THOMAS] },
      { text: "Machine-checked verifiers for real elections, including ElectionGuard (NordSec 2020).", who: ["Jack Stodart", THOMAS] },
      { text: "<em>Techniques for Verifiable Electronic Voting</em>, a book for the ACM Books series (forthcoming).", who: [THOMAS] }
    ],
    papers: [
      "How not to prove your election outcome",
      "Running the Race",
      "Reverse Engineering IVXV",
      "Auditability of the Estonian IVXV",
      "Vestigial Vulnerabilities",
      "Verified Verifiers for Verifying Elections",
      "Did you mix me",
      "Machine-checking Multi-Round Proofs of Shuffle",
      "Epoque",
      "SoK: Secure E-Voting with Everlasting Privacy",
      "Machine-Checked Proofs of Privacy Against Malicious Boards"
    ]
  },
  {
    id: "blockchain",
    page: "blockchain.html",
    nav: "Blockchain",
    card: "Attacks on deployed ledgers and privacy coins, and verified building blocks for the proof systems they rely on.",
    title: "Blockchain and decentralised systems",
    lede: "Analysing the cryptography behind decentralised ledgers and the proof systems they increasingly depend on.",
    body: [
      "Blockchains and privacy-focused cryptocurrencies combine many advanced primitives — ring signatures, zero-knowledge proofs, polynomial commitments — in systems that hold real value and are hard to patch once deployed.",
      "We study these systems from both sides: attacking deployed networks to show where their privacy and integrity claims fail, and formally verifying the building blocks, such as KZG polynomial commitments that underpin modern SNARKs. Earlier work proposed Graphchain, a blockchain-free decentralised ledger, and forward-secure linkable ring signatures."
    ],
    highlights: [
      { text: "Practical attacks on the Oxen blockchain (IEEE EuroS&P 2026).", who: ["Tingfeng Yu", THOMAS] },
      { text: "Machine-checked formalisation of KZG polynomial commitments in EasyCrypt (ESORICS 2025).", who: ["Palak", THOMAS] },
      { text: "Technical advisor to GraphChain, a spin-off from the NTNU Technology Transfer Office.", who: [THOMAS] }
    ],
    papers: [
      "Practical Attacks on Session Messenger and Oxen",
      "Formalisation of the KZG",
      "Applicability of STARKs",
      "Graphchain",
      "Forward-Secure Linkable Ring Signatures",
      "Bitcoin Unchained"
    ]
  },
  {
    id: "messengers",
    page: "messengers.html",
    nav: "Messengers",
    card: "Practical attacks on privacy-focused messengers and crowd-sourced tracking networks, with coordinated disclosure.",
    title: "Secure messengers",
    lede: "Testing whether privacy-focused messaging and tracking networks deliver the anonymity and confidentiality they promise.",
    body: [
      "Secure messengers increasingly advertise metadata privacy and anonymity on top of end-to-end encryption, often built on bespoke cryptography and decentralised infrastructure. These claims are rarely scrutinised independently.",
      "We analyse deployed messengers, the mixnets which provide their anonymity, and related crowd-sourced networks; we find practical attacks on their security and privacy, and work with vendors through coordinated disclosure."
    ],
    highlights: [
      { text: "Attacks on the cMix mixnet protocol and its deployed implementation cMixx, the anonymity layer of the xx network and xx messenger (PETS 2027).", who: ["Tingfeng Yu", THOMAS] },
      { text: "Practical attacks on Session messenger (IEEE EuroS&P 2026).", who: ["Tingfeng Yu", THOMAS] },
      { text: "Security and privacy analysis of Samsung's crowd-sourced Bluetooth location tracking system (USENIX Security 2024).", who: ["Tingfeng Yu", THOMAS] }
    ],
    papers: [
      "Bypassing cMix",
      "Practical Attacks on Session Messenger",
      "Samsung's Crowd-Sourced Bluetooth"
    ]
  },
  {
    id: "verification",
    page: "verification.html",
    nav: "Machine-checked",
    title: "Machine-checked cryptography",
    card: "Formal proofs in EasyCrypt and Coq of shuffles, commitments, zero-knowledge proofs and voting protocols — and verifiers extracted from those proofs.",
    lede: "Using proof assistants to establish, beyond reasonable doubt, that cryptographic primitives, protocols and their verifiers do what they claim.",
    body: [
      "Pen-and-paper security proofs for real cryptographic systems are long, intricate and frequently wrong; many of the flaws we find in deployed systems sit exactly where an informal argument skipped a step. Machine-checked proofs remove that doubt by having a computer check every step.",
      "We formalise primitives and protocols in EasyCrypt and Coq — shuffle arguments, polynomial commitments, zero-knowledge proofs, and the privacy and accountability of voting schemes such as Selene — and extract verified verifiers that can be run on real election data."
    ],
    highlights: [
      { text: "Verified verifiers, extracted from Coq proofs, for checking real elections (ACM CCS 2019).", who: [THOMAS] },
      { text: "Machine-checked universal verifiability of Microsoft's ElectionGuard (NordSec 2020).", who: ["Jack Stodart", THOMAS] },
      { text: "Formally verified verifiable mix nets (IEEE S&P 2021).", who: ["Bhavesh Sharma", THOMAS] },
      { text: "Machine-checked multi-round shuffle arguments: Terelius–Wikström and Bayer–Groth (USENIX Security 2023).", who: [THOMAS] },
      { text: "Machine-checked proofs of privacy and accountability for Selene in EasyCrypt (IEEE CSF 2022, ESORICS 2023).", who: [THOMAS] },
      { text: "Formalisation of KZG polynomial commitments in EasyCrypt (ESORICS 2025).", who: ["Palak", THOMAS] },
      { text: "Optimised and verified zero-knowledge proofs from Learning Parity with Noise (IEEE CSF 2025).", who: ["Reetika", THOMAS] }
    ],
    papers: [
      "Verified Verifiers for Verifying Elections",
      "Machine-Checking the Universal Verifiability of ElectionGuard",
      "Did you mix me",
      "Machine-checking Multi-Round Proofs of Shuffle",
      "Machine-Checked Proofs of Privacy Against Malicious Boards",
      "Machine-Checked Proofs of Accountability",
      "Formalisation of the KZG",
      "Zero-Knowledge Proofs from Learning Parity with Noise",
      "Verifiable Homomorphic Tallying for the Schulze"
    ]
  }
];

// Sub-pages of Electronic voting: one per jurisdiction. Same fields as a research area.
// Each needs an .html file with data-area="e-voting" data-sub="<id>".
const SWISS_REPORTS = "https://www.bk.admin.ch/bk/en/home/politische-rechte/e-voting/ueberpruefung_systeme.html";
window.RESEARCH.find((r) => r.id === "e-voting").subpages = [
  {
    id: "switzerland",
    page: "e-voting-switzerland.html",
    title: "Switzerland",
    card: "The Swiss Post internet voting system: the 2019 flaw which led to its withdrawal, and the Federal Chancellery's examinations since 2021.",
    lede: "The Swiss Post internet voting system, used for elections and referendums at federal, cantonal and communal level.",
    body: [
      "Internet voting in Switzerland is regulated by the Federal Chancellery, which specifies the security requirements a system must meet before cantons can offer it to voters, including that the system be verifiable.",
      "In 2019 the source code of the Swiss Post system was made available for public scrutiny. Examinations by Thomas and a small number of other academics found a critical flaw in its zero-knowledge proofs, which would have allowed votes to be altered without detection despite the system's claimed verifiability. The system was withdrawn.",
      "Development resumed in 2021 with a much expanded audit process. Since then Thomas has been one of the experts mandated by the Federal Chancellery to examine the cryptographic protocol and software; the mandate now runs until the end of 2029. This work is carried out independently and is not part of his employment at ANU. The examinations have found numerous issues which could have resulted in vote tampering or privacy breaches if exploited; thanks to the audit process they have now been fixed.",
      "Within the lab, our research asks why vulnerabilities persist in systems which have been carefully designed, implemented and audited. Our work on vestigial vulnerabilities discusses two categories of vulnerability which still seem prevalent in such systems, presents ten examples drawn from the Swiss Post and Belenios systems, and considers why these vulnerabilities may be escaping detection and what can be done about it."
    ],
    highlights: [
      { text: "Found a critical flaw in the zero-knowledge proofs of the Swiss Post system, leading to its withdrawal in 2019 (IEEE S&P 2020).", who: [THOMAS] },
      { text: "Thomas is a mandated expert for the Federal Chancellery's examination of the cryptographic protocol and software (2021–2029), with nine reports published so far. This work is independent of his ANU employment." },
      { text: "Analysed the process by which the system was designed, implemented and audited (E-VOTE-ID 2022).", who: [THOMAS] },
      { text: "Identified two categories of vulnerability which persist in otherwise carefully designed, implemented and audited systems, with ten examples drawn from the Swiss Post and Belenios systems (IACR ePrint 2025/2033).", who: ["Jarrod Rose", THOMAS] }
    ],
    papers: [
      "How not to prove your election outcome",
      "Running the Race",
      "Vestigial Vulnerabilities"
    ],
    reportsTitle: "Reports",
    reportsNote: "The Federal Chancellery examination reports were written by Thomas in his capacity as a mandated expert, independently of his employment at ANU; they are not outputs of the lab.",
    reports: [
      { year: "2026", title: "Examination of the Swiss internet voting system, Scopes 1 and 2: final report, 16.06.2026", url: SWISS_REPORTS },
      { year: "2026", title: "Examination of the Swiss internet voting system, Scopes 1 and 2: final report, 09.01.2026 (with Olivier Pereira)", url: SWISS_REPORTS },
      { year: "2025", title: "Examination of the Swiss internet voting system, Scopes 1 and 2: final report, 19.06.2025", url: SWISS_REPORTS },
      { year: "2024", title: "Examination of the Swiss internet voting system, Scopes 1 and 2: final report, 11.07.2024", url: SWISS_REPORTS },
      { year: "2023", title: "Examination of the Swiss internet voting system, Scopes 1 and 2: final report, 31.07.2023 (with Olivier Pereira and Vanessa Teague)", url: SWISS_REPORTS },
      { year: "2022–23", title: "Examination of the Swiss internet voting system, Scopes 1 and 2: final report, 20.09.2022, with two addenda (with Olivier Pereira and Vanessa Teague)", url: SWISS_REPORTS },
      { year: "2022", title: "Examination of the Swiss internet voting system, Scopes 1 and 2: final report, 24.03.2022 — the first independent examination commissioned by the Confederation (with Olivier Pereira and Vanessa Teague)", url: SWISS_REPORTS },
      { year: "2021", title: "Report on signing in the Swiss Post internet voting system", url: ARCHIVE }
    ]
  },
  {
    id: "estonia",
    page: "e-voting-estonia.html",
    title: "Estonia",
    card: "IVXV, the internet voting system used in Estonian national elections: a reverse-engineered specification of the system as implemented, several previously unknown vulnerabilities, and an earlier attack on individual verifiability.",
    lede: "IVXV, one of the world's longest-running and largest-scale deployments of internet voting, used in Estonian national elections.",
    body: [
      "Estonia has offered internet voting in national elections since 2005; IVXV is the current version of the system. Despite its scale, IVXV lacks a precise public specification of the protocol as implemented, or of its security claims, which has made it difficult to audit independently.",
      "Our first analysis, in 2022, examined the auditability of the system and found an attack on individual verifiability. Our more recent work addresses the missing specification directly: we reverse engineered a detailed specification of IVXV as implemented, from the public source code, documentation and configuration examples, covering the setup, voting, tallying and audit phases. We complement this with an executable TLA+ model of the setup, voting and tally phases.",
      "Using the specification, we analysed the system's verifiability, privacy, coercion resistance and eligibility verification, reassessed previously known attacks, and compared IVXV with Belenios and the Swiss Post system. We found several previously unknown vulnerabilities, validated them with proof-of-concept tests against the real implementation, and proposed mitigations. The findings were reported to the IVXV maintainers through coordinated disclosure."
    ],
    highlights: [
      { text: "Reverse-engineered specification and security analysis of IVXV as implemented, with an executable TLA+ model and several previously unknown vulnerabilities (IACR ePrint 2026/2576).", who: ["Tingfeng Yu", THOMAS] },
      { text: "Analysis of the auditability of IVXV and an attack on individual verifiability (VOTING 2023).", who: ["Anggrio Sutopo", THOMAS] },
      { text: "Our findings have led to changes in the system used for Estonian elections.", who: ["Anggrio Sutopo", "Tingfeng Yu", THOMAS] }
    ],
    papers: [
      "Reverse Engineering IVXV",
      "Auditability of the Estonian IVXV"
    ],
    reports: [
      { year: "2022", title: "Report on the Estonian IVXV internet voting system", url: ARCHIVE }
    ]
  },
  {
    id: "australia",
    page: "e-voting-australia.html",
    title: "Australian elections",
    card: "Internet voting in the ACT and New South Wales: the review which led to the ACT's online system being withdrawn, and the NSW iVote system.",
    lede: "Electronic and internet voting in the Australian Capital Territory and New South Wales.",
    body: [
      "The ACT is the most significant user of electronic voting in Australia. Many voters use the Electronic Voting and Counting System (eVACS) in polling places, and an online system was previously available to overseas voters.",
      "Thomas examined the ACT's Overseas Electronic Voting (OSEV) system following the 2020 election, and made submissions to the Standing Committee on Justice and Community Safety's inquiry into that election, which have been cited in support of the Committee's decisions. He was subsequently appointed to the ACT Electoral Commission's Electoral Integrity Advisory Panel. Based on the panel's advice, the Electoral Commissioner decided the risks of the online system could not be adequately mitigated and it was withdrawn.",
      "In New South Wales, Thomas examined the iVote internet voting system in 2020; our findings resulted in changes to the system."
    ],
    highlights: [
      { text: "Review of the ACT's Overseas Electronic Voting (OSEV) system (E-VOTE-ID 2022).", who: [THOMAS] },
      { text: "Member of the ACT Electoral Commission's Electoral Integrity Advisory Panel (2023–2024); on the panel's advice the online voting system was withdrawn.", who: [THOMAS] },
      { text: "Submission to the Standing Committee on Justice and Community Safety's inquiry into the 2020 ACT election (2021).", who: [THOMAS] },
      { text: "Involved in the disclosure of privacy vulnerabilities in the ACT e-voting system (2018).", who: [THOMAS] },
      { text: "Report on the NSW iVote system (2020).", who: [THOMAS] }
    ],
    papers: [
      "Review of the Overseas E-voting"
    ],
    reports: [
      { year: "2022", title: "Review of the Overseas Electronic Voting (OSEV) system used in the Australian Capital Territory", url: ARCHIVE },
      { year: "2020", title: "Report on the NSW iVote system", url: ARCHIVE }
    ]
  }
];
