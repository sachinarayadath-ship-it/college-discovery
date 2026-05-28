'use client';
import { useParams } from 'next/navigation';
import Link from 'next/link';

const colleges = [
  {
    id: 1, name: 'IIT Bombay', location: 'Mumbai, Maharashtra', fees: '2,00,000', rating: 4.8, type: 'Engineering',
    established: '1958', students: '10,000+', faculty: '600+', emoji: '🏛️',
    tagline: 'Where India\'s brightest minds come to build the future.',
    overview: 'IIT Bombay isn\'t just a college — it\'s a launchpad. Nestled beside Powai Lake in Mumbai, it\'s produced founders, Nobel-adjacent researchers, and leaders across every industry. The campus buzzes with energy 24/7, from hackathons at 2am to TEDx talks on weekends.',
    courses: ['B.Tech Computer Science', 'B.Tech Electrical Engineering', 'B.Tech Mechanical', 'M.Tech Artificial Intelligence', 'PhD Research Programs'],
    placements: { average: '18 LPA', highest: '1.2 Cr', companies: ['Google', 'Microsoft', 'Goldman Sachs', 'Amazon', 'DE Shaw'] },
    reviews: [
      { user: 'Rahul M.', year: '4th year CSE', avatar: '👨‍💻', text: 'Honestly the best decision of my life. The peer group alone is worth it — everyone around you is building something crazy.', rating: 5 },
      { user: 'Priya S.', year: 'Alumna, 2022', avatar: '👩‍🔬', text: 'Tough first year, not gonna lie. But by third year you find your groove. Placements are excellent if you put in the work.', rating: 4 },
      { user: 'Arjun K.', year: '3rd year EE', avatar: '🧑‍🎓', text: 'The fests here are legendary. Mood Indigo and Techfest bring people from all over the world. Incredible experience.', rating: 5 },
    ],
    pros: ['World-class research labs', 'Incredible alumni network', 'Beautiful lake campus'],
    cons: ['Extremely competitive', 'Mumbai cost of living', 'High academic pressure'],
  },
  {
    id: 2, name: 'NIT Trichy', location: 'Trichy, Tamil Nadu', fees: '1,20,000', rating: 4.5, type: 'Engineering',
    established: '1964', students: '8,500+', faculty: '400+', emoji: '⚙️',
    tagline: 'The NIT that consistently punches above its weight.',
    overview: 'NIT Trichy has quietly built one of the strongest reputations among all NITs. Known for its discipline, strong core branch education, and surprisingly good placements, it attracts students from across India who want quality education without the IIT price tag.',
    courses: ['B.Tech CSE', 'B.Tech ECE', 'B.Tech Civil Engineering', 'M.Tech Specializations', 'MBA'],
    placements: { average: '12 LPA', highest: '60 LPA', companies: ['TCS', 'Infosys', 'Wipro', 'Samsung', 'Qualcomm'] },
    reviews: [
      { user: 'Arun K.', year: '3rd year CSE', avatar: '👨‍🎓', text: 'Campus life is great. The student clubs are super active and the faculty actually cares about you learning, not just passing.', rating: 4 },
      { user: 'Sneha R.', year: 'Alumna, 2023', avatar: '👩‍💼', text: 'Got placed at Samsung with 14 LPA. The placement cell here is seriously underrated.', rating: 5 },
    ],
    pros: ['Strong core branch reputation', 'Affordable fees', 'Active student community'],
    cons: ['Remote location', 'Less startup culture vs IITs', 'Limited PG options nearby'],
  },
  {
    id: 3, name: 'BITS Pilani', location: 'Pilani, Rajasthan', fees: '4,50,000', rating: 4.7, type: 'Engineering',
    established: '1964', students: '7,000+', faculty: '350+', emoji: '⚡',
    tagline: 'India\'s best private engineering college. No debate.',
    overview: 'BITS Pilani operates differently from any other college in India. The Practice School program lets you intern at top companies in your 3rd year as part of the curriculum. The dual degree option, flexible timetable, and startup-friendly culture make it a unique place to spend 4-5 years.',
    courses: ['B.E. Computer Science', 'B.E. Electronics & Instrumentation', 'B.Pharm', 'M.E. Programs', 'MBA (WILP)'],
    placements: { average: '15 LPA', highest: '80 LPA', companies: ['Qualcomm', 'Texas Instruments', 'Google', 'Flipkart', 'Uber'] },
    reviews: [
      { user: 'Vikram T.', year: '4th year CS+Finance', avatar: '🧑‍💻', text: 'Practice School at Microsoft changed my life. Nowhere else in India gives you a full semester internship as part of your degree.', rating: 5 },
      { user: 'Ananya B.', year: 'Alumna, 2022', avatar: '👩‍🎓', text: 'Fees are steep. But the ROI is real — I got placed at 22 LPA. Also the dual degree flexibility is something no other college offers.', rating: 4 },
    ],
    pros: ['Unique Practice School program', 'Dual degree flexibility', 'Strong startup ecosystem'],
    cons: ['Very high fees', 'Desert campus can feel isolating', 'Tough to get in'],
  },
  {
    id: 4, name: 'Delhi University', location: 'Delhi', fees: '20,000', rating: 4.3, type: 'Arts & Science',
    established: '1922', students: '3,00,000+', faculty: '9,000+', emoji: '🏛️',
    tagline: 'A century old. Still the most vibrant campus life in India.',
    overview: 'Delhi University is unlike any other university in India. It\'s not just a college — it\'s a cultural institution. North Campus colleges like St. Stephen\'s, Hindu, and Miranda House have shaped journalists, politicians, authors, and activists for over 100 years. The energy on campus is electric.',
    courses: ['B.A. Economics (Hons)', 'B.Sc Mathematics', 'B.Com (Hons)', 'M.A. Programs', 'PhD'],
    placements: { average: '6 LPA', highest: '25 LPA', companies: ['Deloitte', 'KPMG', 'Media Houses', 'Civil Services', 'NGOs'] },
    reviews: [
      { user: 'Riya G.', year: '2nd year Economics', avatar: '👩‍🏫', text: 'North Campus during fest season is something you have to experience. The diversity of people here is unlike anywhere else in India.', rating: 5 },
      { user: 'Amit D.', year: 'Alumnus, 2021', avatar: '👨‍💼', text: 'Extremely affordable. The professors at top DU colleges are genuinely world-class. I had a Fulbright scholar teaching me.', rating: 4 },
    ],
    pros: ['Incredibly affordable', 'Diverse & vibrant community', 'Central Delhi location'],
    cons: ['Placement varies by college', 'Large university = less personal', 'Cut-offs are brutal'],
  },
  {
    id: 5, name: 'IIM Ahmedabad', location: 'Ahmedabad, Gujarat', fees: '23,00,000', rating: 4.9, type: 'Management',
    established: '1961', students: '1,200+', faculty: '100+', emoji: '💼',
    tagline: 'The Harvard of India. Earned, not claimed.',
    overview: 'IIM Ahmedabad is simply the best management school in Asia. The case-study method, the gruelling first year, the legendary alumni network — it\'s all real. The average salary of Rs 32 LPA doesn\'t even capture it fully. The real value is the network and the brand that opens doors 20 years later.',
    courses: ['PGP (MBA)', 'Executive MBA (PGPX)', 'PhD (FPM)', 'Post Graduate Programme for Executives', 'Online Programs'],
    placements: { average: '32 LPA', highest: '3.5 Cr', companies: ['McKinsey', 'BCG', 'Bain', 'Goldman Sachs', 'Amazon'] },
    reviews: [
      { user: 'Neha P.', year: 'PGP 2023', avatar: '👩‍💼', text: 'The first term nearly broke me. 18-hour days, 3 case studies overnight, group projects at 2am. But by second year, I felt genuinely transformed.', rating: 5 },
      { user: 'Karan M.', year: 'Alumnus, 2020', avatar: '👨‍💻', text: 'The ROI is real but so is the cost — not just fees, but opportunity cost and stress. Only do it if you\'re fully committed.', rating: 5 },
    ],
    pros: ['#1 MBA brand in Asia', 'Unmatched alumni network', 'Consulting & finance placements'],
    cons: ['Extremely expensive', 'High pressure culture', 'Work-life balance is rough'],
  },
  {
    id: 6, name: 'VIT Vellore', location: 'Vellore, Tamil Nadu', fees: '1,98,000', rating: 4.2, type: 'Engineering',
    established: '1984', students: '50,000+', faculty: '3,000+', emoji: '🌍',
    tagline: 'The most international engineering campus in India.',
    overview: 'VIT Vellore is one of the largest engineering universities in the world. What sets it apart is the sheer number of international collaborations, the modern infrastructure, and the FFCS (Fully Flexible Credit System) that lets you design your own timetable. Great for CSE and IT students.',
    courses: ['B.Tech CSE', 'B.Tech Information Technology', 'B.Tech Biotech', 'M.Tech Programs', 'MBA'],
    placements: { average: '7 LPA', highest: '44 LPA', companies: ['TCS', 'Cognizant', 'Zoho', 'HCL', 'Infosys'] },
    reviews: [
      { user: 'Divya S.', year: '3rd year CSE', avatar: '👩‍💻', text: 'The FFCS system is genuinely amazing — I designed my entire timetable around my startup work. No other college in India does this.', rating: 4 },
      { user: 'Rohan V.', year: 'Alumnus, 2022', avatar: '👨‍🎓', text: 'If you are in CSE and work hard, the placements are solid. But you have to be proactive — the college is huge.', rating: 4 },
    ],
    pros: ['Flexible credit system', 'Modern infrastructure', 'Strong CSE placements'],
    cons: ['Very large = less personal', 'Average placements for non-CSE', 'Far from major cities'],
  },
  {
    id: 7, name: 'Christ University', location: 'Bangalore, Karnataka', fees: '1,50,000', rating: 4.1, type: 'Arts & Science',
    established: '1969', students: '25,000+', faculty: '1,500+', emoji: '✝️',
    tagline: 'Discipline, excellence, and holistic growth in the heart of Bangalore.',
    overview: 'Christ University in Bangalore has carved a niche as one of the best private universities for commerce, management, and humanities. The strict discipline (yes, they check attendance religiously) is balanced by excellent faculty, Bangalore internship opportunities, and a genuinely caring campus community.',
    courses: ['BBA', 'B.Com (Hons)', 'B.Sc Psychology', 'MBA', 'M.Com'],
    placements: { average: '5 LPA', highest: '18 LPA', companies: ['Accenture', 'HDFC Bank', 'Axis Bank', 'Deloitte', "Byju's"] },
    reviews: [
      { user: 'Sara J.', year: '2nd year BBA', avatar: '👩‍🎓', text: 'Yes the rules are strict — no phones in class, formal dress code. But honestly? It teaches you professionalism early. Faculty is genuinely top-notch.', rating: 4 },
      { user: 'Joel T.', year: 'Alumnus, 2023', avatar: '👨‍💼', text: 'Best college for BBA and B.Com in South India, no question. Bangalore location means internships throughout the year.', rating: 4 },
    ],
    pros: ['Excellent for commerce students', 'Bangalore location = internships', 'Strong faculty'],
    cons: ['Very strict rules', 'Not great for engineering', 'Limited hostel space'],
  },
  {
    id: 8, name: 'IIT Delhi', location: 'New Delhi', fees: '2,10,000', rating: 4.9, type: 'Engineering',
    established: '1961', students: '8,000+', faculty: '500+', emoji: '🚀',
    tagline: 'Research excellence at the heart of the nation\'s capital.',
    overview: 'IIT Delhi sits in South Delhi and benefits enormously from its capital city location — government collaborations, industry tie-ups, and internship access that no other IIT can match. Known especially for its strong research output and the Maths & Computing program that\'s produced many top quant traders and researchers.',
    courses: ['B.Tech CSE', 'B.Tech Maths & Computing', 'B.Tech Chemical Engineering', 'M.Tech Specializations', 'PhD Programs'],
    placements: { average: '20 LPA', highest: '1.4 Cr', companies: ['Microsoft', 'Google', 'D.E. Shaw', 'Tower Research', 'Futures First'] },
    reviews: [
      { user: 'Ishaan K.', year: '4th year Maths & Computing', avatar: '🧑‍💻', text: 'The Maths & Computing program here is genuinely elite. Half my batch is going into quant finance or AI research at top global firms.', rating: 5 },
      { user: 'Tanya R.', year: 'PhD student', avatar: '👩‍🔬', text: 'Research facilities are world class. I\'ve co-authored papers with professors from MIT through collaborations here. Truly incredible.', rating: 5 },
    ],
    pros: ['Delhi location = unmatched opportunities', 'Best quant finance placements', 'Top research output'],
    cons: ['Delhi weather extremes', 'Very competitive internally', 'Housing expensive nearby'],
  },
 {
    id: 9, name: 'Jadavpur University', location: 'Kolkata, West Bengal', fees: '15,000', rating: 4.4, type: 'Engineering',
    established: '1955', students: '12,000+', faculty: '500+', emoji: '💡',
    tagline: 'India\'s most underrated engineering college. A hidden gem.',
    overview: 'Jadavpur University is one of India\'s best kept secrets. With fees under ₹15,000 a year and placements that rival many NITs, it offers extraordinary value. The engineering faculty is exceptional and the student culture is fiercely intellectual.',
    courses: ['B.E. Computer Science', 'B.E. Electronics', 'B.E. Electrical', 'M.E. Programs', 'PhD'],
    placements: { average: '10 LPA', highest: '45 LPA', companies: ['TCS', 'Infosys', 'Amazon', 'Wipro', 'ISRO'] },
    reviews: [
      { user: 'Debayan C.', year: '3rd year CSE', avatar: '👨‍💻', text: 'For ₹15,000 a year, the quality of education here is mind-blowing. My professor published in Nature last year.', rating: 5 },
      { user: 'Anisha M.', year: 'Alumna, 2022', avatar: '👩‍🎓', text: 'Kolkata as a city is underrated too. Low cost of living, amazing food, and a campus that actually has soul.', rating: 4 },
    ],
    pros: ['Unbelievably affordable', 'Excellent CSE & EE programs', 'Rich intellectual culture'],
    cons: ['Less corporate exposure', 'Older infrastructure', 'Kolkata job market is smaller'],
  },
  {
    id: 10, name: 'SRCC Delhi', location: 'Delhi', fees: '25,000', rating: 4.6, type: 'Arts & Science',
    established: '1926', students: '2,000+', faculty: '80+', emoji: '📊',
    tagline: 'The gold standard for commerce education in India.',
    overview: 'Shri Ram College of Commerce is the most sought-after commerce college in India. The alumni list reads like a who\'s who of Indian business — founders, CFOs, economists, and ministers. Small batch sizes mean you actually get to know your professors.',
    courses: ['B.Com (Hons)', 'B.A. Economics (Hons)', 'M.Com', 'MA Economics', 'PhD'],
    placements: { average: '9 LPA', highest: '30 LPA', companies: ['KPMG', 'Deloitte', 'EY', 'McKinsey', 'Goldman Sachs'] },
    reviews: [
      { user: 'Meera S.', year: '2nd year B.Com', avatar: '👩‍💼', text: 'The brand opens doors before you even graduate. I got a Big 4 internship in first year just because of the SRCC name.', rating: 5 },
      { user: 'Aditya R.', year: 'Alumnus, 2021', avatar: '👨‍🎓', text: 'Small college means very tight-knit community. You know everyone, every professor knows you. Feels more like family.', rating: 5 },
    ],
    pros: ['Legendary brand value', 'Small batches = personal attention', 'Incredible alumni network'],
    cons: ['Commerce only — limited diversity', 'Cut-off is near impossible', 'Small campus'],
  },
];

export default function CollegeDetail() {
  const params = useParams();
  const college = colleges.find(c => c.id === Number(params.id));

  if (!college) return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col items-center justify-center">
      <p className="text-5xl mb-4">🤷</p>
      <p className="text-xl text-white/40 mb-4">Hmm, we couldn't find that college.</p>
      <Link href="/" className="text-cyan-400 hover:text-cyan-300 transition">← Back to all colleges</Link>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Navbar */}
      <nav className="border-b border-white/10 px-6 py-4 flex items-center justify-between sticky top-0 bg-[#0a0a0f]/90 backdrop-blur-sm z-10">
        <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          🎓 CollegeFinder
        </span>
        <Link href="/" className="text-white/40 hover:text-cyan-400 text-sm transition">← Back to all colleges</Link>
      </nav>

      {/* Hero */}
      <div className="relative px-6 py-16 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[250px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[250px] bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto">
          <div className="text-6xl mb-4">{college.emoji}</div>
          <div className="inline-block bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs px-3 py-1 rounded-full mb-3">
            {college.type}
          </div>
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-white bg-clip-text text-transparent mb-2">
            {college.name}
          </h1>
          <p className="text-white/50 italic mb-4">"{college.tagline}"</p>
          <div className="flex flex-wrap gap-4 text-sm text-white/40">
            <span>📍 {college.location}</span>
            <span>🏫 Est. {college.established}</span>
            <span>👥 {college.students} students</span>
            <span>👨‍🏫 {college.faculty} faculty</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 pb-20 space-y-6">

        {/* Rating + Fees */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-5 text-center">
            <div className="text-3xl font-bold text-yellow-400">⭐ {college.rating}</div>
            <div className="text-white/30 text-sm mt-1">Student Rating</div>
          </div>
          <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-5 text-center">
            <div className="text-3xl font-bold text-green-400">₹{college.fees}</div>
            <div className="text-white/30 text-sm mt-1">Per Year</div>
          </div>
        </div>

        {/* Overview */}
        <section className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-cyan-400 mb-3">The Real Story</h2>
          <p className="text-white/60 leading-relaxed">{college.overview}</p>
        </section>

        {/* Pros & Cons */}
        <section className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-cyan-400 mb-4">Honest Pros & Cons</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-green-400 text-sm font-semibold mb-2">✅ What's great</p>
              {college.pros.map((p, i) => (
                <p key={i} className="text-white/50 text-sm mb-1">• {p}</p>
              ))}
            </div>
            <div>
              <p className="text-red-400 text-sm font-semibold mb-2">⚠️ Watch out for</p>
              {college.cons.map((c, i) => (
                <p key={i} className="text-white/50 text-sm mb-1">• {c}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Courses */}
        <section className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-cyan-400 mb-4">Courses Offered</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {college.courses.map((course, i) => (
              <li key={i} className="flex items-center gap-2 text-white/60 text-sm">
                <span className="text-cyan-500 text-xs">✓</span> {course}
              </li>
            ))}
          </ul>
        </section>

        {/* Placements */}
        <section className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-cyan-400 mb-4">Placement Stats</h2>
          <div className="grid grid-cols-2 gap-4 mb-5">
            <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-4 text-center">
              <p className="text-white/30 text-xs mb-1">Average Package</p>
              <p className="text-2xl font-bold text-cyan-400">{college.placements.average}</p>
            </div>
            <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-4 text-center">
              <p className="text-white/30 text-xs mb-1">Highest Package</p>
              <p className="text-2xl font-bold text-purple-400">{college.placements.highest}</p>
            </div>
          </div>
          <p className="text-white/30 text-xs mb-3">Top Recruiters</p>
          <div className="flex flex-wrap gap-2">
            {college.placements.companies.map((c, i) => (
              <span key={i} className="bg-white/5 border border-white/10 text-white/50 px-3 py-1 rounded-full text-xs">
                {c}
              </span>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h2 className="text-lg font-bold text-cyan-400 mb-2">What Students Actually Say</h2>
          <p className="text-white/30 text-xs mb-5">Real reviews from real students — no filter.</p>
          <div className="space-y-5">
            {college.reviews.map((review, i) => (
              <div key={i} className="bg-white/3 border border-white/10 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-xl">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-white/80 text-sm">{review.user}</p>
                    <p className="text-white/30 text-xs">{review.year}</p>
                  </div>
                  <div className="ml-auto text-yellow-400 text-sm">{'⭐'.repeat(review.rating)}</div>
                </div>
                <p className="text-white/50 text-sm leading-relaxed">"{review.text}"</p>
              </div>
            ))}
          </div>
        </section>

        <p className="text-center text-white/20 text-xs pt-4">
          Made with ❤️ to help students make one of their most important life decisions.
        </p>
      </div>
    </main>
  );
}