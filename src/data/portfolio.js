export const NAV_ITEMS = [
  { label: "About", target: "about", visibilityClass: "hidden sm:inline-block" },
  { label: "Work", target: "work", visibilityClass: "" },
  { label: "Skills", target: "skills", visibilityClass: "hidden md:inline-block" },
  { label: "Education", target: "education", visibilityClass: "hidden md:inline-block" },
  { label: "Contact", target: "contact", visibilityClass: "hidden sm:inline-block" },
];

export const RESUME = {
  href: "/resume.pdf",
  downloadName: "Jiyal_Patel_Resume.pdf",
  label: "Download CV",
};

export const HERO_DATA = {
  eyebrow: "AVAILABLE FOR OPPORTUNITIES",
  heading: "Building things for the web.",
  description:
    "I'm Jiyal — a developer who enjoys turning ideas into useful software, exploring systems and solving problems.",
  portraitLabel: "JP-01 · PORTRAIT",
};

export const ABOUT_DATA = {
  sectionLabel: "01 · ABOUT",
  heading: "Software Developer",
  lead: "Meet Jiyal Patel, a Computer Engineering undergrad pursuing his B.Tech at VGEC, with a Diploma in Computer Engineering.",
  paragraphs: [
    "He loves turning ideas into reality through code, crafting smooth React.js interfaces and building reliable backends with Node.js. Always experimenting, learning, and finding better ways to bring ideas to life.",
    "Beyond the code, he's exploring the world of cybersecurity, breaking things (ethically, of course), and figuring out how technology works under the hood.",
  ],
  quote: "Code. Break. Secure. Repeat.",
  quoteAttribution: "~ ChatGPT",
};

export const PROJECTS = [
  {
    number: "01",
    name: "VELOX",
    description: "URL shortener and customizable QR code generator.",
    tags: ["React.js", "Node.js", "MongoDB"],
    year: "2026",
    liveUrl: "https://velox-link.vercel.app/",
    sourceUrl: "https://github.com/JiyalPatel/VELOX",
    previewImage: "/Project/velox.webp",
    previewAlt: "VELOX URL shortener and QR code generator preview",
  },
];

export const EXPERIENCE = [
  {
    number: "01",
    title: "Internship Trainee",
    subtitle: "InfoLabz · Internship · Gujarat",
    description:
      "During my internship at InfoLabz, I worked as a Web Development Intern where I gained hands-on experience in backend and frontend technologies. I primarily focused on Python-based web frameworks, while also learning the basics of frontend development using HTML, CSS, and JavaScript. I also explored both Relational Databases (MySQL, PostgreSQL) and NoSQL Databases (MongoDB) to understand data modeling and integration within web applications.",
    year: "Jun 2024 – Aug 2024",
  },
  {
    number: "02",
    title: "Open to Internships & Roles",
    subtitle: null,
    description:
      "Building full-stack web applications and systems tools while seeking software engineering internships and entry-level opportunities.",
    year: "2026",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Programming & Stack",
    items: [
      { name: "JavaScript / TypeScript", level: "PRIMARY" },
      { name: "React.js", level: "FRONTEND" },
      { name: "Node.js", level: "BACKEND" },
      { name: "MongoDB / PostgreSQL", level: "DATABASE" },
      { name: "Python", level: "SCRIPTING" },
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      { name: "Git & GitHub", level: "VERSION CONTROL" },
      { name: "Linux", level: "OS" },
      { name: "Docker", level: "CONTAINERS" },
      { name: "VS Code", level: "EDITOR" },
      { name: "Vercel / Render", level: "DEPLOYMENT" },
    ],
  },
];

export const ALSO_FAMILIAR_WITH = "Also familiar with: Java, C, C++";

export const EDUCATION_ITEMS = [
  {
    degree: "BE in Computer Engineering",
    status: "PURSUING · 2025–2028",
    statusHighlight: true,
    institution: "Vishwakarma Government Engineering College (VGEC) · India",
    description:
      "Coursework in Data Structures, Operating Systems, Computer Networks, and Database Management Systems.",
  },
  {
    degree: "Diploma in Computer Engineering",
    status: "COMPLETED · 2022–2025",
    statusHighlight: false,
    institution: "Government Polytechnic, Himmatnagar · India",
    description:
      "Foundations in programming, web development, database systems, and computer architecture.",
  },
];

export const CONTACT_DATA = {
  sectionLabel: "05 · CONTACT",
  heading: "Let's build something thoughtful.",
  description:
    "Open to software engineering internships, full-time roles, and interesting technical collaborations.",
  email: "jiyalpatel.dev@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/JiyalPatel/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jiyalpatel/" },
  ],
};

export const FOOTER_DATA = {
  copyright: "© 2026 JIYAL PATEL",
};

export const ASCII_PORTRAIT_ART = [
  "                                                          :''---=-=---:",
  "                                                    ::-=--=-==-===+=-------''",
  "                                                ::+++++===-:::''''::::::::-----=+===+*+=",
  "                                             -+++++++-==-=--=-=---::::::--===-:::==---*ss",
  "                                        *=-+*=+=-=--:------:::--::-:-----::::-=+-==-:'::=c",
  "                                        *++*=---:::::::::::-:::---=+==-:-::---==+*+=+=--=*",
  "                                       =+==-:::'::''''''''''':-----:---------==+-=-=+=--:-=",
  "                                     -=-==:'''::':'''''''''''''':::::---===-------=--=+=--::-",
  "                                   --=--=:''':':-:'''''''''''''''''::::''''''::-==++=-===+==--",
  "                                 c=-+:--''''::::''''''''''''''''''''''''''''':::--=+====::=====",
  "                               -c=-=::-''''''''''':''''''''''''''''''''''''':::::::-=+=++=-==-=",
  "                              -+=:=:-::'''''':::::--=--::::::::::::::::::'::::::::--------+=-==-",
  "                             :==-=:=:-''':'':::-------==++++==----:-::::'::::::::--:-==--::--===",
  "                            =-----:::'''':::::'''::--====++**c****++=--:''''::::::::-:=+=--=:':=c",
  "                            =-=-:::::::::::::--=======+++===*cccccccccc*++=:''':::::::::===:==:-*",
  "                           ::-:':::::::----======++***cccss####ssssssssssssc*=:''':::::'':=-:-++=",
  "                           -::'::::'::-=++*******+ccssc####%#%%%#############sc*=:'':-:-:::-=--:-",
  "                          :--::'''':-=**+====-===--+*c*s#####%%######%%#######sssc+=--::'''''':-=",
  "                          =-:'''''-+*c+---:::::::::'==+*+#cs###%%#ss%%ss#ss#s#ssssssssc=''''''':-",
  "                           ::'''':cc=-++++*+++=::::::---+=*c##s##sscs*+*+==------+*c*c##*''':::==",
  "                           -''::'*#*+ccssss###ssc+--::::=-+*sscscsc*+=--::'':----::-=+*%%*:::-c*:",
  "                           -''-'-##ss###ssss#ssssc**+=====+**scccc+==--::::::--++++*+-=+#@c':=+:",
  "                             '-'*###s#sc*+**cc**+==++++===+**+sssc*+====++++ccs######s*==#%::+-",
  "                             .:'####s*=+cc*++++++=-::-====+cc#%%#sc*====+=++*csss#ss###scs@:'+'",
  "                             ''=%##c+---::=+'''''++:'''==++c%@@%%sc+==-:::-=++*cccc*s###s#@-'-",
  "                             ''c#ssc***+=--=-::::=--====*+cs%%@%@#c*=:''::=:':'':=+cc=c###@=::",
  "                             .'%#scsssscc******c***++**ccss#%%@%@%sc*=----+:''''+c+::--*#%@='",
  "                        :=*+-:=#sccscccccccc*c****csccccsss#%@@@%%%#scc*+++++++==+*cscc*c#@*",
  "                        --=*+:c#ssssssssssssccssssssc*cscc##%%@@%####cs##c*+**ccssss####ss%c",
  "                        -==c+'#sssssssssssss#ssssssc**c*c#%%%@@%@@%s#scs###sccccss######%###':",
  "                        -++c+=#s*cssssssss#ss###ssc*+++c%%%%%@@@@@@%ssss########s#######%%%@=c=",
  "                        -++c=*sccccsssss####ss#sc*+-c#s####%%%@@@@@@sccss###########%###%%%%s=:'",
  "                         =+*=ccc*ccccsss#ss#ssc*++++%%#ccccs#%%%%#%%@@s*css#####%#########%%#=-:",
  "                         :=***c*ccccccssssscc*++*c*+sc+=-=**cccs#ss#%@@cccc#####%%#########%#+=-",
  "                          :+s+c*ccccccccccc*+++*ccs*+-':--=+==**+:':+#%csc*css########s#####%=+",
  "                           -s=c*******cc**+=+**csccc*+-::-=-=-=+**=:-*s##sc*ccsss#####sss##%#+",
  "                            c's*+++++++++==++**c**=-:'::::--=----==+cs%####s***cccsssssss#s%*+",
  "                             :c*++++++=-==+++==-:---:----===+-::---:=**cs###s*+=+cccccsss##%=",
  "                             -+++++===-=+++-:'''=**ssccss##ssscc*+==+*==+++css*=-=+***csss#s=",
  "                               +++++==-+++=''':=++=------==++**++cs##s*=++=-++**+-=+++*ss%=+",
  "                               ++++=+==*+-:''':''::':::::::-':---=--=+*cc*-:-=++++==+*css%+",
  "                               =+++++++*+=:--==*+**csss#####cc*+=-::':':::'':--=**++*ccss+",
  "                                +++++++++=-===++csc*ccs##%%%%%@%%%@%#sc*++=-::-=sc+**ccs*",
  "                                 ++++++++===+=+++csccc**ccccccsssccssss##*+++-=*sc**ccsc",
  "                                  =++++++=+++++++***+++=+=====+**ss####sscc*+=+cscc*csc",
  "                                   +++++++**********+++=--:::---=++*cccccc*+==+*ccc*cc",
  "                                    ==+++++**ccccccccccss***+c**++*cccccccc*****ccccc",
  "                                     :=++++**cccccsss##ssss%##%#%###sssscc***ccccc*=",
  "                                  -+s-'-====+*ccccccssc*ssccs#s##%###sscccc***c**=",
  "                              =-::'=%c+:':-:-=+********cccsccc*s%sss#cc*c*****+*+",
  "                          '-=:':::'*#s*+-:'':::-++++=+++++**c+*+ssccc+++cc==++=++=:-",
  "                 ':   -+=::-::':::'scc**+=-:'''::-=---===--====+*++==---=-::+''-:=---",
  "            '::::':=+=-:::::'''::'-s****+===-:''''::::::::::::::-:::--'':-+#+'''':'-+':==",
  "         :'':---=-''::::''''''''''=c****+++===:::'''''''''''''''''''''':+c#%-'''''''=:'::-+=--++-:",
  " '':=  '-::::===:'''-::'''''''''''=***++++++=+=-:-::'''''''''''''''':-*cccs#+''''''':+:::-=+**+==-===:",
  "--:::'':---:''''''''-'''''''''''''-+****++++++===----::::''':::::--==*cccs#sc'''''''':='':::::-+=-----=+**=-",
  "--:::::':-''':::'':':''''''''''''''*+********+++=+===-=--------===++cccccssc#''''':'''::''::::--=======----=++-",
  ":''::'''::''''''''''::'''''''''''''-**+*+****++++++===========+=+++*ccsccccc#:''::'':''='':::::=-:'::---::''=+===++=---:",
  "::::''''':'''''''''':''''''''':'''''=*++++*****+++++++=========+***ccccccccc#''':''::''-:':::::--::::::::::''-*---==+++=",
  "::::''''''''''''''''::'''''''''''''''+++++***+*++++++++++++++*****cc*ccccccss'''''''''':-'':'::::::::::::::'''-*=-::-::-",
  ":::'''''''''''''''''::''''''''':''''''+*+++****+++++++++++++********ccc**ccs+'''''''''':=''''::::::::::::::''':=+=------",
  "::''''''''''''''''''::'''''''''''''''''+**++**++++++++++**+***+****c****ccss'':'''''''::-:''':::::::::::::::'':-==------",
  ":''''''''''''''''''':'''''''''''''''''''=**+******+++++++++*******cc****css='''''''''::::-''''::::::::::::::''':--------",
  "'''''''''''''''''''':''''''''''''''''''''-++++*++**++++++***********++*ccs*'':'''''''::::-:'''::::::::::'::::'':--------",
  "'''''''''''''''''''''''''''''''''''''''''':=*+++****++++***********++*cssc:'''''''''':::'::'''::::::::::::::'''':-::::::",
  "''''''''''''''''''''''''''''''''''''''''''''-+***+++********+*******csssc-'':'''''''::::':-'''''':::::::'::::''':-::::::",
  "''''''''''''''''''''''''''''''''''''''''''''':=+++++++++***+*******ccssc-'':''':'''':::'':-''''':'::::::''':''''':-:::::",
  "'''''''''''''''''''''''''''''''''''''''''''''''-+++++++++****ccccccsc=*-'':::':'''''::''''-'''''::::::::''':''''''::::::",
  "'''''''''''''''''''''''''''''''''''''''''''''''':=+*+******cccccccss*=''':::':''''':::''''-''''':'::::::''''''''''''::::",
  "'''''''''''''''''''''''''''''''''''''''''''''''''''=+******ccccccc*='''''''':'''''':::''''-'''''''::::::''''''''''''':::",
  "''''''''''''''''''''''''''''''''''''''''''''''''''''''-=+*cccc**=:''''''''''':'''''::'''''-'''''''::::::'''''''''''''::'",
  "'''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''''::'''''::''''''':::::'''''''''''''::'",
];

export const ASCII_LIME_HINTS = new Set([
  "24,62",
  "24,63",
  "28,60",
  "28,61",
  "14,56",
  "14,57",
  "44,45",
  "44,72",
]);
