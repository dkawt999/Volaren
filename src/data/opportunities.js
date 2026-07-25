const opportunities = [
  {
    id: 'civil-air-patrol',
    name: 'Civil Air Patrol',
    fieldIds: ['aviation-aerospace', 'law-government-policy'],
    description:
      'The official civilian auxiliary of the U.S. Air Force, where cadets fly, train in search-and-rescue, and study aerospace and leadership.',
    whyItMatters:
      'It gives you real flight time, emergency services training, and a leadership structure that colleges and service academies actively look for in aviation and military-track applicants.',
    howToStart:
      'Find a local squadron through the Civil Air Patrol website, attend an orientation meeting, and join as a cadet (ages 12-18).',
    whereItLeads:
      'Pilot training, service academy and ROTC appointments, aerospace engineering programs, and careers in aviation, emergency management, or the military.',
    timeCommitment: 'Weekly meetings plus periodic weekend training exercises',
    link: 'https://www.gocivilairpatrol.com/',
  },
  {
    id: 'deca',
    name: 'DECA',
    fieldIds: ['business-finance', 'media-communication'],
    description:
      'A student organization that runs competitive events in marketing, finance, hospitality, and entrepreneurship for high schoolers and collegiates.',
    whyItMatters:
      'Competing in DECA builds pitch, case-study, and financial analysis skills that mirror real business coursework, and top finishes are strong signals on business school applications.',
    howToStart:
      'Ask if your school has a DECA chapter and join through your business or marketing teacher; if there isn\'t one, a faculty member can start a chapter through deca.org.',
    whereItLeads:
      'Business administration, marketing, finance, and entrepreneurship degrees, plus internships and networking through DECA\'s alumni and collegiate divisions.',
    timeCommitment: 'Weekly club meetings with competition prep intensifying before regional and state events',
    link: 'https://www.deca.org/',
  },
  {
    id: 'science-olympiad',
    name: 'Science Olympiad',
    fieldIds: ['sciences', 'engineering'],
    description:
      'A team-based STEM competition where students build devices, run experiments, and test knowledge across dozens of science and engineering events.',
    whyItMatters:
      'It rewards hands-on experimentation and engineering design under real constraints, giving you a portfolio of projects to point to in college applications and technical interviews.',
    howToStart:
      'Join your school\'s team through a science teacher, or start a new team by registering at soinc.org and recruiting a faculty sponsor.',
    whereItLeads:
      'Biology, chemistry, physics, and engineering degrees, along with undergraduate research opportunities that value early hands-on lab and design experience.',
    timeCommitment: 'Weekly practice with build time increasing ahead of invitational and state tournaments',
    link: 'https://www.soinc.org/',
  },

  // Business & Finance
  {
    id: 'fbla',
    name: 'Future Business Leaders of America (FBLA)',
    fieldIds: ['business-finance'],
    description:
      'A national student organization with chapters that compete in business, finance, and management events and run local business projects.',
    whyItMatters:
      'It builds public speaking, accounting, and management skills through structured competitive events judged by real business professionals.',
    howToStart:
      'Join your school\'s FBLA chapter through a business teacher, or ask a faculty member to charter a new one at fbla.org.',
    whereItLeads:
      'Business administration, finance, and marketing degrees, plus a network of FBLA alumni in corporate and entrepreneurial careers.',
    timeCommitment: 'Weekly chapter meetings with travel to regional and state conferences',
    link: 'https://www.fbla.org/',
  },
  {
    id: 'junior-achievement',
    name: 'Junior Achievement (JA)',
    fieldIds: ['business-finance', 'education-social-sciences'],
    description:
      'A volunteer-delivered program teaching financial literacy, entrepreneurship, and work readiness through in-class and after-school modules.',
    whyItMatters:
      'It translates abstract economics into hands-on budgeting, business-plan, and stock-market simulations before you ever take a college course in them.',
    howToStart:
      'Ask your school counselor if JA runs programs in your district, or find a local JA area chapter at ja.org.',
    whereItLeads:
      'Economics, finance, and entrepreneurship degrees, and early exposure to the volunteer business professionals who run local JA programs.',
    timeCommitment: 'A multi-week in-class or after-school program, several times a year',
    link: 'https://www.ja.org/',
  },
  {
    id: 'stock-market-game',
    name: 'The Stock Market Game',
    fieldIds: ['business-finance'],
    description:
      'A semester-long simulation where student teams invest a virtual $100,000 portfolio and compete on real market performance.',
    whyItMatters:
      'It teaches portfolio theory and market research by making you defend real buy/sell decisions instead of just reading about them.',
    howToStart:
      'Ask an economics or business teacher to register your class or club team at stockmarketgame.org.',
    whereItLeads:
      'Finance, economics, and business administration degrees, and a natural entry point into student investment clubs in college.',
    timeCommitment: 'One class period a week for a 10-14 week session',
    link: 'https://www.stockmarketgame.org/',
  },
  {
    id: 'national-economics-challenge',
    name: 'National Economics Challenge',
    fieldIds: ['business-finance'],
    description:
      'A team competition testing microeconomics, macroeconomics, and international economics through timed academic rounds.',
    whyItMatters:
      'It rewards rigorous economic reasoning under time pressure, which is exactly what upper-level econ coursework demands.',
    howToStart:
      'Ask your economics teacher to register a team through the Council for Economic Education at councilforeconed.org.',
    whereItLeads:
      'Economics and finance degrees, and a strong talking point for competitive business and policy school applications.',
    timeCommitment: 'Weekly study sessions with a district, state, and national competition track',
    link: 'https://www.councilforeconed.org/',
  },
  {
    id: 'wharton-investment-competition',
    name: 'Wharton Global High School Investment Competition',
    fieldIds: ['business-finance'],
    description:
      'An international team competition run by Wharton where students manage a simulated investment portfolio over several weeks.',
    whyItMatters:
      'It puts you in direct competition with thousands of teams worldwide and carries real name recognition from a top business school.',
    howToStart:
      'Form a team of 2-5 students and register directly at globalyouth.wharton.upenn.edu when registration opens.',
    whereItLeads:
      'Finance and business administration degrees, and a credential that stands out on applications to competitive business programs.',
    timeCommitment: 'A few hours a week over an 8-week competition window',
    link: 'https://globalyouth.wharton.upenn.edu/',
  },
  {
    id: 'diamond-challenge',
    name: 'Diamond Challenge',
    fieldIds: ['business-finance'],
    description:
      'An international entrepreneurship competition where teams pitch original business or social venture ideas to real investors and judges.',
    whyItMatters:
      'It forces you to validate a business idea end-to-end — problem, customer, model, pitch — the same process used in real startup accelerators.',
    howToStart:
      'Form a team and submit a venture idea through the competition portal at diamond-challenge.org before the annual deadline.',
    whereItLeads:
      'Entrepreneurship and business administration degrees, and direct connections to university accelerators and angel investors.',
    timeCommitment: 'Several weeks of team work leading up to a written and pitch submission',
    link: 'https://diamond-challenge.org/',
  },
  {
    id: 'business-professionals-of-america',
    name: 'Business Professionals of America (BPA)',
    fieldIds: ['business-finance'],
    description:
      'A career and technical student organization with competitive events in office administration, finance, IT, and management.',
    whyItMatters:
      'It rewards applied business and technology skills — spreadsheets, presentations, workplace scenarios — that translate directly into internships.',
    howToStart:
      'Join through your school\'s business or CTE department, or ask a teacher to start a chapter at bpa.org.',
    whereItLeads:
      'Business administration, finance, and information technology degrees, plus workplace-ready certifications recognized by employers.',
    timeCommitment: 'Weekly meetings with regional and national competition travel',
    link: 'https://www.bpa.org/',
  },
  {
    id: 'conrad-challenge',
    name: 'Conrad Challenge',
    fieldIds: ['business-finance', 'engineering'],
    description:
      'An innovation competition where student teams design solutions to real-world problems and pitch them as viable ventures.',
    whyItMatters:
      'It blends technical design with business strategy, so you practice both engineering a solution and building the case for funding it.',
    howToStart:
      'Form a team and register a challenge category (aerospace, cyber, energy, health, and more) at conradchallenge.org.',
    whereItLeads:
      'Entrepreneurship, engineering, and business degrees, plus a bootcamp finale that connects finalists to industry mentors.',
    timeCommitment: 'A multi-month season from team formation through the innovation summit',
    link: 'https://www.conradchallenge.org/',
  },
  {
    id: 'nfte',
    name: 'Network for Teaching Entrepreneurship (NFTE)',
    fieldIds: ['business-finance'],
    description:
      'A program and pitch competition that teaches students to build and launch a real small business from an original idea.',
    whyItMatters:
      'It\'s one of the few programs where you actually launch a product or service, not just simulate one, and pitch it for real prize funding.',
    howToStart:
      'Ask if your school offers the NFTE course, or find a regional program and youth business plan competition at nfte.com.',
    whereItLeads:
      'Entrepreneurship and business administration degrees, and a track record of a real launched venture for college applications.',
    timeCommitment: 'A semester-long course or after-school program culminating in a pitch competition',
    link: 'https://www.nfte.com/',
  },

  // Engineering
  {
    id: 'first-robotics-competition',
    name: 'FIRST Robotics Competition',
    fieldIds: ['engineering', 'computer-science-tech'],
    description:
      'A six-week build season where teams design, machine, wire, and program a full-size competitive robot from a fresh challenge each year.',
    whyItMatters:
      'It compresses a real engineering project — CAD, fabrication, electrical, code, and teamwork under deadline — into one intense season.',
    howToStart:
      'Join your school\'s FRC team, or find a community team near you through the team locator at firstinspires.org.',
    whereItLeads:
      'Mechanical, electrical, and industrial engineering degrees, and direct pipelines into FIRST alumni scholarships and internships.',
    timeCommitment: 'Several afternoons a week, ramping to daily during the six-week build season',
    link: 'https://www.firstinspires.org/robotics/frc',
  },
  {
    id: 'first-tech-challenge',
    name: 'FIRST Tech Challenge',
    fieldIds: ['engineering', 'computer-science-tech'],
    description:
      'A smaller-scale robotics competition using a standardized kit, aimed at teams that want a full design-build-code cycle with a lighter budget.',
    whyItMatters:
      'It teaches the same engineering design and programming cycle as FRC on a more accessible scale for smaller teams and schools.',
    howToStart:
      'Join or start a team through your school and register at firstinspires.org.',
    whereItLeads:
      'Mechanical and electrical engineering and computer science degrees, plus a natural stepping stone into FRC.',
    timeCommitment: 'A few hours a week through the fall and winter competition season',
    link: 'https://www.firstinspires.org/robotics/ftc',
  },
  {
    id: 'first-lego-league',
    name: 'FIRST LEGO League',
    fieldIds: ['engineering', 'computer-science-tech'],
    description:
      'An entry-level robotics program for younger students combining a LEGO robot build with a real-world research project.',
    whyItMatters:
      'It\'s often the first hands-on exposure to engineering design and basic programming logic well before high school.',
    howToStart:
      'Join a local team through a school, library, or community group listed at firstinspires.org.',
    whereItLeads:
      'A natural on-ramp to FIRST Tech Challenge and FIRST Robotics Competition in later grades.',
    timeCommitment: 'Weekly after-school sessions for a fall or winter season',
    link: 'https://www.firstinspires.org/robotics/fll',
  },
  {
    id: 'vex-robotics-competition',
    name: 'VEX Robotics Competition',
    fieldIds: ['engineering', 'computer-science-tech'],
    description:
      'The world\'s largest robotics competition, where teams design and program a robot to complete a new game challenge each season.',
    whyItMatters:
      'Its huge scale means strong performance carries real weight, and the iterative build-test cycle mirrors professional engineering workflows.',
    howToStart:
      'Join your school\'s VEX team or start one with a teacher sponsor through roboticseducation.org.',
    whereItLeads:
      'Mechanical, electrical, and industrial engineering degrees, plus VEX-specific college scholarships.',
    timeCommitment: 'Several hours a week with intensifying practice before qualifiers and worlds',
    link: 'https://www.roboticseducation.org/',
  },
  {
    id: 'technology-student-association',
    name: 'Technology Student Association (TSA)',
    fieldIds: ['engineering', 'computer-science-tech'],
    description:
      'A CTE student organization with competitive events spanning engineering design, coding, robotics, and technology problem-solving.',
    whyItMatters:
      'Its broad event list lets you specialize — CAD, software, structural design — while still competing under one team umbrella.',
    howToStart:
      'Join your school\'s TSA chapter through a technology or STEM teacher, listed at tsaweb.org.',
    whereItLeads:
      'Mechanical, electrical, and computer engineering degrees, with strong crossover into CTE scholarship programs.',
    timeCommitment: 'Weekly meetings with project work before regional and state conferences',
    link: 'https://tsaweb.org/',
  },
  {
    id: 'jets-teams',
    name: 'JETS TEAMS',
    fieldIds: ['engineering'],
    description:
      'A one-day academic competition (Tests of Engineering Aptitude, Mathematics, and Science) where teams solve open-ended engineering problems.',
    whyItMatters:
      'It rewards applied problem-solving over memorization, closely mirroring first-year engineering coursework.',
    howToStart:
      'Register a team through a math, science, or engineering teacher at jets.org.',
    whereItLeads:
      'Any engineering discipline, and eligibility for JETS-affiliated scholarships.',
    timeCommitment: 'A single competition day with optional practice sessions beforehand',
    link: 'https://www.jets.org/',
  },
  {
    id: 'future-city-competition',
    name: 'Future City Competition',
    fieldIds: ['engineering'],
    description:
      'A project-based competition where student teams research, write, and build a physical model of a sustainable city of the future.',
    whyItMatters:
      'It combines civil and environmental engineering concepts with research and public presentation in one project.',
    howToStart:
      'Join or form a team with a teacher or engineer mentor and register at futurecity.org.',
    whereItLeads:
      'Civil, environmental, and industrial engineering degrees, and early exposure to urban planning.',
    timeCommitment: 'A multi-month fall project culminating in a regional showcase',
    link: 'https://www.futurecity.org/',
  },
  {
    id: 'seaperch',
    name: 'SeaPerch',
    fieldIds: ['engineering'],
    description:
      'A national underwater robotics program where students build and pilot a remotely operated vehicle (ROV) from a kit.',
    whyItMatters:
      'It\'s hands-on mechanical and electrical engineering — waterproofing, buoyancy, motor control — with an immediate pool test of your work.',
    howToStart:
      'Join a school or community team, or order a kit and register for regional challenges at seaperch.org.',
    whereItLeads:
      'Mechanical, electrical, and marine or ocean engineering degrees.',
    timeCommitment: 'Weekly build sessions over several months leading to a regional challenge',
    link: 'https://seaperch.org/',
  },
  {
    id: 'project-lead-the-way',
    name: 'Project Lead The Way (PLTW)',
    fieldIds: ['engineering', 'computer-science-tech'],
    description:
      'A structured in-school curriculum pathway in engineering, computer science, and biomedical science with hands-on design projects.',
    whyItMatters:
      'It gives you transcript-verified, project-based coursework that colleges recognize as genuine engineering preparation.',
    howToStart:
      'Ask your school counselor if PLTW pathway courses are offered, or find participating schools at pltw.org.',
    whereItLeads:
      'Mechanical, electrical, biomedical, and computer engineering degrees.',
    timeCommitment: 'A full semester or year-long course sequence, taken like a regular class',
    link: 'https://www.pltw.org/',
  },
  {
    id: 'best-robotics',
    name: 'BEST Robotics',
    fieldIds: ['engineering'],
    description:
      'A six-week robotics competition emphasizing low-cost design, teamwork, and a full engineering notebook alongside the robot build.',
    whyItMatters:
      'Its emphasis on documentation and cost-efficient design mirrors real engineering constraints more than build budget does.',
    howToStart:
      'Join a regional hub team or ask a teacher to start one through bestinc.org.',
    whereItLeads:
      'Mechanical and industrial engineering degrees, and BEST-affiliated scholarships.',
    timeCommitment: 'An intensive six-week fall build season',
    link: 'https://www.bestinc.org/',
  },
  {
    id: 'skillsusa',
    name: 'SkillsUSA',
    fieldIds: ['engineering', 'business-finance'],
    description:
      'A career and technical student organization with competitions in trade, technical, and applied engineering skills.',
    whyItMatters:
      'It validates hands-on technical skill against a national standard, which matters for both engineering programs and skilled trades.',
    howToStart:
      'Join through your school\'s CTE program, listed at skillsusa.org.',
    whereItLeads:
      'Mechanical and industrial engineering degrees, and direct pathways into skilled-trade apprenticeships.',
    timeCommitment: 'Weekly meetings with hands-on skill practice before competitions',
    link: 'https://www.skillsusa.org/',
  },

  // Computer Science & Tech
  {
    id: 'girls-who-code',
    name: 'Girls Who Code',
    fieldIds: ['computer-science-tech'],
    description:
      'Clubs and summer programs teaching programming fundamentals and project-building to girls and nonbinary students.',
    whyItMatters:
      'It builds a coding portfolio and a peer community early, closing a gap that otherwise widens by college.',
    howToStart:
      'Join a local club or apply to a summer program at girlswhocode.com.',
    whereItLeads:
      'Computer science, software engineering, and data science degrees.',
    timeCommitment: 'Weekly club sessions or an intensive summer program',
    link: 'https://www.girlswhocode.com/',
  },
  {
    id: 'congressional-app-challenge',
    name: 'Congressional App Challenge',
    fieldIds: ['computer-science-tech'],
    description:
      'A nationwide competition where students build an original app and submit it to represent their congressional district.',
    whyItMatters:
      'It requires shipping a complete, working app end-to-end — not just an idea — and winners are recognized in the U.S. Capitol.',
    howToStart:
      'Check if your congressional district is participating and register a project at congressionalappchallenge.us.',
    whereItLeads:
      'Computer science and software engineering degrees, with a shippable app for your portfolio.',
    timeCommitment: 'Several weeks of independent or team development before the fall deadline',
    link: 'https://www.congressionalappchallenge.us/',
  },
  {
    id: 'cyberpatriot',
    name: 'CyberPatriot',
    fieldIds: ['computer-science-tech'],
    description:
      'The national youth cyber defense competition, where teams find and fix vulnerabilities in simulated networks and operating systems.',
    whyItMatters:
      'It\'s hands-on defensive security work — hardening real systems under a clock — not just multiple-choice security theory.',
    howToStart:
      'Register a team with a teacher or mentor coach at uscyberpatriot.org.',
    whereItLeads:
      'Cybersecurity and computer science degrees, and eligibility for CyberPatriot scholarships.',
    timeCommitment: 'Weekly practice rounds through the fall and winter competition season',
    link: 'https://www.uscyberpatriot.org/',
  },
  {
    id: 'usaco',
    name: 'USA Computing Olympiad (USACO)',
    fieldIds: ['computer-science-tech'],
    description:
      'A free online programming competition with monthly contests that progress from Bronze through Platinum division.',
    whyItMatters:
      'It builds algorithmic problem-solving depth that directly maps to technical interviews and competitive programming in college.',
    howToStart:
      'Register for free and take the self-paced division contests at usaco.org.',
    whereItLeads:
      'Computer science and software engineering degrees, and a path toward the International Olympiad in Informatics.',
    timeCommitment: 'Self-paced practice with monthly online contests',
    link: 'https://usaco.org/',
  },
  {
    id: 'technovation',
    name: 'Technovation Girls',
    fieldIds: ['computer-science-tech', 'business-finance'],
    description:
      'A global program where teams of girls build a mobile app to solve a community problem and pitch it as a business.',
    whyItMatters:
      'It pairs real app development with a startup pitch, so you leave with both a shipped product and a business case.',
    howToStart:
      'Form a team with a mentor and register a season at technovation.org.',
    whereItLeads:
      'Computer science, software engineering, and entrepreneurship degrees.',
    timeCommitment: 'A multi-month season from ideation through the pitch competition',
    link: 'https://www.technovation.org/',
  },
  {
    id: 'code-org-clubs',
    name: 'Code.org / Hour of Code Clubs',
    fieldIds: ['computer-science-tech'],
    description:
      'Free coding courses and after-school club curricula ranging from introductory blocks-based coding to full CS courses.',
    whyItMatters:
      'It\'s the lowest-friction way to find out if you like programming before committing to a full CS track.',
    howToStart:
      'Start or join a club using the free curriculum and club finder at code.org.',
    whereItLeads:
      'Computer science and information technology degrees.',
    timeCommitment: 'Self-paced, from a single Hour of Code session to a full semester club',
    link: 'https://code.org/',
  },
  {
    id: 'picoctf',
    name: 'picoCTF',
    fieldIds: ['computer-science-tech'],
    description:
      'A free, beginner-friendly capture-the-flag cybersecurity competition run by Carnegie Mellon University.',
    whyItMatters:
      'Its puzzle-based challenges teach real offensive security concepts (reverse engineering, web exploitation, cryptography) hands-on.',
    howToStart:
      'Create a free account and start solving practice challenges anytime at picoctf.org.',
    whereItLeads:
      'Cybersecurity and computer science degrees.',
    timeCommitment: 'Self-paced practice, plus an annual timed competition',
    link: 'https://picoctf.org/',
  },
  {
    id: 'major-league-hacking',
    name: 'Major League Hacking (MLH) Hackathons',
    fieldIds: ['computer-science-tech'],
    description:
      'A network of student hackathons where teams build a working project from scratch in 24-36 hours.',
    whyItMatters:
      'Shipping something functional under a hard deadline is one of the fastest ways to learn real-world software development.',
    howToStart:
      'Find a nearby or virtual hackathon and register at mlh.io.',
    whereItLeads:
      'Computer science and software engineering degrees, and a project-heavy portfolio for internship applications.',
    timeCommitment: 'A single 24-36 hour weekend event',
    link: 'https://mlh.io/',
  },
  {
    id: 'ai4all',
    name: 'AI4ALL',
    fieldIds: ['computer-science-tech'],
    description:
      'Programs introducing students from underrepresented groups to artificial intelligence through research-style projects.',
    whyItMatters:
      'It gives an early, mentored introduction to AI/ML research methods most students don\'t see until college.',
    howToStart:
      'Apply to a program cohort or find a participating university chapter at ai-4-all.org.',
    whereItLeads:
      'Computer science and data science degrees, especially machine learning tracks.',
    timeCommitment: 'An intensive summer program or an academic-year mentorship track',
    link: 'https://ai-4-all.org/',
  },
  {
    id: 'national-cyber-league',
    name: 'National Cyber League',
    fieldIds: ['computer-science-tech'],
    description:
      'A biannual cybersecurity competition with individual and team gameplay across realistic security scenarios.',
    whyItMatters:
      'Its scouting report format gives you a documented, shareable record of specific cybersecurity skills for applications.',
    howToStart:
      'Register individually or with a school team at nationalcyberleague.org.',
    whereItLeads:
      'Cybersecurity and computer science degrees.',
    timeCommitment: 'A few practice weeks plus two week-long competition seasons a year',
    link: 'https://nationalcyberleague.org/',
  },
  {
    id: 'american-computer-science-league',
    name: 'American Computer Science League (ACSL)',
    fieldIds: ['computer-science-tech'],
    description:
      'A long-running programming and computer science theory competition held in several timed contests through the school year.',
    whyItMatters:
      'It covers both programming problems and CS theory (data structures, digital logic), rounding out contest-only coders.',
    howToStart:
      'Register your school or as an independent competitor at acsl.org.',
    whereItLeads:
      'Computer science and software engineering degrees.',
    timeCommitment: 'Four timed contests spread across the school year',
    link: 'https://www.acsl.org/',
  },

  // Health & Medicine
  {
    id: 'hosa',
    name: 'HOSA – Future Health Professionals',
    fieldIds: ['health-medicine'],
    description:
      'A career and technical student organization with competitive events spanning nursing, emergency medicine, and health science.',
    whyItMatters:
      'Its events test real clinical scenarios and medical knowledge, giving pre-health students an early practical benchmark.',
    howToStart:
      'Join your school\'s HOSA chapter through a health science teacher, listed at hosa.org.',
    whereItLeads:
      'Nursing, pre-med, and public health degrees, plus HOSA-specific scholarships.',
    timeCommitment: 'Weekly meetings with competition prep before regional and state conferences',
    link: 'https://hosa.org/',
  },
  {
    id: 'global-medical-brigades',
    name: 'Global Medical Brigades',
    fieldIds: ['health-medicine'],
    description:
      'Student chapters that fundraise and travel on medical service trips, working alongside licensed doctors in under-resourced communities.',
    whyItMatters:
      'It\'s early direct exposure to clinical settings and global health disparities under real medical supervision.',
    howToStart:
      'Join or start a campus/high-school chapter through globalbrigades.org.',
    whereItLeads:
      'Pre-med, nursing, and public health degrees.',
    timeCommitment: 'Semester-long fundraising and prep culminating in a service trip',
    link: 'https://www.globalbrigades.org/',
  },
  {
    id: 'red-cross-volunteer-certification',
    name: 'American Red Cross Volunteer & Certification Programs',
    fieldIds: ['health-medicine'],
    description:
      'Volunteer opportunities and certification courses in CPR, first aid, and disaster response through local Red Cross chapters.',
    whyItMatters:
      'Certifications and real volunteer hours in emergency response are concrete, verifiable credentials for health-track applications.',
    howToStart:
      'Find your local chapter and available youth volunteer roles or courses at redcross.org.',
    whereItLeads:
      'Nursing, public health, and emergency medicine tracks.',
    timeCommitment: 'A certification course plus ongoing volunteer shifts',
    link: 'https://www.redcross.org/',
  },
  {
    id: 'best-buddies',
    name: 'Best Buddies',
    fieldIds: ['health-medicine', 'education-social-sciences'],
    description:
      'A student club that builds one-to-one friendships between students and peers with intellectual and developmental disabilities.',
    whyItMatters:
      'It builds direct, sustained experience with disability and inclusion, relevant to both health and social science coursework.',
    howToStart:
      'Join or start a chapter at your school through bestbuddies.org.',
    whereItLeads:
      'Public health, special education, social work, and kinesiology degrees.',
    timeCommitment: 'Weekly or biweekly meetups plus school-year events',
    link: 'https://www.bestbuddies.org/',
  },
  {
    id: 'relay-for-life',
    name: 'Relay For Life (American Cancer Society)',
    fieldIds: ['health-medicine'],
    description:
      'Community fundraising walk events organized by student teams to support cancer research and patient support programs.',
    whyItMatters:
      'It builds fundraising and public-health advocacy experience relevant to both medicine and health policy tracks.',
    howToStart:
      'Form or join a school team through relayforlife.org.',
    whereItLeads:
      'Public health, pre-med, and health policy degrees.',
    timeCommitment: 'Weeks of fundraising leading up to a single relay event',
    link: 'https://www.relayforlife.org/',
  },
  {
    id: 'nylf-medicine',
    name: 'NYLF Medicine',
    fieldIds: ['health-medicine'],
    description:
      'A National Youth Leadership Forum program giving students simulated clinical rounds, med school panels, and hospital visits.',
    whyItMatters:
      'It offers a realistic preview of medical training and clinical decision-making before you commit to a pre-med path.',
    howToStart:
      'Apply to a session near you at nylf.org.',
    whereItLeads:
      'Pre-med, nursing, and biomedical sciences degrees.',
    timeCommitment: 'A multi-day residential program, typically over a school break or summer',
    link: 'https://www.nylf.org/',
  },
  {
    id: 'envision-by-worldstrides',
    name: 'Envision by WorldStrides Career Programs',
    fieldIds: ['health-medicine', 'business-finance'],
    description:
      'Career-exploration summer programs that place students alongside professionals in medicine, law, business, and more.',
    whyItMatters:
      'It gives structured shadowing and workshop exposure to a career field before choosing a college major.',
    howToStart:
      'Apply to a program track at envisionexperience.com.',
    whereItLeads:
      'Pre-med, nursing, and public health degrees, depending on the track chosen.',
    timeCommitment: 'A one- to two-week residential summer program',
    link: 'https://www.envisionexperience.com/',
  },
  {
    id: 'aha-youth-programs',
    name: 'American Heart Association Youth Programs',
    fieldIds: ['health-medicine'],
    description:
      'CPR training and heart-health advocacy programs, including student-led Youth Heart Challenge fundraising campaigns.',
    whyItMatters:
      'It combines a real life-saving certification with public-health advocacy and fundraising experience.',
    howToStart:
      'Find a school program or certification course through heart.org.',
    whereItLeads:
      'Nursing, public health, and kinesiology degrees.',
    timeCommitment: 'A certification course plus an optional semester-long advocacy campaign',
    link: 'https://www.heart.org/',
  },
  {
    id: 'medical-explorer-post',
    name: 'Learning for Life Medical Explorer Post',
    fieldIds: ['health-medicine', 'law-government-policy'],
    description:
      'Career-based youth posts, often hosted by local hospitals, that give teens hands-on exposure to clinical and EMS careers.',
    whyItMatters:
      'It puts you inside a real hospital or EMS environment shadowing professionals, not just reading about the job.',
    howToStart:
      'Find a medical Explorer post near you through exploring.org.',
    whereItLeads:
      'Pre-med, nursing, and public health degrees, and EMT or paramedic certification pathways.',
    timeCommitment: 'Monthly meetings plus periodic ride-alongs or hospital shadowing',
    link: 'https://exploring.org/',
  },

  // Aviation & Aerospace
  {
    id: 'young-eagles',
    name: 'Young Eagles (EAA)',
    fieldIds: ['aviation-aerospace'],
    description:
      'A program run by the Experimental Aircraft Association that gives youth a free introductory flight with a volunteer pilot.',
    whyItMatters:
      'For many students it\'s the first time in a small aircraft, and it\'s often the spark that turns interest in aviation into a real pursuit.',
    howToStart:
      'Find a local EAA chapter flight rally and register at eaa.org/youngeagles.',
    whereItLeads:
      'Aviation and aerospace engineering degrees, and a first step toward a private pilot certificate.',
    timeCommitment: 'A single flight event, often followed by ongoing EAA chapter involvement',
    link: 'https://www.eaa.org/youngeagles',
  },
  {
    id: 'team-america-rocketry-challenge',
    name: 'Team America Rocketry Challenge (TARC)',
    fieldIds: ['aviation-aerospace', 'engineering'],
    description:
      'The world\'s largest student rocketry competition, where teams design, build, and fly a rocket to hit precise altitude and duration targets.',
    whyItMatters:
      'It requires real aerospace design tradeoffs — mass, drag, recovery systems — validated by an actual launch, not just a simulation.',
    howToStart:
      'Form a team with a teacher sponsor and register at rocketcontest.org.',
    whereItLeads:
      'Aerospace and mechanical engineering degrees, and eligibility for industry-sponsored scholarships and fly-off trips.',
    timeCommitment: 'Several months of design and test launches leading to the national fly-off',
    link: 'https://www.rocketcontest.org/',
  },
  {
    id: 'nasa-hunch',
    name: 'NASA HUNCH',
    fieldIds: ['aviation-aerospace', 'engineering'],
    description:
      'A program where students design and manufacture real hardware and educational tools used by NASA and astronauts.',
    whyItMatters:
      'Your work can end up flying to the International Space Station — a rare chance to build something with genuine aerospace stakes.',
    howToStart:
      'Check if your school participates or find a partner school through nasahunch.com.',
    whereItLeads:
      'Aerospace and mechanical engineering degrees, with direct NASA program visibility.',
    timeCommitment: 'A year-long in-school course or club project',
    link: 'https://www.nasahunch.com/',
  },
  {
    id: 'aopa-high-school-aviation',
    name: 'AOPA High School Aviation STEM Initiative',
    fieldIds: ['aviation-aerospace'],
    description:
      'A free aviation STEM curriculum for high schools covering flight principles, drones, and career pathways into piloting.',
    whyItMatters:
      'It\'s a structured, standards-based way to get real ground-school content before ever setting foot in a cockpit.',
    howToStart:
      'Ask your school to adopt the curriculum, or find participating schools at aopa.org.',
    whereItLeads:
      'Aviation and aviation management degrees, and a head start on private pilot ground school.',
    timeCommitment: 'A semester or year-long in-school course',
    link: 'https://www.aopa.org/',
  },
  {
    id: 'national-flight-academy',
    name: 'National Flight Academy',
    fieldIds: ['aviation-aerospace'],
    description:
      'An immersive residential summer program set on a simulated aircraft carrier, teaching aviation and naval aviation concepts.',
    whyItMatters:
      'It simulates real mission planning and flight operations in a way few other youth programs can match.',
    howToStart:
      'Apply for a summer session at nationalflightacademy.com.',
    whereItLeads:
      'Aviation and aerospace engineering degrees, and exposure to naval aviation career paths.',
    timeCommitment: 'A one-week residential summer program',
    link: 'https://www.nationalflightacademy.com/',
  },
  {
    id: 'air-force-jrotc',
    name: 'Air Force Junior ROTC (AFJROTC)',
    fieldIds: ['aviation-aerospace', 'law-government-policy'],
    description:
      'An in-school leadership and aerospace science program taught by retired Air Force officers, including drill, orienteering, and flight sims.',
    whyItMatters:
      'It combines aerospace coursework with a real leadership rank structure that both aviation and military-track applications value.',
    howToStart:
      'Ask your school counselor if AFJROTC is offered, or find participating schools at afjrotc.com.',
    whereItLeads:
      'Aviation, aerospace engineering, and service academy or ROTC scholarship pathways.',
    timeCommitment: 'A daily or every-other-day class period plus periodic drill events',
    link: 'https://www.afjrotc.com/',
  },
  {
    id: 'faa-ace-academy',
    name: 'FAA Aviation Career Education (ACE) Academy',
    fieldIds: ['aviation-aerospace'],
    description:
      'FAA-hosted summer camps introducing students to aviation careers including piloting, air traffic control, and aerospace engineering.',
    whyItMatters:
      'It gives direct access to FAA facilities and professionals across every major aviation career track, not just piloting.',
    howToStart:
      'Find a regional ACE Academy session through faa.gov.',
    whereItLeads:
      'Aviation, air traffic control, and aerospace engineering degrees.',
    timeCommitment: 'A one-week summer camp',
    link: 'https://www.faa.gov/',
  },
  {
    id: 'women-in-aviation-girls-in-aviation-day',
    name: 'Women in Aviation International – Girls in Aviation Day',
    fieldIds: ['aviation-aerospace'],
    description:
      'A global annual event with hands-on aviation activities, flight simulators, and mentorship aimed at girls interested in aviation careers.',
    whyItMatters:
      'It connects you directly with women pilots, engineers, and controllers working in the field today.',
    howToStart:
      'Find a local chapter event at wai.org.',
    whereItLeads:
      'Aviation, aviation management, and aerospace engineering degrees.',
    timeCommitment: 'A single event day, with optional ongoing chapter mentorship',
    link: 'https://www.wai.org/',
  },

  // Law, Government & Policy
  {
    id: 'model-un',
    name: 'Model United Nations',
    fieldIds: ['law-government-policy'],
    description:
      'Students represent countries in simulated UN committees, researching policy positions and negotiating resolutions.',
    whyItMatters:
      'It builds real research, negotiation, and public-speaking skills that map directly onto political science and international relations coursework.',
    howToStart:
      'Join your school\'s Model UN club, or find an independent conference to attend through unausa.org.',
    whereItLeads:
      'Political science, international relations, and pre-law degrees.',
    timeCommitment: 'Weekly meetings with travel to conferences several times a year',
    link: 'https://www.unausa.org/',
  },
  {
    id: 'mock-trial',
    name: 'National High School Mock Trial Championship',
    fieldIds: ['law-government-policy'],
    description:
      'Teams argue both sides of a simulated legal case, playing attorneys and witnesses in front of real judges and lawyers.',
    whyItMatters:
      'It\'s the closest a high schooler gets to real courtroom argument, evidence rules, and cross-examination.',
    howToStart:
      'Join your school\'s mock trial team, listed through your state\'s bar association or at nationalmocktrial.org.',
    whereItLeads:
      'Pre-law, criminal justice, and political science degrees.',
    timeCommitment: 'Weekly practice with a competitive season leading to state and national rounds',
    link: 'https://www.nationalmocktrial.org/',
  },
  {
    id: 'we-the-people',
    name: 'We the People: The Citizen and the Constitution',
    fieldIds: ['law-government-policy'],
    description:
      'A constitutional law competition where student teams testify before simulated congressional panels on constitutional principles.',
    whyItMatters:
      'It builds a depth of constitutional and civic knowledge that few other high school programs match.',
    howToStart:
      'Ask a government or history teacher if your school participates, or find a program at civiced.org.',
    whereItLeads:
      'Political science, pre-law, and public policy degrees.',
    timeCommitment: 'A semester-long course or club leading to a district or state hearing',
    link: 'https://www.civiced.org/',
  },
  {
    id: 'national-history-day',
    name: 'National History Day',
    fieldIds: ['law-government-policy'],
    description:
      'A year-long research competition where students produce an original historical project — paper, exhibit, documentary, or performance.',
    whyItMatters:
      'It teaches primary-source research and argumentation at a level closer to undergraduate history work than typical class assignments.',
    howToStart:
      'Ask a history teacher if your school participates, or register independently through nhd.org.',
    whereItLeads:
      'History, political science, and public policy degrees.',
    timeCommitment: 'A school-year-long independent or team research project',
    link: 'https://www.nhd.org/',
  },
  {
    id: 'boys-girls-state',
    name: 'American Legion Boys State / Girls State',
    fieldIds: ['law-government-policy'],
    description:
      'A week-long simulated government program where students build and run a mock state government from the ground up.',
    whyItMatters:
      'You campaign, legislate, and govern in a hands-on simulation that\'s more realistic than any civics textbook.',
    howToStart:
      'Ask your school counselor about nomination, or find your state\'s program through legion.org.',
    whereItLeads:
      'Political science, public policy, and pre-law degrees.',
    timeCommitment: 'A one-week residential summer program',
    link: 'https://www.legion.org/',
  },
  {
    id: 'junior-state-of-america',
    name: 'Junior State of America (JSA)',
    fieldIds: ['law-government-policy'],
    description:
      'A student-run organization holding debates, conventions, and civic discussions on current political and policy issues.',
    whyItMatters:
      'Because students run the debates themselves, it builds real facilitation and argumentation skill beyond a typical debate club.',
    howToStart:
      'Join a local chapter or attend a summer program through jsa.org.',
    whereItLeads:
      'Political science, public policy, and pre-law degrees.',
    timeCommitment: 'Regular chapter meetings plus optional regional conventions',
    link: 'https://www.jsa.org/',
  },
  {
    id: 'law-enforcement-explorer-post',
    name: 'Learning for Life Law Enforcement Explorer Post',
    fieldIds: ['law-government-policy'],
    description:
      'Career-based youth posts, often hosted by local police departments, giving teens direct exposure to law enforcement work.',
    whyItMatters:
      'It gives realistic exposure to policing and criminal justice work through ride-alongs and training exercises, not just classroom theory.',
    howToStart:
      'Find a law enforcement Explorer post near you through exploring.org.',
    whereItLeads:
      'Criminal justice, pre-law, and public policy degrees.',
    timeCommitment: 'Monthly meetings plus periodic ride-alongs and training exercises',
    link: 'https://exploring.org/',
  },
  {
    id: 'ymca-youth-and-government',
    name: 'YMCA Youth and Government',
    fieldIds: ['law-government-policy'],
    description:
      'A statewide program where students draft bills and run a full mock legislative, judicial, and executive session at the state capitol.',
    whyItMatters:
      'Running a real bill through committee and floor debate at the actual capitol building is as close to real lawmaking as it gets.',
    howToStart:
      'Ask your local YMCA if a delegation exists near you, or find your state program at ymca.net.',
    whereItLeads:
      'Political science, public policy, and pre-law degrees.',
    timeCommitment: 'Weekly meetings through the year, capped by a multi-day capitol session',
    link: 'https://www.ymca.net/',
  },
  {
    id: 'speech-and-debate',
    name: 'National Speech & Debate Association',
    fieldIds: ['law-government-policy', 'media-communication'],
    description:
      'The largest speech and debate organization in the U.S., running competitive events in policy debate, extemporaneous speech, and more.',
    whyItMatters:
      'Competitive debate builds structured argumentation and rapid research skills directly relevant to law, policy, and journalism.',
    howToStart:
      'Join your school\'s speech and debate team, listed through speechanddebate.org.',
    whereItLeads:
      'Pre-law, political science, and communications degrees.',
    timeCommitment: 'Weekly practice with tournament travel most weekends during season',
    link: 'https://www.speechanddebate.org/',
  },
  {
    id: 'american-legion-oratorical-contest',
    name: 'American Legion Oratorical Contest',
    fieldIds: ['law-government-policy'],
    description:
      'A scholarship competition judging prepared and impromptu speeches on the U.S. Constitution.',
    whyItMatters:
      'It rewards deep, specific constitutional knowledge delivered under real public-speaking pressure.',
    howToStart:
      'Contact a local American Legion post or find contest details at legion.org.',
    whereItLeads:
      'Political science, pre-law, and public policy degrees.',
    timeCommitment: 'Preparation time plus local, state, and national contest rounds',
    link: 'https://www.legion.org/',
  },

  // Sciences
  {
    id: 'regeneron-sts',
    name: 'Regeneron Science Talent Search',
    fieldIds: ['sciences'],
    description:
      'The nation\'s oldest and most prestigious pre-college science research competition, judging original independent research projects.',
    whyItMatters:
      'It requires genuine, original research — often mentored at a university lab — at a level that stands out even in college admissions.',
    howToStart:
      'Complete an independent research project with a mentor and submit through societyforscience.org.',
    whereItLeads:
      'Biology, chemistry, physics, and neuroscience degrees, with some of the largest scholarships available to high schoolers.',
    timeCommitment: 'A year or more of original research culminating in a competition submission',
    link: 'https://www.societyforscience.org/sts/',
  },
  {
    id: 'regeneron-isef',
    name: 'Regeneron International Science and Engineering Fair (ISEF)',
    fieldIds: ['sciences', 'engineering'],
    description:
      'The world\'s largest international pre-college science fair, where students present original research to expert judges.',
    whyItMatters:
      'Competing against top student researchers globally is a strong signal of research capability for any science or engineering program.',
    howToStart:
      'Qualify through a local or regional science fair affiliated with societyforscience.org.',
    whereItLeads:
      'Any science or engineering degree, with direct scholarship and internship connections.',
    timeCommitment: 'A year of independent research, plus qualifying fairs leading to the international event',
    link: 'https://www.societyforscience.org/isef/',
  },
  {
    id: 'envirothon',
    name: 'Envirothon',
    fieldIds: ['sciences'],
    description:
      'A team competition testing environmental science knowledge across soil, water, forestry, and wildlife, with a current-issues presentation.',
    whyItMatters:
      'It requires applied environmental science reasoning in the field, not just lab or textbook knowledge.',
    howToStart:
      'Join or form a team with a science teacher and register at envirothon.org.',
    whereItLeads:
      'Environmental science and biology degrees.',
    timeCommitment: 'Regular study sessions with a spring competition season',
    link: 'https://envirothon.org/',
  },
  {
    id: 'usa-biology-olympiad',
    name: 'USA Biology Olympiad (USABO)',
    fieldIds: ['sciences'],
    description:
      'A rigorous individual biology competition that narrows a national field down to a team representing the U.S. internationally.',
    whyItMatters:
      'Its depth goes well beyond AP Biology, rewarding students who want to go deep into the subject early.',
    howToStart:
      'Register for the open exam through your school or independently at usabo-trc.org.',
    whereItLeads:
      'Biology and neuroscience degrees, with a path to the International Biology Olympiad.',
    timeCommitment: 'Self-paced study with a multi-round exam season',
    link: 'https://www.usabo-trc.org/',
  },
  {
    id: 'us-national-chemistry-olympiad',
    name: 'U.S. National Chemistry Olympiad',
    fieldIds: ['sciences'],
    description:
      'A multi-round chemistry competition run by the American Chemical Society, narrowing to a team for the International Chemistry Olympiad.',
    whyItMatters:
      'It rewards chemistry depth beyond the AP curriculum and is well recognized by chemistry departments.',
    howToStart:
      'Ask your chemistry teacher about local section registration through acs.org.',
    whereItLeads:
      'Chemistry and biochemistry degrees.',
    timeCommitment: 'Self-paced study with local, national, and study-camp rounds',
    link: 'https://www.acs.org/',
  },
  {
    id: 'us-physics-olympiad',
    name: 'U.S. Physics Olympiad (USAPhO)',
    fieldIds: ['sciences'],
    description:
      'A demanding multi-round physics competition run by the American Association of Physics Teachers, feeding the U.S. team abroad.',
    whyItMatters:
      'It\'s one of the clearest signals of advanced problem-solving ability for physics-heavy college programs.',
    howToStart:
      'Take the first-round exam through your physics teacher, coordinated via aapt.org.',
    whereItLeads:
      'Physics and engineering degrees.',
    timeCommitment: 'Self-paced study with a multi-round exam and training camp track',
    link: 'https://www.aapt.org/',
  },
  {
    id: 'national-ocean-sciences-bowl',
    name: 'National Ocean Sciences Bowl',
    fieldIds: ['sciences'],
    description:
      'A fast-paced buzzer competition testing knowledge of marine biology, oceanography, and ocean policy.',
    whyItMatters:
      'It combines hard science with the policy side of ocean and climate issues in one team format.',
    howToStart:
      'Join or form a team with a science teacher and register at nosb.org.',
    whereItLeads:
      'Environmental science and biology degrees, especially marine science tracks.',
    timeCommitment: 'Weekly practice through a regional competition season',
    link: 'https://www.nosb.org/',
  },
  {
    id: 'international-brain-bee',
    name: 'International Brain Bee',
    fieldIds: ['sciences', 'health-medicine'],
    description:
      'A neuroscience competition testing knowledge of brain anatomy, function, and disorders, judged in part by real neuroscientists.',
    whyItMatters:
      'It gives an early, rigorous introduction to neuroscience well beyond what\'s taught in a typical biology class.',
    howToStart:
      'Find a local or regional competition through brainbee.org.',
    whereItLeads:
      'Neuroscience and pre-med degrees.',
    timeCommitment: 'Self-paced study leading to a local competition day',
    link: 'https://www.thebrainbee.org/',
  },
  {
    id: 'jshs',
    name: 'Junior Science and Humanities Symposium (JSHS)',
    fieldIds: ['sciences'],
    description:
      'A Department of Defense-sponsored research symposium where students present original STEM research and compete for scholarships.',
    whyItMatters:
      'Presenting original research to a panel of judges mirrors the format of real academic and professional conferences.',
    howToStart:
      'Submit an original research paper to a regional symposium through jshs.org.',
    whereItLeads:
      'Any science or engineering degree, with substantial scholarship funding attached.',
    timeCommitment: 'A year of independent research culminating in a regional symposium',
    link: 'https://www.jshs.org/',
  },
  {
    id: 'genius-olympiad',
    name: 'Genius Olympiad',
    fieldIds: ['sciences'],
    description:
      'An international project-based competition focused on environmental and sustainability-themed STEM research.',
    whyItMatters:
      'It rewards original, sustainability-focused research with an international audience of judges and peers.',
    howToStart:
      'Submit a project abstract for review at geniusolympiad.org.',
    whereItLeads:
      'Environmental science and biology degrees.',
    timeCommitment: 'A months-long independent research project culminating in the annual event',
    link: 'https://geniusolympiad.org/',
  },
  {
    id: 'mathcounts',
    name: 'MATHCOUNTS',
    fieldIds: ['sciences'],
    description:
      'A national math competition series with team and individual rounds testing problem-solving speed and depth.',
    whyItMatters:
      'It builds the quantitative problem-solving speed that underlies every quantitative science and engineering field.',
    howToStart:
      'Join your school\'s MATHCOUNTS club and register through mathcounts.org.',
    whereItLeads:
      'Physics, engineering, and computer science degrees.',
    timeCommitment: 'Weekly practice with a competition season from chapter to national level',
    link: 'https://www.mathcounts.org/',
  },
  {
    id: 'amc',
    name: 'American Mathematics Competitions (AMC)',
    fieldIds: ['sciences'],
    description:
      'A series of timed math exams run by the Mathematical Association of America that feed into the USA Mathematical Olympiad.',
    whyItMatters:
      'Strong AMC scores are a widely recognized signal of quantitative reasoning ability for STEM programs.',
    howToStart:
      'Ask your math teacher to register your school as a testing site through maa.org.',
    whereItLeads:
      'Physics, engineering, and computer science degrees, with a path to the USA Mathematical Olympiad.',
    timeCommitment: 'A single timed exam, offered a couple of times a year',
    link: 'https://maa.org/',
  },
  {
    id: 'national-ffa-organization',
    name: 'National FFA Organization',
    fieldIds: ['sciences', 'business-finance'],
    description:
      'A career and technical student organization built around agricultural science, business, and leadership, with dozens of competitive events.',
    whyItMatters:
      'Its blend of applied biology and agribusiness gives a hands-on, real-world angle on both life sciences and entrepreneurship.',
    howToStart:
      'Join your school\'s FFA chapter through an agriculture teacher, listed at ffa.org.',
    whereItLeads:
      'Environmental science, biology, and agribusiness-focused business degrees.',
    timeCommitment: 'Weekly meetings with project and competition work through the year',
    link: 'https://www.ffa.org/',
  },
  {
    id: 'igem-hs',
    name: 'iGEM High School Division',
    fieldIds: ['sciences', 'engineering'],
    description:
      'A synthetic biology competition where teams design and engineer genetically modified organisms to solve real-world problems.',
    whyItMatters:
      'It gives rare early exposure to synthetic biology and genetic engineering methods usually reserved for university labs.',
    howToStart:
      'Form a team with a mentor and register at igem.org.',
    whereItLeads:
      'Biology, biomedical engineering, and neuroscience degrees.',
    timeCommitment: 'A multi-month lab-based project culminating in an annual showcase',
    link: 'https://igem.org/',
  },

  // Arts & Design
  {
    id: 'scholastic-art-writing-awards',
    name: 'Scholastic Art & Writing Awards',
    fieldIds: ['arts-design', 'media-communication'],
    description:
      'The longest-running recognition program for creative teens, judging original work across visual art and writing categories.',
    whyItMatters:
      'National medalists gain real visibility with art schools and publishers, and even regional recognition strengthens a portfolio.',
    howToStart:
      'Submit original work through your region\'s affiliate at artandwriting.org.',
    whereItLeads:
      'Studio art, graphic design, and writing degrees, plus direct scholarship opportunities.',
    timeCommitment: 'Ongoing creative work culminating in an annual submission deadline',
    link: 'https://www.artandwriting.org/',
  },
  {
    id: 'national-art-honor-society',
    name: 'National Art Honor Society (NAHS)',
    fieldIds: ['arts-design'],
    description:
      'An honor society recognizing artistic achievement and organizing community art projects and exhibitions.',
    whyItMatters:
      'It gives a structured way to build both a portfolio and real community-facing art leadership experience.',
    howToStart:
      'Ask your art teacher if your school has a chapter, or find one through arteducators.org.',
    whereItLeads:
      'Studio art, graphic design, and architecture degrees.',
    timeCommitment: 'Regular meetings plus ongoing project and exhibition work',
    link: 'https://www.arteducators.org/',
  },
  {
    id: 'youngarts',
    name: 'YoungArts',
    fieldIds: ['arts-design'],
    description:
      'A national arts competition and mentorship program spanning visual arts, writing, music, theater, and film.',
    whyItMatters:
      'Winners join a highly selective alumni network and gain access to master classes with working artists.',
    howToStart:
      'Submit a portfolio in your discipline at youngarts.org.',
    whereItLeads:
      'Studio art, film, and music degrees, with some of the strongest name recognition in youth arts.',
    timeCommitment: 'Portfolio preparation culminating in an annual submission window',
    link: 'https://www.youngarts.org/',
  },
  {
    id: 'poetry-out-loud',
    name: 'Poetry Out Loud',
    fieldIds: ['arts-design', 'media-communication'],
    description:
      'A national recitation competition where students memorize and perform published poems, judged on interpretation and delivery.',
    whyItMatters:
      'It builds performance and textual interpretation skills relevant to both literary study and public speaking.',
    howToStart:
      'Ask your English teacher if your school participates, or find contest details at poetryoutloud.org.',
    whereItLeads:
      'Writing, studio art, and communications degrees.',
    timeCommitment: 'In-class preparation leading to school, state, and national rounds',
    link: 'https://www.poetryoutloud.org/',
  },
  {
    id: 'international-thespian-society',
    name: 'International Thespian Society',
    fieldIds: ['arts-design'],
    description:
      'An honor society for student theater performers and technicians, recognizing hours logged in productions and tech work.',
    whyItMatters:
      'It formally documents real production experience — acting, lighting, stage management — that theater programs look for.',
    howToStart:
      'Ask your drama teacher if your school has a troupe, or find one through schooltheatre.org.',
    whereItLeads:
      'Studio art, film, and music degrees, particularly performance and design tracks.',
    timeCommitment: 'Rehearsal schedules tied to school productions throughout the year',
    link: 'https://www.schooltheatre.org/',
  },
  {
    id: 'nafme-honor-ensembles',
    name: 'NAfME All-National Honor Ensembles',
    fieldIds: ['arts-design'],
    description:
      'Auditioned honor bands, choirs, and orchestras bringing together top student musicians from across the country.',
    whyItMatters:
      'Making an all-national ensemble is a strong, standardized signal of musical ability for conservatory and music school auditions.',
    howToStart:
      'Ask your music director about audition recordings and deadlines through nafme.org.',
    whereItLeads:
      'Music degrees, including performance and music education tracks.',
    timeCommitment: 'Audition prep followed by a multi-day honor ensemble festival',
    link: 'https://nafme.org/',
  },
  {
    id: 'ace-mentor-program',
    name: 'ACE Mentor Program',
    fieldIds: ['arts-design', 'engineering'],
    description:
      'A mentorship program pairing students with architecture, construction, and engineering professionals on a real design project.',
    whyItMatters:
      'It puts you directly alongside working architects and engineers designing a real building project, not a hypothetical one.',
    howToStart:
      'Find a local affiliate and apply at acementor.org.',
    whereItLeads:
      'Architecture and civil engineering degrees.',
    timeCommitment: 'Weekly after-school sessions over a school-year season',
    link: 'https://acementor.org/',
  },
  {
    id: 'congressional-art-competition',
    name: 'Congressional Art Competition',
    fieldIds: ['arts-design'],
    description:
      'An annual nationwide competition where each congressional district selects one winning student artwork to display in the U.S. Capitol.',
    whyItMatters:
      'Winning artwork is displayed in the U.S. Capitol for a year — a rare, tangible form of national recognition.',
    howToStart:
      'Submit original artwork through your local congressional office; details are listed at house.gov.',
    whereItLeads:
      'Studio art and graphic design degrees.',
    timeCommitment: 'Ongoing studio work culminating in an annual submission deadline',
    link: 'https://www.house.gov/',
  },
  {
    id: 'all-american-high-school-film-festival',
    name: 'All American High School Film Festival',
    fieldIds: ['arts-design', 'media-communication'],
    description:
      'A juried film festival screening student-made short films in New York, with categories across genres and formats.',
    whyItMatters:
      'Having a film screened at a real festival is a concrete credential for film school and media applications.',
    howToStart:
      'Submit a completed short film through aahsfilmfestival.com.',
    whereItLeads:
      'Film, digital media, and communications degrees.',
    timeCommitment: 'A self-paced production timeline ending in a festival submission deadline',
    link: 'https://www.aahsfilmfestival.com/',
  },
  {
    id: 'adobe-creative-jam',
    name: 'Adobe Creative Jam for Students',
    fieldIds: ['arts-design', 'media-communication'],
    description:
      'A timed, prompt-based design challenge where students create original work using Adobe Creative Cloud tools.',
    whyItMatters:
      'Working under a real creative brief and deadline mirrors how design work actually happens in industry.',
    howToStart:
      'Register for an upcoming Jam session at adobe.com/education.',
    whereItLeads:
      'Graphic design and digital media degrees.',
    timeCommitment: 'A single timed challenge event, typically a few hours',
    link: 'https://www.adobe.com/education/creativity-jams.html',
  },

  // Media & Communication
  {
    id: 'quill-and-scroll',
    name: 'Quill and Scroll International Honor Society',
    fieldIds: ['media-communication'],
    description:
      'An international honor society and writing/photo contest recognizing outstanding scholastic journalism.',
    whyItMatters:
      'Induction and contest recognition are long-standing, widely respected credentials in scholastic journalism.',
    howToStart:
      'Ask your journalism adviser if your school participates, or find contest details at quillandscroll.org.',
    whereItLeads:
      'Journalism and communications degrees.',
    timeCommitment: 'Ongoing publication work with an annual contest submission',
    link: 'https://quillandscroll.org/',
  },
  {
    id: 'journalism-education-association',
    name: 'Journalism Education Association / Scholastic Journalism Programs',
    fieldIds: ['media-communication'],
    description:
      'Support and competitive write-off events for students working on school newspapers, yearbooks, and broadcast programs.',
    whyItMatters:
      'Working a real publication beat — deadlines, editing, sourcing — is the closest high school gets to a professional newsroom.',
    howToStart:
      'Join your school newspaper, yearbook, or broadcast program, or find resources at jea.org.',
    whereItLeads:
      'Journalism, communications, and digital media degrees.',
    timeCommitment: 'Regular production deadlines throughout the school year',
    link: 'https://jea.org/',
  },
  {
    id: 'cspan-studentcam',
    name: 'C-SPAN StudentCam',
    fieldIds: ['media-communication'],
    description:
      'A national documentary competition where students produce a short film on an issue affecting the country.',
    whyItMatters:
      'It requires reporting, scripting, and editing a real documentary on a genuine policy issue — full production experience, not just an assignment.',
    howToStart:
      'Produce and submit a documentary short through studentcam.org.',
    whereItLeads:
      'Journalism, digital media, and film degrees.',
    timeCommitment: 'A self-paced production timeline ending in an annual submission deadline',
    link: 'https://www.studentcam.org/',
  },
  {
    id: 'national-scholastic-press-association',
    name: 'National Scholastic Press Association (NSPA)',
    fieldIds: ['media-communication'],
    description:
      'A membership organization for student media programs offering critiques, contests, and national journalism conventions.',
    whyItMatters:
      'National critique and awards give real, external feedback on student publication work from working journalists.',
    howToStart:
      'Ask your journalism adviser to enroll your publication through studentpress.org.',
    whereItLeads:
      'Journalism and communications degrees.',
    timeCommitment: 'Ongoing publication work with optional national conventions and contests',
    link: 'https://studentpress.org/nspa/',
  },
  {
    id: 'npr-student-podcast-challenge',
    name: 'NPR Student Podcast Challenge',
    fieldIds: ['media-communication'],
    description:
      'A national competition where students produce an original podcast episode on a topic they care about.',
    whyItMatters:
      'It teaches audio storytelling and editing — a fast-growing media skill set — with a real national audience for winners.',
    howToStart:
      'Produce and submit a podcast episode through npr.org.',
    whereItLeads:
      'Journalism, digital media, and communications degrees.',
    timeCommitment: 'A self-paced production timeline ending in an annual submission deadline',
    link: 'https://www.npr.org/podcastchallenge',
  },

  // Education & Social Sciences
  {
    id: 'hoby',
    name: 'Hugh O\'Brian Youth Leadership (HOBY)',
    fieldIds: ['education-social-sciences'],
    description:
      'A leadership seminar program that brings together student delegates for workshops on civic engagement and community leadership.',
    whyItMatters:
      'It builds a structured leadership and civic-engagement foundation alongside a national peer network.',
    howToStart:
      'Ask your school to nominate a delegate, or find your state program at hoby.org.',
    whereItLeads:
      'Sociology, education, and social work degrees.',
    timeCommitment: 'A multi-day residential seminar, typically over a weekend',
    link: 'https://www.hoby.org/',
  },
  {
    id: 'national-honor-society',
    name: 'National Honor Society (NHS)',
    fieldIds: ['education-social-sciences'],
    description:
      'An honor society recognizing scholarship, leadership, service, and character, requiring ongoing community service hours.',
    whyItMatters:
      'Its four-pillar structure builds a documented, sustained record of service and leadership over multiple years.',
    howToStart:
      'Ask your school counselor about induction criteria, detailed at nhs.us.',
    whereItLeads:
      'Education, social work, and sociology degrees.',
    timeCommitment: 'Ongoing service hours and periodic chapter meetings',
    link: 'https://www.nhs.us/',
  },
  {
    id: 'national-junior-honor-society',
    name: 'National Junior Honor Society (NJHS)',
    fieldIds: ['education-social-sciences'],
    description:
      'The middle-school counterpart to NHS, recognizing early scholarship, leadership, and service.',
    whyItMatters:
      'It builds early habits of service and leadership documentation that carry into NHS in high school.',
    howToStart:
      'Ask your school counselor about induction criteria at njhs.us.',
    whereItLeads:
      'A direct on-ramp to National Honor Society and education or social work degrees.',
    timeCommitment: 'Ongoing service hours and periodic chapter meetings',
    link: 'https://www.njhs.us/',
  },
  {
    id: 'key-club',
    name: 'Key Club International',
    fieldIds: ['education-social-sciences'],
    description:
      'A student-led community service organization sponsored by Kiwanis International, organizing local service projects.',
    whyItMatters:
      'It builds real project-organizing and community-service leadership experience, not just volunteer hours.',
    howToStart:
      'Join your school\'s Key Club chapter, or start one through keyclub.org.',
    whereItLeads:
      'Social work, sociology, and education degrees.',
    timeCommitment: 'Regular meetings plus ongoing service projects throughout the year',
    link: 'https://www.keyclub.org/',
  },
  {
    id: 'interact-club',
    name: 'Interact Club (Rotary International)',
    fieldIds: ['education-social-sciences'],
    description:
      'A Rotary-sponsored student service club running local and international community service projects.',
    whyItMatters:
      'Its ties to a global service network expose students to community organizing at both local and international scale.',
    howToStart:
      'Join or start a club through a local Rotary sponsor, listed at interact.rotary.org.',
    whereItLeads:
      'Sociology, social work, and international-focused degrees.',
    timeCommitment: 'Regular meetings plus ongoing service projects throughout the year',
    link: 'https://interact.rotary.org/',
  },
  {
    id: 'special-olympics-unified-champion-schools',
    name: 'Special Olympics Unified Champion Schools',
    fieldIds: ['education-social-sciences', 'health-medicine'],
    description:
      'A program that pairs students with and without intellectual disabilities on unified sports teams and leadership councils.',
    whyItMatters:
      'It gives direct, sustained experience with inclusion and disability advocacy relevant to education, social work, and health fields.',
    howToStart:
      'Ask your school if it\'s a Unified Champion School, or find a program at specialolympics.org.',
    whereItLeads:
      'Special education, social work, and kinesiology degrees.',
    timeCommitment: 'Regular practices and events tied to a sports season',
    link: 'https://www.specialolympics.org/',
  },
  {
    id: 'big-brothers-big-sisters',
    name: 'Big Brothers Big Sisters Youth Mentoring',
    fieldIds: ['education-social-sciences'],
    description:
      'A structured one-to-one mentoring program pairing teen or young adult volunteers with younger children in the community.',
    whyItMatters:
      'It gives direct, ongoing experience mentoring a child, which is core to both education and social work training.',
    howToStart:
      'Apply as a volunteer mentor through a local chapter at bbbs.org.',
    whereItLeads:
      'Education, social work, and psychology degrees.',
    timeCommitment: 'A regular weekly or biweekly time commitment with your mentee',
    link: 'https://www.bbbs.org/',
  },
  {
    id: '4-h',
    name: '4-H',
    fieldIds: ['education-social-sciences', 'sciences'],
    description:
      'A national youth development network running clubs and projects spanning agriculture, science, healthy living, and civic engagement.',
    whyItMatters:
      'Its project-based, hands-on structure builds both technical skills and leadership experience across a wide range of interests.',
    howToStart:
      'Find a local club through your county extension office, listed at 4-h.org.',
    whereItLeads:
      'Education, sociology, and environmental science degrees.',
    timeCommitment: 'Regular club meetings plus project work throughout the year',
    link: 'https://4-h.org/',
  },
  {
    id: 'scouting-eagle-gold-award',
    name: 'Girl Scout Gold Award / Boy Scout Eagle Scout Project',
    fieldIds: ['education-social-sciences'],
    description:
      'The highest achievement awards in Girl Scouts and Scouting America, requiring a self-led, sustained community service project.',
    whyItMatters:
      'Planning and leading a real, lasting community project from scratch is one of the most concrete leadership credentials available to teens.',
    howToStart:
      'Work with your troop leader on project requirements through scouting.org or girlscouts.org.',
    whereItLeads:
      'Education, social work, and public policy degrees.',
    timeCommitment: 'A self-paced, months-long independent project',
    link: 'https://www.scouting.org/',
  },
  {
    id: 'unicef-usa-clubs',
    name: 'UNICEF USA Clubs',
    fieldIds: ['education-social-sciences'],
    description:
      'Student-run clubs that fundraise and advocate for children\'s rights and global health issues alongside UNICEF campaigns.',
    whyItMatters:
      'It builds advocacy and fundraising experience tied to real global policy issues affecting children.',
    howToStart:
      'Start or join a school club through unicefusa.org.',
    whereItLeads:
      'Sociology, public policy, and social work degrees.',
    timeCommitment: 'Regular meetings plus campaign-based fundraising drives',
    link: 'https://www.unicefusa.org/',
  },
  {
    id: 'habitat-for-humanity-campus-chapters',
    name: 'Habitat for Humanity Campus Chapters',
    fieldIds: ['education-social-sciences', 'engineering'],
    description:
      'Student chapters that fundraise for and volunteer on Habitat for Humanity home-building projects in their community.',
    whyItMatters:
      'It combines hands-on construction work with community-development experience relevant to both social work and engineering.',
    howToStart:
      'Start or join a chapter through habitat.org.',
    whereItLeads:
      'Social work, sociology, and civil engineering degrees.',
    timeCommitment: 'Periodic build days plus ongoing fundraising',
    link: 'https://www.habitat.org/',
  },
  {
    id: 'congressional-award-program',
    name: 'Congressional Award Program',
    fieldIds: ['education-social-sciences'],
    description:
      'A self-directed achievement program (run through Congress) recognizing sustained work in volunteer service, fitness, and personal development.',
    whyItMatters:
      'Because you set and track your own goals over months, it builds real self-directed planning and follow-through.',
    howToStart:
      'Register for a free account and set initial goals at congressionalaward.org.',
    whereItLeads:
      'Education, social work, and public policy degrees.',
    timeCommitment: 'Self-paced goal tracking over a minimum of several months',
    link: 'https://www.congressionalaward.org/',
  },
  {
    id: 'presidents-volunteer-service-award',
    name: 'President\'s Volunteer Service Award (PVSA)',
    fieldIds: ['education-social-sciences'],
    description:
      'A national award recognizing verified volunteer service hours logged over a 12-month period, with bronze through gold tiers.',
    whyItMatters:
      'It turns informal volunteering into a verified, nationally recognized credential.',
    howToStart:
      'Log volunteer hours and apply for certification at presidentialserviceawards.gov.',
    whereItLeads:
      'Social work, sociology, and education degrees.',
    timeCommitment: 'Ongoing volunteer hours tracked over a 12-month period',
    link: 'https://www.presidentialserviceawards.gov/',
  },
]

export default opportunities
