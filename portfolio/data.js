/* ===== CONTENU DU SITE : modifiez ici ===== */
/* Texte bilingue = ["français","english"]. Un texte simple s'affiche tel quel. */
const DATA={
  hobbies:[["Basketball","Basketball"],"Gaming",["Photographie","Photography"],"Gym"] ,

  /* Groupes de compétences. Ajoutez un groupe ou une ligne dans items. */
  skills:[
    {cmd:"nmap -sn réseau/",t:["Réseaux","Networking"],items:[
      "TCP/IP · DHCP · FTP · DNS · SSH · HTTP",
      ["Administration de réseaux LAN, WAN et WLAN","LAN, WAN and WLAN administration"],
      ["Routage : OSPF, EIGRP, BGP","Routing: OSPF, EIGRP, BGP"],
      ["Transmission : Frame Relay, MPLS, ATM","Transmission: Frame Relay, MPLS, ATM"],
      ["Annuaire et authentification : RADIUS, LDAP","Directory & authentication: RADIUS, LDAP"]]},
    {cmd:"ssh admin@serveur",t:["Systèmes et voix","Systems & voice"],items:[
      "Linux (Ubuntu, Debian)","Windows Server",
      ["Téléphonie sur IP avec Asterisk","IP telephony with Asterisk"],
      ["Simulation de réseaux avec GNS3","Network simulation with GNS3"]]},
    {cmd:"cat /etc/securite",t:["Cybersécurité","Cybersecurity"],items:[
      ["Fondamentaux de la cybersécurité (Cisco)","Cybersecurity fundamentals (Cisco)"],
      ["Protection des infrastructures critiques (OPSWAT)","Critical infrastructure protection (OPSWAT)"],
      ["VPN sur réseau MPLS","VPN over MPLS"]]},
    {cmd:"npm init",t:["Développement","Development"],items:[
      "C","Java",["Bases de données","Databases"],
      ["Création de sites web sur mesure","Custom website development"]]}
  ],

  /* Langues : [nom, niveau de 0 à 100] */
  langs:[[["Français","French"],100],[["Anglais","English"],100],[["Turc","Turkish"],50],[["Espagnol","Spanish"],10]],

  /* Formation / expérience : [période, titre, lieu ou description] */
  edu:[
    [["2026 – 2027","2026 – 2027"],["1re année d’Ingénierie des Systèmes d’Information","1st year, Information Systems Engineering"],"Kocaeli Üniversitesi, Izmit"],
    [["2026","2026"],["Année de langue turque","Turkish language year"],"Kocaeli Üniversitesi, Izmit"],
    [["2023 – 2025","2023 – 2025"],["DUT Informatique, option Télécoms & Réseaux","DUT in Computer Science, Telecoms & Networks"],"École Supérieure Polytechnique (ESP), Dakar"],
    [["2022 – 2023","2022 – 2023"],["Baccalauréat série S2, mention Assez Bien","Baccalaureate, S2 track, “Assez Bien” honours"],"Lycée d’Excellence Privé Aimé Césaire, Saint-Louis"]
  ],
  exp:[
    [["2023 – aujourd’hui","2023 – present"],"COO · Dakraft Agency, Dakar",["Création de sites web sur mesure pour petites entreprises, startups et particuliers.","Custom websites for small businesses, startups and individuals."]],
    [["2024 – 2025","2024 – 2025"],["Stage · IT Support / Assistant infrastructure réseaux","Internship · IT Support / Network Infrastructure Assistant"],"Société Nationale d’Aménagement et d’Exploitation des Terres du Delta du Fleuve Sénégal"]
  ],
  acad:[
    ["Application de gestion des salaires en C","Payroll management application in C"],
    ["Base de données pour un service de télécommunications","Database for a telecommunications service"],
    ["Réseau MPLS avec VPN","MPLS network with VPN"],
    ["Conception et configuration d’un réseau multi-AS","Multi-AS network design and configuration"],
    ["Simulation d’un réseau VoIP sur GNS3","VoIP network simulation on GNS3"],
    ["Système de gestion de bibliothèque en Java","Library management system in Java"]
  ],

  /* Certifications : déposez le PDF et l'image dans le dossier certs/ puis adaptez les noms.
     imgFull (optionnel) = image haute résolution pour l'agrandissement. */
  certs:[
    {name:"Google AI Professional",by:"Google",year:"2026",pdf:"certs/google-ai-professional.pdf",img:"certs/google-ai-professional.jpg",
     d:["Certification sur l’usage professionnel de l’intelligence artificielle.","Certification on the professional use of artificial intelligence."]},
    {name:"Introduction to Critical Infrastructure Protection (ICP)",by:"OPSWAT",year:"2026",pdf:"certs/opswat-icp.pdf",img:"certs/opswat-icp.jpg",
     d:["Introduction à la protection des infrastructures critiques et à leurs enjeux de sécurité.","Introduction to protecting critical infrastructure and its security challenges."]},
    {name:"Introduction to Cybersecurity",by:"Cisco Networking Academy",year:"2026",pdf:"certs/cisco-cybersecurity.pdf",img:"certs/cisco-cybersecurity.jpg",
     d:["Bases de la cybersécurité : menaces, attaques courantes et bonnes pratiques de protection.","Cybersecurity basics: threats, common attacks and protection best practices."]},
    {name:"Data Communication and Network Technology",by:"Huawei Talent Online",year:"2024",pdf:"certs/huawei-datacom.pdf",img:"certs/huawei-datacom.jpg",
     d:["Fondamentaux des communications de données et des technologies réseau.","Fundamentals of data communication and network technologies."]},
    {name:"Networking Devices and Basic Configuration",by:"Cisco Networking Academy",year:"2023",pdf:"certs/cisco-networking-devices.pdf",img:"certs/cisco-networking-devices.jpg",
     d:["Configuration de base des équipements réseau et principes fondamentaux du réseau.","Basic configuration of network devices and networking fundamentals."]}
  ],

  /* Contact : [libellé, texte, lien]. Lien vide = simple texte. */
  contact:[
    ["mail","pyoussoupha.sarr@gmail.com","mailto:pyoussoupha.sarr@gmail.com"],
    ["linkedin","linkedin.com/in/papa-youssoupha-sarr-99802a28a","https://www.linkedin.com/in/papa-youssoupha-sarr-99802a28a"],
    ["tél. Sénégal","+221 769002735","tel:+221769002735"],
    ["tél. Turquie","+905079826191","tel:+905079826191"],
    ["lieu",["Dakar, Sénégal · Izmit, Turquie","Dakar, Senegal · Izmit, Turkey"],""]
  ]
};
