const express = require('express');
const path = require('path');
const app = express();
const PORT = 3002;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ============================================================
// MOCK DATA
// ============================================================

const programsDB = [
  { name: "MIT Introduction to Technology, Engineering, and Science (MITES)", organization: "MIT", location: "Cambridge, MA", url: "https://mites.mit.edu", cost: "Free", deadline: "February 1", duration: "6 weeks", hours_per_week: 40, category: "STEM", tags: ["engineering","science","research","competitive"], description: "Rigorous STEM program for rising seniors. Covers advanced math, science, and engineering with hands-on projects." },
  { name: "Stanford Institutes of Medicine Summer Research (SIMR)", organization: "Stanford University", location: "Stanford, CA", url: "https://simr.stanford.edu", cost: "Free", deadline: "February 15", duration: "8 weeks", hours_per_week: 35, category: "STEM", tags: ["medicine","research","biology","lab"], description: "Biomedical research internship for high schoolers working alongside Stanford faculty." },
  { name: "Harvard Pre-College Program", organization: "Harvard University", location: "Cambridge, MA", url: "https://summer.harvard.edu/high-school-programs", cost: "$4,500", deadline: "April 1", duration: "7 weeks", hours_per_week: 25, category: "Academic", tags: ["ivy","humanities","science","college-prep"], description: "Take real Harvard courses for college credit alongside students from around the world." },
  { name: "Yale Young Global Scholars", organization: "Yale University", location: "New Haven, CT", url: "https://globalscholars.yale.edu", cost: "$6,500 (aid available)", deadline: "March 1", duration: "2 weeks", hours_per_week: 40, category: "Leadership", tags: ["global","leadership","policy","diverse"], description: "Intensive academic enrichment program bringing together outstanding students from 150+ countries." },
  { name: "Science Olympiad", organization: "Science Olympiad Inc.", location: "Nationwide", url: "https://scioly.org", cost: "Free (school team)", deadline: "September (registration)", duration: "School year", hours_per_week: 5, category: "STEM", tags: ["science","competition","team","awards"], description: "National STEM competition covering 23 events from anatomy to engineering." },
  { name: "MATHCOUNTS", organization: "MATHCOUNTS Foundation", location: "Nationwide", url: "https://mathcounts.org", cost: "Free", deadline: "November (registration)", duration: "School year", hours_per_week: 3, category: "STEM", tags: ["math","competition","middle-school"], description: "National math competition and club program for middle school students." },
  { name: "FIRST Robotics Competition", organization: "FIRST", location: "Nationwide", url: "https://firstinspires.org", cost: "$6,000 (team, grants available)", deadline: "September", duration: "6 months", hours_per_week: 15, category: "STEM", tags: ["robotics","engineering","teamwork","competition"], description: "Build and program industrial-sized robots to compete in alliance-based challenges." },
  { name: "Habitat for Humanity Campus Chapter", organization: "Habitat for Humanity", location: "Local chapters nationwide", url: "https://habitat.org/volunteer/near-you", cost: "Free", deadline: "Rolling", duration: "Ongoing", hours_per_week: 4, category: "Community Service", tags: ["building","housing","service","leadership"], description: "Build homes and advocate for affordable housing in your community." },
  { name: "American Red Cross Youth Volunteer", organization: "American Red Cross", location: "Local chapters nationwide", url: "https://redcross.org/volunteer", cost: "Free", deadline: "Rolling", duration: "Ongoing", hours_per_week: 3, category: "Community Service", tags: ["health","disaster","service","first-aid"], description: "Volunteer with disaster relief, blood drives, and community health programs." },
  { name: "Local Food Bank Volunteer Coordinator", organization: "Feeding America Network", location: "Local", url: "https://feedingamerica.org/find-your-local-foodbank", cost: "Free", deadline: "Rolling", duration: "Ongoing", hours_per_week: 4, category: "Community Service", tags: ["food","hunger","logistics","leadership"], description: "Coordinate volunteer efforts and manage food distribution at local food banks." },
  { name: "Boys State / Girls State", organization: "American Legion / Auxiliary", location: "State capitals", url: "https://legion.org/boysnation", cost: "Free (sponsored)", deadline: "January 15", duration: "1 week", hours_per_week: 60, category: "Leadership", tags: ["government","politics","leadership","civic"], description: "Immersive government simulation where students create a 51st state, run for office, and pass legislation." },
  { name: "Hugh O'Brian Youth Leadership (HOBY)", organization: "HOBY", location: "Regional sites", url: "https://hoby.org", cost: "Free (sponsored)", deadline: "November", duration: "3-4 days", hours_per_week: 40, category: "Leadership", tags: ["leadership","service","community","networking"], description: "Leadership seminar connecting students with community leaders and inspiring social responsibility." },
  { name: "Kenyon Review Young Writers Workshop", organization: "Kenyon College", location: "Gambier, OH", url: "https://kenyonreview.org/workshops/young-writers", cost: "$2,750 (aid available)", deadline: "March 1", duration: "2 weeks", hours_per_week: 30, category: "Humanities", tags: ["writing","creative","literature","workshop"], description: "Intensive creative writing workshop taught by published authors in fiction, poetry, and creative nonfiction." },
  { name: "Iowa Young Writers' Studio", organization: "University of Iowa", location: "Iowa City, IA", url: "https://iyws.clas.uiowa.edu", cost: "$2,500 (aid available)", deadline: "February 15", duration: "2 weeks", hours_per_week: 30, category: "Humanities", tags: ["writing","creative","workshop","iowa"], description: "Prestigious creative writing program from the home of the Iowa Writers' Workshop." },
  { name: "National Speech & Debate Association Tournaments", organization: "NSDA", location: "Nationwide", url: "https://speechanddebate.org", cost: "Free (school team)", deadline: "October (season start)", duration: "School year", hours_per_week: 8, category: "Humanities", tags: ["debate","speech","public-speaking","competition"], description: "Competitive speech and debate fostering critical thinking and communication skills." },
  { name: "Model United Nations (MUN)", organization: "Various", location: "Conferences nationwide", url: "https://bestdelegate.com/getting-started", cost: "$50-300 per conference", deadline: "Rolling", duration: "School year", hours_per_week: 5, category: "Humanities", tags: ["diplomacy","global","policy","public-speaking"], description: "Simulate UN committees, debate international issues, and draft resolutions." },
  { name: "National History Day", organization: "National History Day", location: "Nationwide", url: "https://nhd.org", cost: "Free", deadline: "March (regional)", duration: "6 months", hours_per_week: 5, category: "Humanities", tags: ["history","research","competition","presentation"], description: "Year-long academic program where students research historical topics and present through exhibits, papers, or documentaries." },
  { name: "Google Computer Science Summer Institute (CSSI)", organization: "Google", location: "Remote / Mountain View, CA", url: "https://buildyourfuture.withgoogle.com/programs/computer-science-summer-institute", cost: "Free", deadline: "March 15", duration: "4 weeks", hours_per_week: 30, category: "STEM", tags: ["coding","google","CS","diversity"], description: "Intro to CS program for rising freshmen from historically underrepresented groups in tech." },
  { name: "NASA STEM Internships (OSSI)", organization: "NASA", location: "Various NASA centers", url: "https://intern.nasa.gov", cost: "Free (paid stipend)", deadline: "March 1", duration: "10 weeks", hours_per_week: 40, category: "STEM", tags: ["space","engineering","research","government"], description: "Work alongside NASA scientists and engineers on real missions and research." },
  { name: "National Youth Leadership Forum: Medicine", organization: "Envision", location: "Various cities", url: "https://envisionexperience.com/explore-our-programs/nylf-medicine", cost: "$3,500", deadline: "Rolling", duration: "10 days", hours_per_week: 40, category: "STEM", tags: ["medicine","health","career","exploration"], description: "Explore careers in medicine through hospital visits, simulations, and expert speakers." },
  { name: "Apprenticeship.gov Programs", organization: "U.S. Department of Labor", location: "Nationwide", url: "https://apprenticeship.gov", cost: "Free (paid)", deadline: "Rolling", duration: "1-4 years", hours_per_week: 20, category: "Trade/Vocational", tags: ["trade","apprenticeship","hands-on","career"], description: "Earn while you learn through registered apprenticeship programs in trades like electrical, plumbing, and HVAC." },
  { name: "SkillsUSA Championships", organization: "SkillsUSA", location: "State and national", url: "https://skillsusa.org", cost: "Free (school team)", deadline: "October", duration: "School year", hours_per_week: 5, category: "Trade/Vocational", tags: ["trade","competition","career","technical"], description: "National competition in 100+ trade, technical, and leadership categories." },
  { name: "CompTIA IT Fundamentals Certification", organization: "CompTIA", location: "Remote", url: "https://comptia.org/certifications/it-fundamentals", cost: "$130", deadline: "Anytime", duration: "Self-paced", hours_per_week: 10, category: "Trade/Vocational", tags: ["IT","certification","career","technology"], description: "Entry-level IT certification covering hardware, software, networking, and security fundamentals." },
  { name: "Junior Achievement (JA) Programs", organization: "Junior Achievement USA", location: "Local chapters", url: "https://jausa.ja.org", cost: "Free", deadline: "Rolling", duration: "Ongoing", hours_per_week: 3, category: "Career/Financial", tags: ["business","entrepreneurship","financial-literacy","career"], description: "Programs teaching financial literacy, work readiness, and entrepreneurship." },
  { name: "DECA Competition", organization: "DECA Inc.", location: "Nationwide", url: "https://deca.org", cost: "Free (school chapter)", deadline: "September", duration: "School year", hours_per_week: 5, category: "Career/Financial", tags: ["business","marketing","entrepreneurship","competition"], description: "Business and marketing competition developing entrepreneurship and leadership skills." },
  { name: "Sports Medicine Volunteer Program", organization: "Local hospitals/clinics", location: "Local", url: "https://example.com/sports-medicine-volunteer", cost: "Free", deadline: "Rolling", duration: "Ongoing", hours_per_week: 4, category: "Sports", tags: ["sports","medicine","health","volunteer"], description: "Shadow athletic trainers and learn about injury prevention, rehabilitation, and sports science." },
  { name: "Coaching Certification (NFHS)", organization: "National Federation of State High School Associations", location: "Remote", url: "https://nfhslearn.com", cost: "$75", deadline: "Anytime", duration: "Self-paced", hours_per_week: 5, category: "Sports", tags: ["coaching","certification","leadership","sports"], description: "Nationally recognized coaching certification covering fundamentals of coaching, first aid, and sport-specific training." },
  { name: "Princeton Summer Journalism Program", organization: "Princeton University", location: "Princeton, NJ", url: "https://sjp.princeton.edu", cost: "Free", deadline: "March 15", duration: "10 days", hours_per_week: 40, category: "Humanities", tags: ["journalism","writing","media","diversity"], description: "Intensive journalism workshop for low-income students interested in media and communications." },
  { name: "Bank of America Student Leaders Program", organization: "Bank of America", location: "Various cities", url: "https://about.bankofamerica.com/en/making-an-impact/student-leaders", cost: "Free (paid stipend)", deadline: "January 31", duration: "8 weeks", hours_per_week: 35, category: "Leadership", tags: ["leadership","community","paid","internship"], description: "Paid summer internship with local nonprofits plus leadership summit in Washington, D.C." },
  { name: "Research Science Institute (RSI)", organization: "Center for Excellence in Education / MIT", location: "Cambridge, MA", url: "https://cee.org/research-science-institute", cost: "Free", deadline: "January 15", duration: "6 weeks", hours_per_week: 40, category: "STEM", tags: ["research","science","competitive","elite"], description: "One of the most prestigious free summer STEM programs. Students conduct original research with MIT mentors." },
  { name: "Telluride Association Summer Seminars (TASS)", organization: "Telluride Association", location: "Various universities", url: "https://tellurideassociation.org/our-programs/high-school-students", cost: "Free", deadline: "January 15", duration: "6 weeks", hours_per_week: 30, category: "Humanities", tags: ["seminar","critical-thinking","social-justice","elite"], description: "Free college-level seminar-based program exploring race, gender, and social justice." },
  { name: "Local Hospital Volunteering", organization: "Local hospitals", location: "Local", url: "https://example.com/hospital-volunteer", cost: "Free", deadline: "Rolling", duration: "Ongoing", hours_per_week: 4, category: "Community Service", tags: ["health","hospital","volunteer","medicine"], description: "Volunteer at local hospitals assisting with patient services, events, and administrative tasks." },
  { name: "Entrepreneurship Boot Camp", organization: "Network for Teaching Entrepreneurship (NFTE)", location: "Various cities / Remote", url: "https://nfte.com", cost: "Free", deadline: "May 1", duration: "2 weeks", hours_per_week: 30, category: "Career/Financial", tags: ["business","startup","entrepreneurship","pitch"], description: "Learn to develop a business plan, pitch ideas, and build entrepreneurial mindset." }
];

const collegesDB = [
  { name: "Harvard University", acceptance_rate: 3.2, avg_gpa: 3.95, avg_sat: 1520, location: "Cambridge, MA", type: "Ivy League", strengths: ["Liberal Arts","Research","Pre-Med","Law","Business"] },
  { name: "Massachusetts Institute of Technology", acceptance_rate: 3.9, avg_gpa: 3.96, avg_sat: 1540, location: "Cambridge, MA", type: "Elite Research", strengths: ["Engineering","Computer Science","Physics","Mathematics","Research"] },
  { name: "Stanford University", acceptance_rate: 3.6, avg_gpa: 3.95, avg_sat: 1520, location: "Stanford, CA", type: "Elite Research", strengths: ["Computer Science","Engineering","Business","Humanities","Entrepreneurship"] },
  { name: "Yale University", acceptance_rate: 4.4, avg_gpa: 3.94, avg_sat: 1510, location: "New Haven, CT", type: "Ivy League", strengths: ["Liberal Arts","Drama","Political Science","Law","History"] },
  { name: "Princeton University", acceptance_rate: 3.7, avg_gpa: 3.94, avg_sat: 1510, location: "Princeton, NJ", type: "Ivy League", strengths: ["Mathematics","Public Policy","Engineering","Economics","Humanities"] },
  { name: "University of Florida", acceptance_rate: 23, avg_gpa: 3.8, avg_sat: 1380, location: "Gainesville, FL", type: "State Flagship", strengths: ["Business","Engineering","Biology","Journalism","Agriculture"] },
  { name: "University of Michigan", acceptance_rate: 17, avg_gpa: 3.85, avg_sat: 1430, location: "Ann Arbor, MI", type: "State Flagship", strengths: ["Engineering","Business","Medicine","Liberal Arts","Research"] },
  { name: "University of Miami", acceptance_rate: 19, avg_gpa: 3.7, avg_sat: 1370, location: "Coral Gables, FL", type: "Private", strengths: ["Marine Science","Business","Music","Pre-Med","Communications"] },
  { name: "Florida State University", acceptance_rate: 25, avg_gpa: 3.6, avg_sat: 1310, location: "Tallahassee, FL", type: "State Flagship", strengths: ["Film","Business","Criminology","Music","Science"] },
  { name: "UCLA", acceptance_rate: 8.5, avg_gpa: 3.9, avg_sat: 1460, location: "Los Angeles, CA", type: "State Flagship", strengths: ["Film","Engineering","Pre-Med","Psychology","Political Science"] },
  { name: "University of Central Florida", acceptance_rate: 43, avg_gpa: 3.5, avg_sat: 1280, location: "Orlando, FL", type: "State University", strengths: ["Engineering","Hospitality","Computer Science","Education","Optics"] },
  { name: "Florida International University", acceptance_rate: 58, avg_gpa: 3.4, avg_sat: 1200, location: "Miami, FL", type: "State University", strengths: ["International Business","Hospitality","Engineering","Health Sciences","Law"] },
  { name: "University of South Florida", acceptance_rate: 43, avg_gpa: 3.5, avg_sat: 1270, location: "Tampa, FL", type: "State University", strengths: ["Medicine","Engineering","Marine Science","Business","Public Health"] },
  { name: "Miami Dade College", acceptance_rate: 100, avg_gpa: 2.5, avg_sat: 0, location: "Miami, FL", type: "Community College", strengths: ["Transfer Programs","Vocational","Nursing","Business","Liberal Arts"] },
  { name: "Lincoln Tech", acceptance_rate: 95, avg_gpa: 2.0, avg_sat: 0, location: "Various locations", type: "Trade School", strengths: ["Automotive","HVAC","Electrical","Welding","Health Sciences"] }
];

// ============================================================
// CHAT ENGINE
// ============================================================

function generateSummerResponse(message, profile) {
  const msg = message.toLowerCase().trim();
  const p = profile || {};
  const gpa = p.gpa || 'your';
  const major = p.intendedMajor || 'your intended field';
  const dreamSchools = p.dreamSchools || 'your dream schools';
  const gradYear = p.graduationYear || '2028';
  const city = p.city || 'your area';
  const extracurriculars = p.extracurriculars || '';
  const sports = p.sports || '';
  const communityService = p.communityService || '';
  const awards = p.awards || '';
  const path = p.pathAfterHS || 'College';
  const courses = p.courses || '';

  // Greeting
  if (msg.match(/^(hi|hello|hey|sup|what'?s up|howdy|yo)\b/)) {
    return `Hey! Great to see you! I'm Summer, your college counselor. I've been looking over your profile and I have some great ideas for you. With your ${gpa} GPA and interest in ${major}, you're in a really strong position. What would you like to talk about today? I can help with your plan, college research, essay strategies, or anything else on your mind!`;
  }

  // Summer recommendations
  if (msg.match(/summer|break|june|july|august|vacation/)) {
    if (path === 'Trade School') {
      return `Great question about your summer! Since you're on the trade school path, here's what I'd recommend:\n\n1. **Apprenticeship.gov Programs** - Start looking into registered apprenticeships in your area (${city}). Many trades like electrical, plumbing, and HVAC accept students at 16+. These are PAID and give you hands-on experience.\n\n2. **SkillsUSA** - If your school has a chapter, join now and compete regionally. Wins here look amazing on trade school applications.\n\n3. **CompTIA IT Fundamentals** - If you're interested in tech trades, this $130 certification can set you apart.\n\n4. **Job Shadowing** - Reach out to 3-5 local trade professionals and ask for a day of shadowing. This shows initiative and helps you narrow your focus.\n\nWhich of these interests you most?`;
    }
    const isStem = major.match(/engineer|comput|science|math|physics|bio|chem|tech|med/i);
    const isHumanities = major.match(/english|history|write|journal|polit|law|art|music|philo/i);
    if (isStem) {
      return `Love that you're thinking ahead about summer! Based on your interest in ${major} and your ${gpa} GPA, here are my top summer picks:\n\n1. **Research Science Institute (RSI) at MIT** - This is THE most prestigious free STEM summer program. It's ultra-competitive, but with your profile, it's worth applying. Deadline: January 15. Cost: FREE.\n\n2. **Stanford SIMR** - If you're interested in biomedical research, this 8-week program at Stanford is incredible. You'd work alongside actual Stanford researchers. Deadline: February 15. Cost: FREE.\n\n3. **Google CSSI** - A 4-week computer science program run by Google. Amazing for your resume and you'll learn real-world coding skills. Deadline: March 15. Cost: FREE.\n\n4. **NASA OSSI Internship** - Work on real NASA projects! They accept high school students and it's a paid stipend. Deadline: March 1.\n\nI'd suggest applying to at least 3 of these. Want me to help you prioritize and create an application timeline?`;
    }
    if (isHumanities) {
      return `Great question! For someone interested in ${major} with your ${gpa} GPA, here are killer summer opportunities:\n\n1. **Kenyon Review Young Writers Workshop** - One of the most prestigious writing programs in the country. 2 weeks in Ohio with published authors. Cost: $2,750 (financial aid available). Deadline: March 1.\n\n2. **Iowa Young Writers' Studio** - From the home of the legendary Iowa Writers' Workshop. 2 weeks of intensive creative writing. Cost: $2,500 (aid available). Deadline: February 15.\n\n3. **Telluride Association Summer Seminars (TASS)** - A FREE 6-week college-level seminar. Incredibly prestigious and looks amazing on applications. Deadline: January 15.\n\n4. **Princeton Summer Journalism Program** - If you're interested in media at all, this 10-day FREE program at Princeton is phenomenal. Deadline: March 15.\n\nThese programs are exactly what admissions officers at ${dreamSchools} want to see. Shall I help you create an application plan?`;
    }
    return `Great timing! Here are my top summer recommendations for you:\n\n1. **Harvard Pre-College Program** - Take real Harvard courses for credit. 7 weeks in Cambridge. Cost: $4,500. It's a great way to explore your interests before committing to a major.\n\n2. **Yale Young Global Scholars** - A 2-week intensive program connecting you with students from 150+ countries. Cost: $6,500 (financial aid available). Deadline: March 1.\n\n3. **Bank of America Student Leaders** - A PAID 8-week internship with local nonprofits plus a leadership summit in DC. Deadline: January 31. Cost: FREE.\n\n4. **HOBY Leadership Seminar** - A 3-4 day leadership conference. FREE (sponsored by your school). Deadline: November.\n\nSince you're still exploring what you want to study, these programs give you broad exposure. Which ones catch your eye?`;
  }

  // School-specific questions
  if (msg.match(/tell me about|what about|info on|information about|how is/)) {
    const schoolMatch = collegesDB.find(s => msg.includes(s.name.toLowerCase()));
    if (schoolMatch) {
      return `Great choice to research ${schoolMatch.name}! Here's the breakdown:\n\n**${schoolMatch.name}**\n- Location: ${schoolMatch.location}\n- Type: ${schoolMatch.type}\n- Acceptance Rate: ${schoolMatch.acceptance_rate}%\n- Average GPA: ${schoolMatch.avg_gpa}\n${schoolMatch.avg_sat ? `- Average SAT: ${schoolMatch.avg_sat}` : ''}\n- Known For: ${schoolMatch.strengths.join(', ')}\n\nWith your ${gpa} GPA, ${parseFloat(gpa) >= schoolMatch.avg_gpa ? "you're right in their target range! Focus on making your extracurriculars and essays stand out." : "you'll want to strengthen other parts of your application like extracurriculars, leadership, and essays to compensate."}\n\n${major !== 'your intended field' ? `For ${major}, ${schoolMatch.name} ${schoolMatch.strengths.some(s => s.toLowerCase().includes(major.toLowerCase().split(' ')[0])) ? 'is actually one of the best programs in the country!' : 'has solid offerings, though you might also look at schools specifically known for that field.'}` : ''}\n\nWant me to help you build a strategy specifically for ${schoolMatch.name}?`;
    }
    // Generic school response
    return `I'd love to help you research that school! While I have detailed info on schools like Harvard, MIT, Stanford, Yale, Princeton, UF, UMich, UCLA, and several Florida schools, I can give you general advice on what to look for:\n\n1. **Acceptance rate and average stats** - Compare to your ${gpa} GPA\n2. **Strength in ${major}** - Look for faculty research, lab facilities, and alumni outcomes\n3. **Campus culture** - Visit if possible, or do virtual tours\n4. **Financial aid** - Check their net price calculator\n\nTell me a specific school name and I'll give you everything I know!`;
  }

  // Improve chances
  if (msg.match(/improve|chance|better|boost|strengthen|increase|raise|help me get in/)) {
    let gaps = [];
    if (!awards || awards.toLowerCase() === 'none' || awards.toLowerCase() === 'no') gaps.push('awards and recognitions');
    if (!communityService || communityService.toLowerCase() === 'none' || communityService.toLowerCase() === 'no') gaps.push('community service');
    if (parseFloat(gpa) < 3.5) gaps.push('GPA (consider tutoring or study groups)');
    if (!extracurriculars || extracurriculars.split(',').length < 3) gaps.push('extracurricular depth');

    return `I've analyzed your profile and here's my honest assessment with specific improvements:\n\n${gaps.length > 0 ? `**Areas to strengthen:**\n${gaps.map(g => `- ${g}`).join('\n')}\n\n` : '**Your profile is strong!** Here\'s how to take it to the next level:\n\n'}**Immediate actions (this month):**\n1. ${!communityService || communityService.toLowerCase() === 'no' ? 'Start volunteering at your local food bank or Habitat for Humanity - aim for 4 hours/week minimum' : 'Increase your community service hours and take on a leadership role'}\n2. ${!awards || awards.toLowerCase() === 'no' ? 'Sign up for at least one academic competition (Science Olympiad, DECA, debate, or Math League)' : 'Aim for state/national level in your competitions'}\n3. Start a passion project related to ${major} - this could be a blog, YouTube channel, research paper, or community initiative\n\n**This semester:**\n4. Talk to your counselor about adding AP/Honors courses next year\n5. Begin SAT/ACT prep (aim for 2 hours/week)\n6. Reach out to ${major}-related professionals for informational interviews\n\n**This summer:**\n7. Apply to at least 3 competitive summer programs (I can give you specific ones!)\n\nBased on your profile, completing these steps could realistically boost your admission chances by 12-18%. Want me to dive deeper into any of these?`;
  }

  // Extracurriculars
  if (msg.match(/extracurricular|activit|club|join|organization/)) {
    const isStem = major.match(/engineer|comput|science|math|physics|bio|chem|tech|med/i);
    const isHumanities = major.match(/english|history|write|journal|polit|law|art|music|philo/i);
    const isBusiness = major.match(/business|market|financ|econ|account/i);

    let recs = [];
    if (isStem) {
      recs = ['Science Olympiad (23 competitive events in STEM)', 'FIRST Robotics (build real robots, 15 hrs/week during season)', 'Math League/AMC competitions', 'Start a coding club or tech startup at school', 'Research internship with a local university professor'];
    } else if (isHumanities) {
      recs = ['Debate/Model UN (develops critical thinking admissions love)', 'School newspaper or literary magazine (aim for editor)', 'National History Day competition', 'Start a podcast or blog about topics you care about', 'Community theater or creative writing club'];
    } else if (isBusiness) {
      recs = ['DECA (business/marketing competition)', 'Junior Achievement programs', 'Start a small business or social enterprise', 'Investment club at school', 'FBLA (Future Business Leaders of America)'];
    } else {
      recs = ['Student Government (aim for leadership positions)', 'A competitive academic team (debate, Science Olympiad, or DECA)', 'Community service organization with leadership', 'A creative outlet (music, art, theater, or writing)', 'Start something new at school (club, initiative, or project)'];
    }

    return `Based on your interest in ${major}, here are my top extracurricular recommendations:\n\n${recs.map((r, i) => `${i + 1}. **${r}**`).join('\n')}\n\n**Pro tip:** Admissions officers want DEPTH over BREADTH. It's better to be deeply committed to 3-4 activities with leadership roles than to join 10 clubs superficially. With your current activities${extracurriculars ? ` (${extracurriculars.substring(0, 50)}...)` : ''}, I'd suggest picking 2-3 of these to add and going ALL IN.\n\nThe magic formula is: School Team/Club + Competition + Community Impact + Passion Project = Dream Application\n\nWant me to help you plan out your weekly schedule with these additions?`;
  }

  // Essay help
  if (msg.match(/essay|personal statement|common app|write|writing|supplement/)) {
    return `Let's talk essays! This is where you can really shine and set yourself apart. Here's my comprehensive essay guide:\n\n**The Common App Personal Statement (650 words):**\n\n1. **Choose a specific story** - Don't write about a broad topic. Write about ONE moment, ONE experience, ONE realization.\n\n2. **The "So What?" test** - Every paragraph should pass this test. WHY does this matter? What did you LEARN?\n\n3. **Show, don't tell** - Instead of "I'm passionate about ${major}," describe the moment you fell in love with it.\n\n4. **Structure that works:**\n   - Hook (vivid scene or surprising statement)\n   - Context (brief background)\n   - Challenge or turning point\n   - What you did and what happened\n   - Reflection and growth\n   - Connection to your future\n\n5. **Topics that work well:**\n   - A failure that taught you something\n   - A unique perspective only YOU have\n   - A passion project and why it matters\n   - A cultural/family tradition that shaped you\n   - An intellectual curiosity you pursued\n\n**What to AVOID:**\n   - Sports victory stories (overdone)\n   - Tragedy without growth\n   - Humble bragging\n   - Using a thesaurus to sound smart\n\nWant me to help you brainstorm specific essay topics based on your experiences${communityService ? ` like your community service (${communityService.substring(0, 40)})` : ''}?`;
  }

  // Plan / schedule / timeline
  if (msg.match(/plan|timeline|schedule|roadmap|next step|what now|what should i do/)) {
    const currentYear = new Date().getFullYear();
    const yearsUntilGrad = parseInt(gradYear) - currentYear;

    return `Let's map out your path! Based on your ${gradYear} graduation and interest in ${major}, here's your priority timeline:\n\n**Right Now (This Month):**\n- Review your My Plan tab - I've created specific recommendations for you\n- Identify 2-3 activities to start or deepen\n- ${parseFloat(gpa) < 3.7 ? 'Set up a study system to push that GPA up' : 'Keep that strong GPA going!'}\n\n**This Semester:**\n- Research and bookmark summer programs (apply by Feb-March)\n- Start or increase community service hours\n- Talk to your school counselor about course planning\n\n**This Summer:**\n- Attend at least one competitive program\n- Start SAT/ACT prep if you haven't\n- Begin your passion project in ${major}\n\n**Next School Year:**\n- Take the most rigorous courses available\n- Pursue leadership positions in your activities\n- Begin college research seriously\n\nCheck out your **My Plan** tab - I've filled it with specific programs, deadlines, and action items tailored to YOUR profile. Everything there includes what it is, who runs it, costs, deadlines, and why it matters for your applications.\n\nWhat area would you like to focus on first?`;
  }

  // GPA questions
  if (msg.match(/gpa|grade|academic|class rank/)) {
    const gpaNum = parseFloat(gpa);
    let advice = '';
    if (gpaNum >= 3.9) {
      advice = `Your ${gpa} GPA is excellent! You're competitive for even the most selective schools. Focus on maintaining this while loading up on AP/Honors courses.`;
    } else if (gpaNum >= 3.5) {
      advice = `Your ${gpa} GPA is solid and competitive for most schools. To push it higher, consider: study groups, office hours with teachers, and prioritizing your hardest subjects.`;
    } else if (gpaNum >= 3.0) {
      advice = `Your ${gpa} GPA has room for improvement, but don't stress - upward trends matter a LOT. Admissions officers love seeing a student who went from 3.2 freshman year to 3.8 junior year.`;
    } else {
      advice = `Let's work on bringing that GPA up - and here's the good news: an upward trend is one of the most impressive things admissions officers can see. It shows growth and resilience.`;
    }
    return `${advice}\n\n**Specific strategies:**\n1. **Prioritize hard classes** - It's better to get a B+ in AP than an A in regular\n2. **Use office hours** - Teachers notice and it builds relationships for recommendation letters\n3. **Study system** - Try the Pomodoro technique (25 min focused, 5 min break)\n4. **Form study groups** - Teaching others is the best way to learn\n5. **Don't neglect "easy" classes** - Every grade counts equally in your GPA\n\n${courses ? `Looking at your current courses (${courses.substring(0, 60)}...), make sure you're also planning to take AP/Honors versions next year if available.` : 'Make sure you\'re taking the most rigorous courses your school offers.'}\n\nWant me to help you plan your course load for next year?`;
  }

  // SAT/ACT
  if (msg.match(/sat|act|test|standardized|score/)) {
    return `Let's talk test strategy! Here's my comprehensive guide:\n\n**SAT vs ACT - Which one?**\nTake a practice test of each and see which you score higher on. The SAT favors careful reading; the ACT favors speed.\n\n**Target scores based on your dream schools (${dreamSchools}):**\n- Ivy League / Top 10: SAT 1500+ / ACT 34+\n- Top 25: SAT 1420+ / ACT 32+\n- Top 50: SAT 1350+ / ACT 30+\n- State flagships: SAT 1250+ / ACT 28+\n\n**Study plan:**\n- Start 3-6 months before your test date\n- Use Khan Academy (FREE, officially partnered with College Board)\n- Take a full practice test every 2 weeks\n- Focus on your weakest sections\n- Aim to take the test twice (once junior fall, once junior spring)\n\n**Timeline:**\n- Sophomore spring: Take PSAT for practice\n- Junior fall: Take SAT/ACT for the first time\n- Junior spring: Retake for improvement\n- Senior fall: Final attempt if needed\n\n**Budget-friendly prep:**\n- Khan Academy SAT Prep: FREE\n- Official practice tests: FREE on College Board website\n- Library prep books: FREE\n\nRemember: many schools are now test-optional, so a strong GPA + activities can compensate. Want more specific prep advice?`;
  }

  // Financial aid / cost
  if (msg.match(/money|cost|afford|financial|scholarship|aid|pay|expensive|tuition/)) {
    return `Let's talk money - this is SO important and I want you to know there are tons of options!\n\n**Types of Financial Aid:**\n1. **Grants** (free money based on need) - FAFSA opens October 1 of senior year\n2. **Scholarships** (free money based on merit/identity/interests)\n3. **Work-Study** (part-time campus jobs)\n4. **Loans** (last resort - but federal loans have low interest)\n\n**Scholarship Strategy:**\n- Start searching NOW on Fastweb.com, Scholarships.com, and Bold.org\n- Apply to 20+ scholarships (treat it like a part-time job senior year)\n- Write ONE great essay and adapt it for multiple scholarships\n- Look for local scholarships (Rotary Club, community foundations) - less competition!\n\n**Money-Saving Tips:**\n- Apply to schools where you'll be in the top 25% - they'll offer merit aid\n- Consider honors colleges at state schools (prestige + savings)\n- Take AP classes for college credit ($98/exam vs $2,000/college course)\n- Community college dual enrollment can also save thousands\n\n${p.collegeSavings === 'yes' ? "You mentioned your family has a savings plan - that's great! Make sure to also file FAFSA and CSS Profile to maximize additional aid." : "Filing FAFSA is essential even if you think you won't qualify - many schools use it for merit aid too."}\n\nWant me to help you estimate the real cost of attending your dream schools?`;
  }

  // Recommendation letters
  if (msg.match(/recommendation|rec letter|teacher|letter/)) {
    return `Recommendation letters can make or break an application. Here's how to get AMAZING ones:\n\n**Who to ask:**\n- A teacher from a CORE academic subject (not gym or art, usually)\n- Someone who taught you junior year (most recent academic impression)\n- A teacher who knows you well and has seen your growth\n- Ideally, one STEM + one Humanities teacher\n\n**When to ask:**\n- End of junior year or very beginning of senior year\n- Give AT LEAST 4 weeks notice before any deadline\n\n**How to ask:**\n- Ask in person: "Would you be willing to write me a STRONG letter of recommendation?"\n- If they hesitate, that's a sign to ask someone else\n- Give them a "brag sheet" with: your resume, your goals, specific memories from their class, and what you'd like them to highlight\n\n**The secret weapon:**\n- Write a genuine thank you note after they agree\n- Update them on where you get accepted\n- Teachers remember students who show gratitude\n\nWant me to help you draft a brag sheet for your recommenders?`;
  }

  // Feeling stressed / emotional
  if (msg.match(/stress|anxious|overwhelm|worried|scared|nervous|panic|pressure|too much|can't do/)) {
    return `Hey, I hear you. The college process can feel really overwhelming, and those feelings are completely valid. Here's what I want you to know:\n\n**First, take a breath.** Seriously. In for 4, hold for 4, out for 4.\n\n**Remember:**\n- You're already doing the right thing by planning ahead\n- There is no single "right" school - there are many great fits for you\n- Admissions officers are looking for REAL people, not perfect robots\n- Your worth is not defined by where you go to college\n\n**Practical stress management:**\n1. Break big tasks into tiny steps (I can help with this!)\n2. Set boundaries - you don't need to do EVERYTHING\n3. Keep 1-2 activities that are purely for joy, not resume building\n4. Talk to someone you trust - parent, counselor, friend\n5. Exercise, sleep, and eat well (seriously, these matter more than one more club)\n\n**The truth:** With your ${gpa} GPA and the plan we're building together, you're in a much better position than you think. We're going to tackle this step by step, not all at once.\n\nWhat specific part feels most overwhelming right now? Let's break it down together.`;
  }

  // Trade school
  if (msg.match(/trade|vocational|apprentice|technical|skilled|plumb|electric|weld|hvac|mechanic/)) {
    return `I love that you're considering the trades - honestly, this is one of the smartest career paths right now! Here's why:\n\n**The Reality:**\n- Average electrician salary: $60,000-$100,000+\n- Average plumber salary: $55,000-$90,000+\n- Many trades professionals earn MORE than college graduates\n- No student debt (you often get PAID to learn)\n- Growing demand - there's a massive shortage of skilled workers\n\n**How to Get Started:**\n1. **Explore trades** - Check out SkillsUSA at your school\n2. **Job shadow** - Spend a day with professionals in 2-3 trades that interest you\n3. **Apprenticeships** - Visit Apprenticeship.gov for registered programs near ${city}\n4. **Certifications** - OSHA 10, CPR/First Aid, and trade-specific certs show initiative\n5. **Part-time work** - Even being a helper on a construction site teaches you tons\n\n**Top Trade Schools:**\n- Lincoln Tech (various locations)\n- Universal Technical Institute\n- Your local community college trade programs\n\n**Timeline:**\n- Now: Join SkillsUSA, start job shadowing\n- Summer: Work with a trade professional\n- Senior year: Apply to apprenticeship programs\n- After graduation: Start earning immediately!\n\nWant me to help you find specific programs near ${city}?`;
  }

  // College list
  if (msg.match(/college list|which school|where should i apply|school list|how many school/)) {
    return `Building your college list is a critical step! Here's my framework:\n\n**The 8-12 School Strategy:**\n- 2-3 **Reach schools** (acceptance rate below your stats) - Dream big!\n- 3-4 **Target schools** (your stats match their averages) - Strong chances\n- 2-3 **Safety schools** (your stats exceed their averages) - You'll get in\n- 1-2 **Financial safeties** (guaranteed merit aid or affordable options)\n\n**Based on your ${gpa} GPA and interest in ${major}:**\n\n${dreamSchools ? `Your dream schools (${dreamSchools}) are a great starting point. ` : ''}Here's a sample balanced list:\n\n**Reach:** Schools with acceptance rates under 15% where your profile shines\n**Target:** Schools where your GPA is at or above their average\n**Safety:** Schools with 50%+ acceptance rate where you're above average\n\n**Key factors to consider:**\n1. Academic strength in ${major}\n2. Campus culture and size\n3. Location preferences\n4. Cost and financial aid\n5. Career outcomes for graduates\n\n**Pro tip:** Fall in love with your safety schools! Visit them, find what's special about each one. If you can be happy at your safety, the whole process becomes less stressful.\n\nWant me to research specific schools for your list?`;
  }

  // Thank you / positive
  if (msg.match(/thank|thanks|awesome|great|amazing|perfect|love it|helpful/)) {
    return `You're so welcome! That's literally what I'm here for. Seeing you take charge of your future is the best part of my job. Remember, every step you take now - no matter how small - is building toward something amazing.\n\nIs there anything else I can help with? Whether it's finding programs, planning your schedule, working on essays, or just figuring out next steps, I'm here for you! You've got this! `;
  }

  // Default / catch-all
  return `That's a great question! Based on your profile - ${gpa} GPA, interest in ${major}, and your activities - here's what I think:\n\n${path === 'College' ? `You're building a strong college application. The key areas to focus on right now are:\n\n1. **Academic rigor** - Make sure you're challenging yourself with the hardest courses available\n2. **Depth in extracurriculars** - Go deep in 2-3 activities rather than spreading thin\n3. **Summer programs** - Check your My Plan tab for specific recommendations\n4. **Start your narrative** - What story does your application tell? Every activity and essay should connect.\n\nI can go deeper on any of these topics - just ask! You can also check your **My Plan** for specific action items, or look at your **Application Profile** to see how your activities stack up.` : `Since you're interested in the ${path.toLowerCase()} path, let's make sure you're building the right experiences and skills. Check your My Plan tab for specific recommendations I've put together for you.\n\nI can also help with:\n- Finding specific programs near ${city}\n- Building your resume\n- Interview preparation\n- Financial planning`}\n\nWhat would you like to dig into?`;
}

// ============================================================
// PLAN GENERATOR
// ============================================================

function generatePlan(profile) {
  const p = profile || {};
  const major = (p.intendedMajor || '').toLowerCase();
  const path = p.pathAfterHS || 'College';
  const gpa = parseFloat(p.gpa) || 3.0;
  const gradYear = parseInt(p.graduationYear) || 2028;
  const age = parseInt(p.age) || 15;
  const hasSports = p.sports && p.sports.toLowerCase() !== 'no' && p.sports.toLowerCase() !== 'none' && p.sports.trim() !== '';
  const hasService = p.communityService && p.communityService.toLowerCase() !== 'no' && p.communityService.toLowerCase() !== 'none' && p.communityService.trim() !== '';
  const hasAwards = p.awards && p.awards.toLowerCase() !== 'no' && p.awards.toLowerCase() !== 'none' && p.awards.trim() !== '';

  const isStem = major.match(/engineer|comput|science|math|physics|bio|chem|tech|med|pre-med/);
  const isHumanities = major.match(/english|history|write|journal|polit|law|art|music|philo|psych/);
  const isBusiness = major.match(/business|market|financ|econ|account|entrepreneur/);
  const isTrade = path === 'Trade School';
  const isWorkforce = path === 'Workforce';

  const plan = {
    freshmanYear: [],
    summer1: [],
    sophomoreYear: [],
    summer2: [],
    juniorYear: [],
    summer3: [],
    seniorYear: []
  };

  if (isTrade || isWorkforce) {
    plan.freshmanYear = [
      { what: "Join SkillsUSA Chapter", who: "SkillsUSA", where: "Your high school", when: "September - ongoing", why: "Builds technical skills and provides competition credentials valued by trade programs", cost: "Free", url: "https://skillsusa.org", time: "3 hrs/week, school year" },
      { what: "CPR/First Aid Certification", who: "American Red Cross", where: "Local chapter or online", when: "Complete by December", why: "Universal certification that shows responsibility and is required in many trade fields", cost: "$35", url: "https://redcross.org/take-a-class", time: "8 hours total" },
      { what: "Job Shadowing Program", who: "Local trade professionals", where: p.city || "Your area", when: "January-March, schedule 3-5 visits", why: "Explore different trades firsthand to find your best fit before committing", cost: "Free", url: "https://example.com/job-shadow", time: "4-8 hours per visit" },
      { what: "Financial Literacy Course", who: "Junior Achievement / Khan Academy", where: "Online or local chapter", when: "Ongoing", why: "Understanding money management early is crucial whether you're starting a trade career or business", cost: "Free", url: "https://jausa.ja.org", time: "2 hrs/week" }
    ];
    plan.summer1 = [
      { what: "Part-Time Work in Trade of Interest", who: "Local businesses", where: p.city || "Your area", when: "June-August", why: "Real-world exposure and income. Even being a helper on a job site teaches you invaluable skills", cost: "Free (earning potential)", url: "https://indeed.com", time: "20 hrs/week, 10 weeks" },
      { what: "OSHA 10-Hour Safety Certification", who: "OSHA/CareerSafe", where: "Online", when: "Complete in June", why: "Industry-standard safety certification required on most job sites. Shows professionalism", cost: "$25", url: "https://careersafeonline.com", time: "10 hours total" },
      { what: "Community Service Project", who: "Habitat for Humanity", where: "Local chapter", when: "June-August, weekends", why: "Learn construction skills while giving back. Great for trade school applications and character building", cost: "Free", url: "https://habitat.org/volunteer", time: "4 hrs/week, 10 weeks" }
    ];
    plan.sophomoreYear = [
      { what: "SkillsUSA Regional Competition", who: "SkillsUSA", where: "Regional site", when: "February-March", why: "Competitive awards demonstrate technical excellence and dedication to your trade", cost: "Free", url: "https://skillsusa.org", time: "5 hrs/week for prep" },
      { what: "Dual Enrollment - Technical Courses", who: "Local community college", where: "Community college campus", when: "Fall or Spring semester", why: "Get a head start on trade coursework and earn credentials while still in high school", cost: "Often free for HS students", url: "https://example.edu/dual-enrollment", time: "6 hrs/week" },
      { what: "Start a Small Side Business", who: "Self-directed", where: p.city || "Your area", when: "Ongoing", why: "Entrepreneurial experience shows initiative. Even a lawn care or handyman service teaches business fundamentals", cost: "Minimal startup", url: "https://nfte.com", time: "5 hrs/week" }
    ];
  } else {
    // College-bound plan
    plan.freshmanYear = [
      { what: "Academic Foundation Building", who: "Your High School", where: p.highSchool || "Your school", when: "September-May", why: "Freshman GPA sets the foundation. Taking honors/advanced courses signals academic ambition to colleges", cost: "Free", url: "https://example.edu/course-planning", time: "Focus on study habits, 2 hrs/day" },
      { what: hasService ? "Expand Community Service" : "Start Community Service", who: hasService ? "Current organization + new one" : "Habitat for Humanity / Local Food Bank", where: p.city || "Your area", when: "September - ongoing, weekly", why: "Consistent community service from freshman year shows genuine commitment, not resume padding", cost: "Free", url: "https://habitat.org/volunteer", time: "3-4 hrs/week, ongoing" },
      { what: "Join 2-3 Meaningful Extracurriculars", who: isStem ? "Science Olympiad, Math Club, Coding Club" : isHumanities ? "Debate Team, School Paper, Creative Writing Club" : isBusiness ? "DECA, Student Government, Entrepreneurship Club" : "Explore clubs aligned with interests", where: p.highSchool || "Your school", when: "September - sign up first week", why: "Starting freshman year gives you 4 years to build depth, gain leadership, and demonstrate sustained commitment", cost: "Free", url: "https://example.edu/clubs", time: "5-8 hrs/week total" },
      { what: "Start a Reading/Learning Habit", who: "Self-directed", where: "Home/Library", when: "Ongoing", why: "Reading broadly builds vocabulary, critical thinking, and gives you material for essays. Colleges value intellectual curiosity", cost: "Free", url: "https://goodreads.com", time: "30 min/day" }
    ];

    plan.summer1 = [
      { what: isStem ? "Google Computer Science Summer Institute (CSSI)" : isHumanities ? "Princeton Summer Journalism Program" : "HOBY Leadership Seminar", who: isStem ? "Google" : isHumanities ? "Princeton University" : "HOBY", where: isStem ? "Remote / Mountain View, CA" : isHumanities ? "Princeton, NJ" : "Regional site", when: isStem ? "June-July, apply by March 15" : isHumanities ? "July, apply by March 15" : "June, nominated by school", why: isStem ? "Intro to CS from Google. Perfect for building foundational skills and an incredible resume addition" : isHumanities ? "Intensive journalism training at an Ivy League campus. Builds writing skills and shows intellectual engagement" : "Leadership development that connects you with community leaders and gives you service project ideas", cost: "Free", url: isStem ? "https://buildyourfuture.withgoogle.com/programs/computer-science-summer-institute" : isHumanities ? "https://sjp.princeton.edu" : "https://hoby.org", time: isStem ? "30 hrs/week, 4 weeks" : isHumanities ? "40 hrs/week, 10 days" : "40 hrs/week, 3-4 days" },
      { what: "Summer Reading and Skill Building", who: "Self-directed / Khan Academy", where: "Home / Online", when: "June-August", why: "Use summer to explore subjects deeply. This builds genuine intellectual curiosity that shines in college essays", cost: "Free", url: "https://khanacademy.org", time: "5 hrs/week, 10 weeks" },
      { what: "Begin Passion Project", who: "Self-initiated", where: p.city || "Your area / Online", when: "June-August", why: "Starting a blog, YouTube channel, community initiative, or research project freshman summer gives it years to grow", cost: "Free-minimal", url: "https://example.com/passion-project-guide", time: "5 hrs/week, 10 weeks" }
    ];

    plan.sophomoreYear = [
      { what: "Increase Course Rigor", who: p.highSchool || "Your school", where: p.highSchool || "Your school", when: "September-May", why: "Add AP or Honors courses. Colleges want to see you challenging yourself increasingly each year", cost: "Free (AP exams ~$98 each)", url: "https://apstudents.collegeboard.org", time: "Increased study time" },
      { what: "Take PSAT/PreACT", who: "College Board / ACT", where: p.highSchool || "Your school", when: "October", why: "Practice for SAT/ACT, qualify for National Merit Scholarship, and identify areas to improve", cost: "$18 (often school-covered)", url: "https://collegeboard.org/psat-nmsqt", time: "3 hours (test day)" },
      { what: "Pursue Leadership Positions", who: "Current extracurriculars", where: p.highSchool || "Your school", when: "Spring elections/applications", why: "Moving from member to officer shows growth and initiative. Aim for VP or committee chair roles", cost: "Free", url: "https://example.edu/student-leadership", time: "Additional 2-3 hrs/week" },
      { what: isStem ? "Enter Science Fair or Research Competition" : isHumanities ? "Enter Writing or History Competition" : "Enter DECA or Academic Competition", who: isStem ? "Regeneron STS / State Science Fair" : isHumanities ? "Scholastic Writing Awards / National History Day" : "DECA / Academic Decathlon", where: "Regional → National", when: "Register in fall, compete in spring", why: "Competition awards are among the most impactful items on college applications", cost: "Free", url: isStem ? "https://societyforscience.org" : isHumanities ? "https://artandwriting.org" : "https://deca.org", time: "5 hrs/week during competition season" }
    ];

    plan.summer2 = [
      { what: isStem ? "Stanford SIMR or NASA OSSI Internship" : isHumanities ? "Kenyon Review Young Writers Workshop" : "Yale Young Global Scholars", who: isStem ? "Stanford University / NASA" : isHumanities ? "Kenyon College" : "Yale University", where: isStem ? "Stanford, CA / NASA centers" : isHumanities ? "Gambier, OH" : "New Haven, CT", when: isStem ? "June-August, apply by Feb 15 / March 1" : isHumanities ? "June-July, apply by March 1" : "June-July, apply by March 1", why: isStem ? "Prestigious research experience shows you can do college-level work. Incredible for applications" : isHumanities ? "Working with published authors sharpens your craft and gives you a prestigious credential" : "Connect with outstanding students globally and engage with Yale faculty. Highly valued by admissions", cost: isStem ? "Free" : isHumanities ? "$2,750 (aid available)" : "$6,500 (aid available)", url: isStem ? "https://simr.stanford.edu" : isHumanities ? "https://kenyonreview.org/workshops/young-writers" : "https://globalscholars.yale.edu", time: isStem ? "35-40 hrs/week, 8-10 weeks" : isHumanities ? "30 hrs/week, 2 weeks" : "40 hrs/week, 2 weeks" },
      { what: "SAT/ACT Prep Intensive", who: "Khan Academy / Self-study", where: "Online / Home", when: "June-July", why: "Dedicated summer prep time can boost scores by 100-200 points on SAT. Take the test in fall of junior year", cost: "Free (Khan Academy)", url: "https://khanacademy.org/sat", time: "10 hrs/week, 8 weeks" },
      { what: "Grow Passion Project", who: "Self-directed", where: p.city || "Your area / Online", when: "June-August", why: "Your passion project should be gaining traction by now. Add collaborators, expand scope, create measurable impact", cost: "Varies", url: "https://example.com/passion-project-guide", time: "8 hrs/week, 10 weeks" }
    ];

    plan.juniorYear = [
      { what: "Take SAT/ACT (First Attempt)", who: "College Board / ACT", where: "Local test center", when: "October or November", why: "Taking it early gives you time to retake in spring. Most students improve 50-100 points on their second attempt", cost: "$60 (fee waivers available)", url: "https://collegeboard.org/sat", time: "3 hours (test day) + ongoing prep" },
      { what: "4-5 AP/Honors Courses", who: p.highSchool || "Your school", where: p.highSchool || "Your school", when: "September-May", why: "Junior year is the most important academic year for college admissions. Maximum rigor here is critical", cost: "AP exams ~$98 each", url: "https://apstudents.collegeboard.org", time: "Heavy study schedule" },
      { what: "Build College List", who: "School counselor + research", where: "Online research / campus visits", when: "October-February", why: "Create a balanced list: 2-3 reaches, 3-4 targets, 2-3 safeties. Visit campuses over breaks if possible", cost: "Free (visits may cost travel)", url: "https://bigfuture.collegeboard.org", time: "3 hrs/week research" },
      { what: "Secure Strong Recommendation Letters", who: "2 core academic teachers", where: p.highSchool || "Your school", when: "Ask in April-May", why: "Ask teachers who know you well, have seen your growth, and teach in areas related to your intended major", cost: "Free", url: "https://example.edu/rec-letters-guide", time: "Prepare brag sheets" },
      { what: "Begin Common App Essay Brainstorming", who: "Self / English teacher / counselor", where: "Home / School", when: "March-May", why: "Starting essays before summer of senior year gives you months to refine. The best essays go through 10+ drafts", cost: "Free", url: "https://commonapp.org/apply/essay-prompts", time: "3 hrs/week starting spring" }
    ];

    plan.summer3 = [
      { what: isStem ? "Research Science Institute (RSI) at MIT" : isHumanities ? "Telluride Association Summer Seminars (TASS)" : "Harvard Pre-College Program", who: isStem ? "Center for Excellence in Education / MIT" : isHumanities ? "Telluride Association" : "Harvard University", where: isStem ? "Cambridge, MA" : isHumanities ? "Various universities" : "Cambridge, MA", when: isStem ? "June-July, apply by Jan 15" : isHumanities ? "June-July, apply by Jan 15" : "June-August, apply by April 1", why: isStem ? "THE most prestigious free STEM summer program. RSI alumni have extraordinary college admission rates" : isHumanities ? "Free, elite seminar program. TASS alumni have exceptional admission rates at top schools" : "Take real Harvard courses for college credit. Demonstrates you can handle college-level academics", cost: isStem ? "Free" : isHumanities ? "Free" : "$4,500", url: isStem ? "https://cee.org/research-science-institute" : isHumanities ? "https://tellurideassociation.org/our-programs/high-school-students" : "https://summer.harvard.edu/high-school-programs", time: isStem ? "40 hrs/week, 6 weeks" : isHumanities ? "30 hrs/week, 6 weeks" : "25 hrs/week, 7 weeks" },
      { what: "Write and Refine College Essays", who: "Self / mentors / English teacher", where: "Home", when: "June-August", why: "Summer before senior year is prime essay writing time. Complete main Common App essay and 3-5 supplementals", cost: "Free", url: "https://commonapp.org/apply/essay-prompts", time: "10 hrs/week, 10 weeks" },
      { what: "Finalize College List and Start Applications", who: "Self / School counselor", where: "Home / Online", when: "August", why: "Get ahead on applications. Some schools have early deadlines in October-November. Starting early reduces senior year stress", cost: "Free", url: "https://commonapp.org", time: "10 hrs/week in August" }
    ];

    plan.seniorYear = [
      { what: "Submit Early Decision/Action Applications", who: "Common App / Coalition App", where: "Online", when: "November 1-15", why: "ED/EA shows demonstrated interest and can significantly boost admission chances at many schools", cost: "$75-90 per application (fee waivers available)", url: "https://commonapp.org", time: "Intensive in October" },
      { what: "Submit Regular Decision Applications", who: "Common App / Coalition App", where: "Online", when: "December 15 - January 15", why: "Complete all remaining applications with polished essays and accurate information", cost: "$75-90 per application", url: "https://commonapp.org", time: "Intensive Nov-Jan" },
      { what: "Submit FAFSA and CSS Profile", who: "U.S. Department of Education / College Board", where: "Online", when: "October 1 (FAFSA opens) - Priority deadlines vary", why: "Essential for financial aid, even at schools you think you can afford. Some merit aid requires FAFSA", cost: "Free (FAFSA) / $25 (CSS)", url: "https://studentaid.gov/fafsa", time: "3-5 hours" },
      { what: "Scholarship Applications", who: "Various organizations", where: "Online", when: "October-April", why: "Apply to 20+ scholarships. Each $500 scholarship is like getting paid $100/hour for the time spent applying", cost: "Free", url: "https://fastweb.com", time: "5 hrs/week" },
      { what: "Maintain Grades and Senioritis Prevention", who: p.highSchool || "Your school", where: p.highSchool || "Your school", when: "September-May", why: "Colleges can rescind offers for dropped grades. Finish strong - your second semester grades still matter", cost: "Free", url: "https://example.edu/senioritis", time: "Ongoing commitment" }
    ];
  }

  // Add sophomore summer, junior year, summer 3, and senior year for trade/workforce paths
  if (isTrade || isWorkforce) {
    plan.summer2 = [
      { what: "Formal Apprenticeship or Internship", who: "Apprenticeship.gov / Local union", where: p.city || "Your area", when: "June-August", why: "A structured apprenticeship gives you real credentials and connections in your chosen trade", cost: "Free (often paid)", url: "https://apprenticeship.gov", time: "30 hrs/week, 10 weeks" },
      { what: "Industry Certification", who: "CompTIA / NCCER / Trade-specific", where: "Online / Local training center", when: "June-July", why: "Certifications set you apart from other applicants and can increase your starting pay", cost: "$130-300", url: "https://comptia.org/certifications", time: "10 hrs/week, 6 weeks" },
      { what: "Volunteer with Habitat for Humanity Build", who: "Habitat for Humanity", where: "Local chapter", when: "June-August, weekends", why: "Apply your growing trade skills to help others while building your portfolio of completed projects", cost: "Free", url: "https://habitat.org/volunteer", time: "8 hrs/week, 10 weeks" }
    ];
    plan.juniorYear = [
      { what: "SkillsUSA State/National Competition", who: "SkillsUSA", where: "State → National", when: "February-June", why: "National medals in SkillsUSA are recognized by trade schools and employers nationwide", cost: "Free", url: "https://skillsusa.org", time: "8 hrs/week prep" },
      { what: "Advanced Dual Enrollment", who: "Community college", where: "Local community college", when: "Fall and Spring", why: "Complete prerequisite courses and earn credentials before graduating high school", cost: "Often free", url: "https://example.edu/dual-enrollment", time: "8 hrs/week" },
      { what: "Portfolio Development", who: "Self-directed", where: "Home / Job sites", when: "Ongoing", why: "Document your projects with photos, descriptions, and skills used. This is your trade school resume", cost: "Free", url: "https://example.com/trade-portfolio", time: "2 hrs/week" }
    ];
    plan.summer3 = [
      { what: "Advanced Apprenticeship / Full-Time Summer Work", who: "Trade employer / Union", where: p.city || "Your area", when: "June-August", why: "By now you should have enough skills for meaningful paid work in your trade. Earn and learn simultaneously", cost: "Free (paid position)", url: "https://apprenticeship.gov", time: "40 hrs/week, 12 weeks" },
      { what: "Additional Certifications", who: "Trade-specific organizations", where: "Online / Training center", when: "Evenings/weekends", why: "Stack certifications to maximize your starting position and salary after graduation", cost: "$100-500", url: "https://example.com/trade-certs", time: "5 hrs/week" }
    ];
    plan.seniorYear = [
      { what: "Apply to Trade Schools / Apprenticeship Programs", who: "Target trade schools", where: "Online / In-person", when: "September-January", why: "Apply to 3-5 programs. Include your portfolio, certifications, and competition results", cost: "$25-50 per application", url: "https://example.com/trade-school-apply", time: "10 hrs total" },
      { what: "Financial Aid Applications", who: "FAFSA / Trade school financial aid", where: "Online", when: "October-December", why: "Trade schools also accept FAFSA. Many offer grants and scholarships specific to skilled trades", cost: "Free", url: "https://studentaid.gov/fafsa", time: "3-5 hours" },
      { what: "Senior Project / Capstone", who: p.highSchool || "Your school", where: "School / Community", when: "Year-long", why: "Create a culminating project that showcases your trade skills. Donate your work to a community cause for added impact", cost: "Materials cost", url: "https://example.com/capstone", time: "5 hrs/week" },
      { what: "Maintain Network and References", who: "Mentors, employers, teachers", where: p.city || "Your area", when: "Ongoing", why: "In the trades, who you know matters. Keep in touch with every professional you've worked with", cost: "Free", url: "https://linkedin.com", time: "1 hr/week" }
    ];
  }

  return plan;
}

// ============================================================
// ROUTES
// ============================================================

app.get('/api/programs', (req, res) => {
  res.json(programsDB);
});

app.get('/api/schools', (req, res) => {
  res.json(collegesDB);
});

app.get('/api/deadlines', (req, res) => {
  const deadlines = [
    { title: "RSI Application Deadline", date: "January 15", category: "STEM Program" },
    { title: "TASS Application Deadline", date: "January 15", category: "Humanities Program" },
    { title: "Boys/Girls State Nomination", date: "January 15", category: "Leadership" },
    { title: "Bank of America Student Leaders", date: "January 31", category: "Leadership/Paid" },
    { title: "MIT MITES Application", date: "February 1", category: "STEM Program" },
    { title: "Iowa Young Writers' Studio", date: "February 15", category: "Writing" },
    { title: "Stanford SIMR Application", date: "February 15", category: "Research" },
    { title: "Kenyon Review Young Writers", date: "March 1", category: "Writing" },
    { title: "Yale Young Global Scholars", date: "March 1", category: "Academic" },
    { title: "NASA OSSI Application", date: "March 1", category: "STEM Internship" },
    { title: "Google CSSI Application", date: "March 15", category: "Computer Science" },
    { title: "Princeton Summer Journalism", date: "March 15", category: "Journalism" },
    { title: "Harvard Pre-College Application", date: "April 1", category: "Academic" },
    { title: "NFTE Entrepreneurship Boot Camp", date: "May 1", category: "Business" },
    { title: "Common App Opens", date: "August 1", category: "College Apps" },
    { title: "FAFSA Opens", date: "October 1", category: "Financial Aid" },
    { title: "Early Decision Deadline (most schools)", date: "November 1", category: "College Apps" },
    { title: "Regular Decision Deadline (most schools)", date: "January 1", category: "College Apps" }
  ];
  res.json(deadlines);
});

app.post('/api/chat', (req, res) => {
  const { message, profile } = req.body;
  const response = generateSummerResponse(message, profile);
  res.json({ response });
});

app.post('/api/generate-plan', (req, res) => {
  const { profile } = req.body;
  const plan = generatePlan(profile);
  res.json({ plan });
});

app.listen(PORT, () => {
  console.log(`Three Summers server running on http://localhost:${PORT}`);
});
