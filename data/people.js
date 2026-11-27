// People shown on the People page.
// photo: optional path, e.g. "images/people/palak.jpg" (square works best). Without one, initials are shown.
// links: optional { web, scholar, dblp, github, email }.
window.PEOPLE = {
  lead: [
    {
      name: "Thomas Haines",
      role: "Lab Lead · Senior Lecturer & former ARC DECRA Fellow",
      bio: "Thomas works on cryptography and e-voting, with a focus on verifiability and privacy in deployed systems and on machine-checked proofs. He has been a mandated expert for the Swiss Federal Chancellery's internet voting review since 2021 and served on the ACT Electoral Commission's Electoral Integrity Advisory Panel. Before ANU he was a postdoctoral fellow at NTNU and R&D manager at Polyas, and completed his PhD at QUT.",
      photo: "",
      links: { email: "thomas.haines@anu.edu.au" }
    }
  ],
  phd: [
    { name: "Tingfeng Yu", role: "PhD student", bio: "Security analysis of deployed systems, including secure messengers, blockchains and e-voting.", photo: "", links: {} },
    { name: "Palak", role: "PhD student", bio: "Machine-checked proofs of polynomial commitments and SNARKs in EasyCrypt.", photo: "", links: {} },
    { name: "Jarrod Rose", role: "PhD student", bio: "Security definitions for e-voting: relating security properties and testing whether known techniques hold up in more realistic models.", photo: "", links: {} },
    { name: "Matteo Steinbach", role: "PhD student", bio: "Formal verification of zero-knowledge proofs.", photo: "", links: {} }
  ],
  students: [
    // Current honours / summer / visiting students go here, same shape as above.
  ],
  alumni: [
    { name: "Reetika", was: "Future Research Talent scholar", now: "" },
    { name: "Anggrio Sutopo", was: "Student researcher", now: "" },
    { name: "Jack Stodart", was: "Summer scholar", now: "PhD student, ANU" },
    { name: "Bhavesh Sharma", was: "Summer scholar", now: "" }
  ],
  collaborators: [
    { name: "Johannes Müller", affiliation: "" },
    { name: "Rajeev Goré", affiliation: "ANU" },
    { name: "Olivier Pereira", affiliation: "UCLouvain" },
    { name: "Vanessa Teague", affiliation: "" },
    { name: "Kristian Gjøsteen", affiliation: "NTNU" },
    { name: "Peter B. Rønne", affiliation: "" },
    { name: "Alwen Tiu", affiliation: "ANU" }
  ]
};
