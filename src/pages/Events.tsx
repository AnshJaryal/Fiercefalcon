import React, { useState } from 'react';
import { Calendar, Trophy, Users, Medal, Star, X, MapPin, Clock, User, Phone, Mail, ExternalLink } from 'lucide-react';
import EventModal from './EventModal';

interface Event {
  id: number;
  title: string;
  date: string;
  time?: string;
  location?: string;
  icon: JSX.Element;
  description: string;
  fullDescription: string;
  highlights: string[];
  image: string;
  category: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  registrationLink?: string;
  contactPerson: {
    name: string;
    role: string;
    phone: string;
    email: string;
  };
  prizes?: string[];
  rules?: string[];
  schedule?: {
    day: string;
    events: string[];
  }[];
}

const Events = () => {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const events: Event[] = [
    {
  id: 109,
  title: "Intra Carrom (Boys & Girls)",
  date: "25th February Onwards",
  time: "To Be Announced Soon",
  location: "BVS Block GTB4cec",
  icon: <Star className="w-8 h-8 text-purple-500" />,
  description: "🎯🔥 Fierce Falcons Carrom Tournament is Here! 🔥🎯",
  fullDescription: "Get ready to show your precision, focus, and smooth strikes as we bring you an exciting Carrom Tournament! Step up to the board and compete your way to the next round.",
  highlights: ["Indoor Tournament", "Knockout Format", "Open for All Years"],
  image: "/images/91.jpg",
  category: "Intra-College",
  status: "ongoing",
  registrationLink: "https://docs.google.com/forms/d/13HT_fo64ymTaza3CbMbuBNyO8gFKr3U90RugeNbsJ74/edit?usp=drivesdk",
  contactPerson: {
    name: "Himanshu Adhikari",
    role: "Club Head",
    phone: "918860043724",
    email: ""
  },
  rules: [
    "Open for all year students (Boys & Girls)",
    "Matches will follow standard carrom rules",
    "Participants must report 30 minutes before match time"
  ]
},

{
  id: 110,
  title: "Standing Broad Jump (Boys & Girls)",
  date: "25th February Onwards",
  time: "To Be Announced Soon",
  location: "Guru Harkishan School",
  icon: <Calendar className="w-8 h-8 text-red-500" />,
  description: "🏃‍♂️🔥 Fierce Falcons Standing Broad Jump Competition is Here! 🔥🏃‍♂️",
  fullDescription: "get ready to test your explosive strength and balance in the Standing Broad Jump Event! No run-ups — just pure power and technique from a standing position.",
  highlights: ["Performance Based", "Power & Strength Test", "Open Category"],
  image: "/images/athletic.jpg",
  category: "Traditional Sports",
  status: "ongoing",
  registrationLink: "https://docs.google.com/forms/d/1ZHXTFoNuff2a_tiD2A-oiv_nK4GSSc0U995DKwuCqQM/edit?usp=drivesdk",
  contactPerson: {
    name: "Himanshu Adhikari, Diksha Giri Basel",
    role: "Club Head",
    phone: "918860043724, 6002343611",
    email: ""
  },
  rules: [
    "Open for Boys & Girls",
    "Best of three attempts will be counted",
    "No stepping beyond take-off line allowed"
  ]
},
    {
    id: 101,
    title: "Cricket ",
    date: "24th February Onwards",
    time: "To Be Announced Soon",
    location: "Guru Harikishan School",
    icon: <Trophy className="w-8 h-8 text-yellow-500" />,
    description: "🏏🔥 Fierce Falcons Cricket Tournament is Here! 🔥🏏",
    fullDescription: "Get ready to bat, bowl, and field as we bring you an action-packed 8v8 Cricket Tournament! Form your team and showcase your skills on the pitch!",
    highlights: ["To be Realeased Soon"],
    image: "/images/crick.avif",
    category: "Traditional Sports",
    status: "ongoing",
    registrationLink: "https://forms.gle/P1KgdFDkdUbMMJVr5",
    contactPerson: {
      name: "Ayush Gupta,Dhruv Rajput",
      role: "Club Head",
      phone: "8527592740 or 8287500959",
      email: ""
    },
  },
    
    {
    id: 101,
    title: "Chess (Coed)",
    date: "23 February 2026",
    time: "To Be Announced Soon",
    location: "Guru Harikishan School",
    icon: <Trophy className="w-8 h-8 text-yellow-500" />,
    description: "♟️🔥 Fierce Falcons Chess (Mixed) Tournament is Here! ♟️🔥",
    fullDescription: "Get ready to test your strategy, patience, and mind in the Fierce Falcons Chess Tournament! Plan your moves carefully and outplay your opponents to claim victory.",
    highlights: ["Boys & Girls Category", "Strategy Based Selection"],
    image: "/images/chess.avif",
    category: "Traditional Sports",
    status: "ongoing",
    registrationLink: "https://forms.gle/qok4nhdUMW1EC66h7",
    contactPerson: {
      name: "Vinayak",
      role: "Club Head",
      phone: "917982922136",
      email: ""
    },
  },

  {
    id: 102,
    title: "Intra Arm Wrestling",
    date: "25th February Onwards",
    time: "To Be Announced Soon",
    location: "Guru Harikishan School",
    icon: <Medal className="w-8 h-8 text-green-500" />,
    description: "💪🔥 Fierce Falcons Arm Wrestling Tournament is Here! 🔥💪",
    fullDescription: "Step up to the table and test your strength as we bring you an intense Men’s Arm Wrestling Tournament! Compete against the strongest and fight your way to victory.",
    highlights: ["Boys Category", "Strength & Technique"],
    image: "/images/armwrestling.avif",
    category: "Traditional Sports",
    status: "ongoing",
    registrationLink: "https://docs.google.com/forms/d/1duozkyzTh-JoDNpk_RYoERK6dSXjqCVECiubyOI1KNs/viewform?edit_requested=true",
    contactPerson: {
      name: "Himanshu Adhikari",
      role: "Club Head",
      phone: "918860043724",
      email: ""
    },
  },

  {
    id: 103,
    title: "Basketball (Boys)",
    date: "25th February Onwards",
    time: "To Be Announced Soon",
    location: "Hari Nagar Sports Complex",
    icon: <Trophy className="w-8 h-8 text-yellow-500" />,
    description: "🏀🔥 Fierce Falcons Basketball Tournament is Here! 🔥🏀",
    fullDescription: "Get ready to bring the energy to the court as we present an exciting Girls 3v3 Half-Court Basketball Tournament! Form your team, showcase your skills, and compete for the win!",
    highlights: ["Boys & Girls", "Team Selection"],
    image: "/images/eventbasketball.jpg",
    category: "Traditional Sports",
    status: "ongoing",
    registrationLink: "https://forms.gle/Kin7Z7KQKCRwMDot9",
    contactPerson: {
      name: "Krrish Jain, Aryan Singh Rajawat, Nishika",
      role: "Club Head",
      phone: "+91 9871029692,+91 8130571824,+91 9650794379",
      email: ""
    },
  },
  {
    id: 103,
    title: "Basketball (Girls)",
    date: "25th February Onwards",
    time: "To Be Announced Soon",
    location: "Hari Nagar Sports Complex",
    icon: <Trophy className="w-8 h-8 text-yellow-500" />,
    description: "🏀🔥 Fierce Falcons Basketball Tournament is Here! 🔥🏀",
    fullDescription: "Get ready to bring the energy to the court as we present an exciting Girls 3v3 Half-Court Basketball Tournament! Form your team, showcase your skills, and compete for the win!",
    highlights: ["Boys & Girls", "Team Selection"],
    image: "/images/eventbasketball.jpg",
    category: "Traditional Sports",
    status: "ongoing",
    registrationLink: "https://forms.gle/22PgEmaJdwsff7wQ7",
    contactPerson: {
      name: "Krrish Jain, Aryan Singh Rajawat, Nishika",
      role: "Club Head",
      phone: "+91 9871029692,+91 8130571824,+91 9650794379",
      email: ""
    },
  },

  {
    id: 104,
    title: "Volleyball",
    date: "25th February Onwards",
    time: "To Be Announced Soon",
    location: "Guru Harikishan School",
    icon: <Trophy className="w-8 h-8 text-yellow-500" />,
    description: "🏐🔥 Fierce Falcons Volleyball Tournament is Here! 🔥🏐",
    fullDescription: "Get ready to spike, block, and rally as we bring you an exciting Volleyball Knockout Tournament! Form your team and compete for glory on the court!",
    highlights: ["Team Event", "Skill-Based Selection"],
    image: "/images/volley.avif",
    category: "Traditional Sports",
    status: "ongoing",
    registrationLink: "https://forms.gle/PAGUdNGXAzVVvWNN6",
    contactPerson: {
      name: "Pushkar Tehlan, Piyush Negi, Ankit Dubey",
      role: "Club Head",
      phone: "91 9643322672, 91 9868653366, 9315239325",
      email: ""
    },
  },

  {
    id: 105,
    title: "Badminton Doubles (Boys)",
    date: "25th February Onwards",
    time: "To Be Announced Soon",
    location: "Guru Harikishan School",
    icon: <Trophy className="w-8 h-8 text-yellow-500" />,
    description: "🏸🔥 Fierce Falcons Badminton Tournament is Here! 🔥🏸",
    fullDescription: "Get ready to smash, rally, and dominate as we bring you an exciting Badminton Doubles Tournament! Grab your partner and showcase your skills on the court!",
    highlights: ["Boys Category", "Doubles Format"],
    image: "/images/badmintonshit.jpg",
    category: "Traditional Sports",
    status: "ongoing",
    registrationLink: "https://forms.gle/1Bbbo8jUCqoAoxB79",
    contactPerson: {
      name: "Harsh Kumar & Shashank Dhyani",
      role: "Club Head",
      phone: "9896024684 & 8851512343",
      email: ""
    },
  },

  {
    id: 106,
    title: "Badminton Singles (Girls)",
    date: "25th February Onwards",
    time: "To Be Announced Soon",
    location: "Guru Harikishan School",
    icon: <Trophy className="w-8 h-8 text-yellow-500" />,
    description: "🏸🔥 Fierce Falcons Badminton Tournament is Here! 🔥🏸",
    fullDescription: "Get ready to smash, rally, and dominate as we bring you an exciting Badminton Doubles Tournament! Grab your partner and showcase your skills on the court!",
    highlights: ["Girls Category", "Singles Format"],
    image: "/images/badmintonshit.jpg",
    category: "Traditional Sports",
    status: "ongoing",
    registrationLink: "https://forms.gle/RBipgbsMDAZmpFWx9",
    contactPerson: {
      name: "Harsh Kumar & Shashank Dhyani",
      role: "Club Head",
      phone: "9896024684 & 8851512343",
      email: ""
    },
  },

  {
    id: 107,
    title: "Athletics – 100m (Boys & Girls)",
    date: "26th February Onwards",
    time: "To Be Announced Soon",
    location: "Guru Harikishan School",
    icon: <Calendar className="w-8 h-8 text-red-500" />,
    description: "🏃‍♂️🔥 Fierce Falcons 100M Dash is Here! 🔥🏃‍♀️",
    fullDescription: "Get ready to explode off the blocks and race to victory in our thrilling 100 Metre Dash! Show your speed, power, and determination on the track!",
    highlights: ["100m Sprint", "Performance Based"],
    image: "/images/athletic.jpg",
    category: "Traditional Sports",
    status: "ongoing",
    registrationLink: "https://forms.gle/xfhuUXpqtEUKQJR26",
    contactPerson: {
      name: "Abhi Rawat, Diksha Giri Basel",
      role: "Club Head",
      phone: "917982603881, 6002343611",
      email: ""
    },
  },

  {
    id: 108,
    title: "Tug of War (Coed)",
    date: "25th February Onwards",
    time: "To Be Announced Soon",
    location: "Guru Harikishan School",
    icon: <Users className="w-8 h-8 text-blue-500" />,
    description: "💪🔥 Fierce Falcons Tug of War Tournament is Here! 🔥💪",
    fullDescription: "Get ready to test your strength, teamwork, and determination as we bring you an exciting Tug of War (TOW) Tournament! Gather your squad and pull your way to victory!",
    highlights: ["Team Strength", "Boys & Girls"],
    image: "/images/eventtugofwar.jpg",
    category: "Traditional Sports",
    status: "ongoing",
    registrationLink: "https://docs.google.com/forms/d/e/1FAIpQLSe6l3E1qv2fD3KPna613syryX2URlEcV0-Q6zpQ62Ot2NjUeQ/viewform",
    contactPerson: {
      name: "Sneha Aggarwal, Riya Sehgal",
      role: "Club Head",
      phone: "+91 9315655865,+91 8178847585",
      email: ""
    },
  },
  {
      id: 10,
      title: "Intra Table Tennis",
      date: "Starting from 25th February",
      time: "to be revealed soon",
      location: "MMS Block",
      icon: <Trophy className="w-8 h-8 text-yellow-500" />,
      description: "🏓🔥 Fierce Falcons Table Tennis Tournament is Here! 🔥🏓",
      fullDescription: "Get ready for fast rallies, sharp reflexes, and exciting matches as we bring you the Table Tennis Knockout Tournament! Step up to the table and compete for glory.",
      highlights: [],
      image: "/images/tt.avif",
      category: "Traditional Sports",
      status: "ongoing",
      registrationLink: "https://docs.google.com/forms/d/1LE-K2scseV_mQr3yKtOXxJ-0D3-FEFJPJNzzRSV5cBM/viewform?edit_requested=true",
      contactPerson: {
        name: "Aditya Saraswat,Janshi",
        role: "Club Head",
        phone: "91 81305 06388,87509 63078",
        email: ""
      },
      prizes: [],
      rules: [
        "Qualifiers: 1 Set – 15 Points", "Semi-Finals: Best of 3 Sets – 11 Points Each "," Final: Best of 3 Sets – 11 Points Each"
      ],
      schedule: [
        
      ]
    },
    {
      id: 7,
      title: "Football",
      date: "23 February 2026",
      time: "To be announced soon...",
      location: " Guru Harkishan Public School (Maps link will be shared on match day)  ",
      icon: <Trophy className="w-8 h-8 text-yellow-500" />,
      description: "Intra Week 2026",
      fullDescription: "Register now for the Intra-College Football Tournament! Showcase your skills, join your college team, and compete with classmates for glory on the field. Don’t miss your chance to be part of this exciting football event — sign up today! ⚽",
      highlights: [],
      image: "/images/football.avif",
      category: "Traditional Sports",
      status: "ongoing",
      registrationLink: "https://forms.gle/sp1bpg7D7RGT2DTT9",
      contactPerson: {
        name: "Rijul Upadhaya,Paras Singh",
        role: "Club Head",
        phone: "+91 7838908363,+918810455921",
        email: ""
      },
      prizes: [],
      rules: [
        "Eligibility: Men (1st Year only) and Women (all years).",
      ],
      schedule: [
        
      ]
    },
    // {
    //   id: 8,
    //   title: "Yoga",
    //   date: "8 September 2025",
    //   time: "10:00 AM - 1:00 PM",
    //   location: "R1 MMS BLOCK ",
    //   icon: <Trophy className="w-8 h-8 text-yellow-500" />,
    //   description: "Welcome to the Yoga Registration – GTB4CEC",
    //   fullDescription: "The Fierce Falcons sports society is organizing Yoga Trials  for all boys and girls.",
    //   highlights: [],
    //   image: "/images/yoga.avif",
    //   category: "Traditional Sports",
    //   status: "ongoing",
    //   registrationLink: "https://docs.google.com/forms/d/1Dn3VEoz29Fkp_q971kPcn1-RlhuNDsIKeMq7THKLNOI/viewform?edit_requested=true",
    //   contactPerson: {
    //     name: "Bhavika  Paul,Himanshu Adhikari",
    //     role: "Club Head,Club President",
    //     phone: "+91 9999604946,918860043724",
    //     email: ""
    //   },
    //   prizes: [],
    //   rules: [
    //    " Selection will be based purely on skill and performance in the trials. Past experience  is collected only for record purposes. All players must report to the venue on time in proper attire with yoga mat (if available).",
    //   ],
    //   schedule: [
        
    //   ]
    // },
    {
      id: 9,
      title: "Tennis",
      date: "To be revealed soon",
      time: "To be revealed soon",
      location: "To be revealed soon ",
      icon: <Trophy className="w-8 h-8 text-yellow-500" />,
      description: "The Fierce Falcon is organizintg Tennis trials for girls and boys",
      fullDescription: "Welcome to the Tennis Trials Registration – GTB4CEC This form is to register for the upcoming Tennis Trials for both Boys and Girls. Please fill in the correct details to confirm your participation",
      highlights: [],
      image: "/images/tennis.jpg",
      category: "Traditional Sports",
      status: "ongoing",
      registrationLink: "",
      contactPerson: {
        name: "",
        role: "Club Head",
        phone: "",
        email: ""
      },
      prizes: [],
      rules: [
        
      ],
      schedule: [
        
      ]
    },
    
    // {
    //   id: 11,
    //   title: "Kabaddi",
    //   date: "10 September 2025",
    //   time: "2:00 PM",
    //   location: "Park Infront of College",
    //   icon: <Trophy className="w-8 h-8 text-yellow-500" />,
    //   description: "The Fierce Falcons sports society is organizing Kabadi Trials for all girls and boys!",
    //   fullDescription: "This form is to register for the upcoming Kabaddi Trials 2025. Please fill in the correct details to confirm your participation.  ",
    //   highlights: [],
    //   image: "/images/eventkabaddi.jpg",
    //   category: "Traditional Sports",
    //   status: "ongoing",
    //   registrationLink: "https://docs.google.com/forms/d/13dtjprGvPozqfxV8ZFQTyBIjLUyiNySI9oyBrev0k3c/edit",
    //   contactPerson: {
    //     name: "Gitesh Chaudhary, Sneha Agarwal",
    //     role: "Club Head",
    //     phone: "+918448560788,+91 93156 55865",
    //     email: ""
    //   },
    //   prizes: [],
    //   rules: [
    //     "Eligibility: All Year Students (Boys & Girls)",
    //    " Weight Criteria: Participants must weigh below 80–85 kg"
    //   ],
    //   schedule: [
        
    //   ]
    // },
    // {
    //   id: 13,
    //   title: "Kho-Kho",
    //   date: "6 September 2025",
    //   time: "10:30 AM onwards",
    //   location: "RKGIT College, Ghaziabad",
    //   icon: <Trophy className="w-8 h-8 text-yellow-500" />,
    //   description: "The RKGIT College is organizintg Kho-kho trials for girls and boys",
    //   fullDescription: "",
    //   highlights: [],
    //   image: "/images/kho-kho.jpg",
    //   category: "Traditional Sports",
    //   status: "ongoing",
    //   registrationLink: "",
    //   contactPerson: {
    //     name: "Himanshu Adhikari,Lakshita Bhatt,Saloni Nauriyal",
    //     role: "Club Head",
    //     phone: "918860043724,918368153056 ",
    //     email: ""
    //   },
    //   prizes: [],
    //   rules: [
    //     " Registration Fee:",
    //     "• Boys Team – ₹1500",
    //     " • Girls Team – ₹1000",
    //     " Each team must consist of 12 players only.",
    //     "✅ All players must carry their college ID cards.",
    //     "✅ Only students from the same college or college group are allowed.",
    //     "❌ Outside campus players are strictly prohibited. If found, the entire team will be disqualified immediately.",
    //    " ❌ Indisciplined teams will not be allowed to participate.",
    //     "⏰ All team members must enter through the gate together before 9:00 AM."
    //   ],
    //   schedule: [
        
    //   ]
    // },
    
    {
      id: 14,
      title: "IPU Sports Meet 2025",
      date: "To Be Revealed",
      time: "TBA",
      location: "",
      icon: <Trophy className="w-8 h-8 text-yellow-500" />,
      description: "A grand inter-university sports competition featuring over 30+ colleges competing in 15+ sporting events.",
      fullDescription: "The IPU Sports Meet 2025 is set to be the most spectacular inter-university sports competition of the year. This mega event will bring together over 30 colleges from across the IPU network, featuring more than 15 different sporting disciplines. From track and field athletics to team sports like basketball, football, and volleyball, this meet promises to showcase the finest young sporting talent in the region. The event serves as a platform for students to demonstrate their athletic prowess while fostering inter-collegiate relationships and sportsmanship.",
      highlights: ["500+ participants", "15+ sports categories", "30 participating colleges"],
      image: "/images/comingsoon.jpg",
      category: "Inter-University",
      status: "upcoming",
      contactPerson: {
        name: "",
        role: "",
        phone: "",
        email: ""
      },
      prizes: ["Overall Championship Trophy", "Individual Event Medals", "Participation Certificates"],
      rules: [
        "Only IPU affiliated colleges can participate",
        "Each college can send maximum 50 participants",
        "Age limit: 18-25 years for all participants",
        "Valid student ID and sports medical certificate required"
      ]
    },
    {
      id: 15,
      title: "Intra Sports Week 2026",
      date: "To Be Revealed...",
      time: "TBA",
      location: "GTBIT Campus",
      icon: <Users className="w-8 h-8 text-blue-500" />,
      description: "A week-long celebration of sports featuring intense competitions between departments.",
      fullDescription: "The Intra Sports Week 2026 is our annual celebration of sporting excellence within the GTBIT community. This week-long extravaganza pits different departments against each other in friendly yet competitive matches across multiple sports disciplines. It's more than just competition; it's about building camaraderie, discovering hidden talents, and creating lasting memories. The event has grown tremendously over the years, now featuring both traditional sports and newer additions like esports and adventure sports.",
      highlights: ["Inter-department rivalry", "7 days of competition", "12 sports categories"],
      image: "/images/comingsoon.jpg",
      category: "Intra-College",
      status: "upcoming",
      contactPerson: {
        name: "",
        role: "",
        phone: "",
        email: ""
      },
      prizes: ["Departmental Trophy", "Individual Championships", "Special Recognition Awards"],
      rules: [
        "Allstudents can participate",
        "Must represent your enrolled department",
        "Maximum 5 events per individual participant",
        "Attendance in classes mandatory during sports week"
      ]
    },
    {
      id: 16,
      title: "Aahvaan DTU",
      date: "April 11, 2025",
      time: "8:00 AM - 8:00 PM",
      location: "Delhi Technological University",
      icon: <Trophy className="w-8 h-8 text-yellow-500" />,
      description: "Sports competition at DTU featuring multiple disciplines and cultural integration.",
      fullDescription: "Aahvaan DTU is one of Delhi's premier inter-college sports festivals, hosted by Delhi Technological University. This annual event has gained reputation for its excellent organization, competitive spirit, and the perfect blend of sports and cultural activities. The event attracts top-tier talent from engineering colleges across North India, making it a highly competitive and prestigious tournament. Aahvaan is known for its state-of-the-art facilities, fair play, and the warm hospitality extended to all participating teams.",
      highlights: ["25+ colleges", "Multiple sports", "Cultural integration"],
      image: "/images/aahvaan.png",
      category: "Inter-College",
      status: "upcoming",
      registrationLink: "https://dtu.ac.in/aahvaan2025",
      contactPerson: {
        name: "",
        role: "",
        phone: "",
        email: ""
      },
      prizes: ["Winner Trophies for each sport", "Cash prizes up to ₹1,00,000", "Participation certificates"],
      schedule: [
        {
          day: "April 11",
          events: ["Registration", "Opening Ceremony", "Preliminary Rounds", "Cultural Evening"]
        }
      ]
    },
    {
      id: 17,
      title: "Dr. Bharat Ram Inter College Sports Meet (LSR) 2025",
      date: "March 24, 2025",
      time: "9:00 AM - 6:00 PM",
      location: "Lady Shri Ram College for Women",
      icon: <Trophy className="w-8 h-8 text-yellow-500" />,
      description: "A comprehensive inter-college sports meet hosted at Lady Shri Ram College, featuring multiple sports disciplines and cultural events.",
      fullDescription: "Named after the visionary educationist Dr. Bharat Ram, this sports meet at Lady Shri Ram College is a testament to the college's commitment to holistic education. The event combines competitive sports with cultural festivities, creating an atmosphere that celebrates both physical and artistic excellence. LSR's beautiful campus provides the perfect backdrop for this prestigious event, which has become a highlight of Delhi University's sports calendar. The meet is particularly known for promoting women's participation in sports and creating an inclusive environment for all participants.",
      highlights: ["25+ colleges", "Multiple sports", "Cultural integration"],
      image: "/images/bharatram.png",
      category: "Inter-College",
      status: "completed",
      contactPerson: {
        name: "",
        role: "",
        phone: "",
        email: ""
      },
      prizes: ["Dr. Bharat Ram Trophy", "Individual medals", "Special awards for sportsmanship"],
      rules: [
        "Open to all DU affiliated colleges",
        "Mixed gender events encouraged",
        "Focus on women's participation",
        "Cultural performance alongside sports"
      ]
    },
    {
      id: 18,
      title: "Akhilesh Das Inter Tournament 2025 (Football)",
      date: "March 5-10, 2025",
      time: "Morning & Evening Sessions",
      location: " Football Grounds",
      icon: <Medal className="w-8 h-8 text-green-500" />,
      description: "A prestigious football tournament honoring the legacy of Akhilesh Das. Teams from across the country compete for glory.",
      fullDescription: "The Akhilesh Das Inter Tournament is a prestigious football championship that honors the memory and contributions of the late Akhilesh Das, a passionate sports enthusiast and philanthropist. This tournament has grown to become one of the most anticipated football events in the region, attracting teams from across the country. Known for its high-quality matches, excellent facilities, and the spirit of fair play it promotes, the tournament serves as a platform for emerging football talent to showcase their skills on a national stage.",
      highlights: ["16 team tournament", "knockout format", "Live streaming"],
      image: "/images/akhileshdas.png",
      category: "Football",
      status: "completed",
      registrationLink: "",
      contactPerson: {
        name: "",
        role: "",
        phone: "",
        email: ""
      },
      prizes: ["Winner: ₹2,00,000", "Runner-up: ₹1,00,000", "Best Player Award", "Best Goalkeeper Award"],
      schedule: [
        {
          day: "March 9-10",
          events: ["Final Match", "Prize Distribution"]
        }
      ]
    },
    {
      id: 19,
      title: "Athleema 2025 (Kho-Kho)",
      date: "April 1-3, 2025",
      time: "8:00 AM - 7:00 PM",
      location: "Traditional Sports Complex",
      icon: <Calendar className="w-8 h-8 text-red-500" />,
      description: "A specialized tournament celebrating the traditional sport of Kho-Kho, promoting indigenous sports and cultural heritage.",
      fullDescription: "Athleema 2025 is a unique sporting event dedicated entirely to Kho-Kho, one of India's most cherished traditional sports. This tournament goes beyond mere competition; it's a cultural celebration that aims to preserve and promote indigenous sporting traditions. The event features not only competitive matches but also workshops on the history and techniques of Kho-Kho, making it an educational experience for participants and spectators alike. Athleema has become a symbol of cultural pride and sporting excellence in traditional games.",
      highlights: ["12 teams", "Traditional sports focus", "Cultural events"],
      image: "/images/athelema.png",
      category: "Traditional Sports",
      status: "completed",
      contactPerson: {
        name: "",
        role: "",
        phone: "",
        email: ""
      },
      prizes: ["Traditional Trophies", "Cultural Prizes", "Heritage Certificates"],
      schedule: [
        {
          day: "April 1",
          events: ["Opening Ceremony", "Cultural Performances", "Pool Matches"]
        },
        {
          day: "April 2",
          events: ["Semi-Finals", "Traditional Games Workshop"]
        },
        {
          day: "April 3",
          events: ["Finals", "Prize Distribution", "Cultural Evening"]
        }
      ]
    },
    {
      id: 20,
      title: "Intra Sports Week 2025",
      date: "February 15-21, 2025",
      time: "",
      location: "GTBIT Campus",
      icon: <Users className="w-8 h-8 text-blue-500" />,
      description: "Building on last year's success, this edition introduced new sports categories and saw increased participation across departments.",
      fullDescription: "The Intra Sports Week 2025 was a phenomenal success, marking a new chapter in GTBIT's sporting history. This year's edition saw unprecedented participation from all departments, with students showcasing remarkable talent across multiple disciplines. The event successfully introduced several new sports categories including badminton doubles, table tennis, and chess tournaments. The week was characterized by intense competition, excellent sportsmanship, and memorable moments that will be cherished by the GTBIT community for years to come.",
      highlights: ["5+ departments participating", "New sports categories", "Record participation"],
      image: "/images/sportweek.jpg",
      category: "Intra-College",
      status: "completed",
      contactPerson: {
        name: "",
        role: "",
        phone: "",
        email: ""
      },
      prizes: ["Department-wise Trophies", "Individual Championships", "Best Sportsperson Award"]
    },
    {
      id: 21,
      title: "IPU Sports Meet 2024",
      date: "November 10-15, 2024",
      time: "Full Day Events",
      location: "Multiple IPU Campuses",
      icon: <Trophy className="w-8 h-8 text-yellow-500" />,
      description: "The latest edition of the prestigious inter-university sports meet, featuring enhanced categories and participation from across the region.",
      fullDescription: "IPU Sports Meet 2024 was a landmark event in the university's sporting calendar, featuring the largest participation in the event's history. With over 35 colleges and 600+ participants, this edition set new standards for inter-university sports competitions. The event was notable for its excellent organization, world-class facilities, and the introduction of several new sporting categories. The meet served as a breeding ground for future sports stars, with several participants going on to represent their states and the country in national competitions.",
      highlights: ["600+ participants", "20+ sports categories", "35 participating colleges"],
      image: "/images/ipu2024.jpeg",
      category: "Inter-University",
      status: "completed",
      contactPerson: {
        name: "",
        role: "",
        phone: "",
        email: ""
      },
      prizes: ["Overall Championship", "Individual Event Medals", "Best College Award"]
    },
    {
      id: 22,
      title: "GTBIT Silver Jubilee 2024",
      date: "January 25-27, 2024",
      time: "Three Day Celebration",
      location: "GTBIT Campus",
      icon: <Star className="w-8 h-8 text-purple-500" />,
      description: "Celebrating 25 years of excellence with a spectacular sports carnival and exhibition games marking this historic occasion.",
      fullDescription: "The GTBIT Silver Jubilee celebration in 2024 was a historic milestone, commemorating 25 years of the institution's commitment to excellence in education and sports. This three-day extravaganza combined sports competitions with cultural celebrations, creating an unforgettable experience for the entire GTBIT community. The event featured exhibition matches with alumni, showcase of the college's sporting achievements over the decades, and special ceremonies honoring the institution's sporting legends. It was not just a celebration but a testament to GTBIT's enduring legacy in nurturing well-rounded individuals.",
      highlights: ["Exhibition matches", "Cultural performances", "Alumni participation"],
      image: "/images/GTBITJUBLEE.jpg",
      category: "Institution Celebration",
      status: "completed",
      contactPerson: {
        name: "",
        role: "",
        phone: "",
        email: ""
      },
      prizes: ["Commemorative Trophies", "Silver Jubilee Medals", "Legacy Awards"]
    }
  ];

  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
    // Scroll to top when modal opens
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'ongoing': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'completed': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      default: return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text mb-4">
            Events & Tournaments
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Celebrating excellence in sports through prestigious competitions and events
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((event, index) => (
            <div
              key={event.id}
              onClick={() => handleEventClick(event)}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(event.status)}`}>
                    {event.status.toUpperCase()}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {event.title}
                  </h3>
                  <div className="flex items-center text-blue-600 dark:text-blue-400 font-semibold mb-2">
                    <Calendar className="w-4 h-4 mr-2" />
                    {event.date}
                  </div>
                  {event.location && (
                    <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-2">
                      <MapPin className="w-4 h-4 mr-2" />
                      {event.location}
                    </div>
                  )}
                  <span className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full text-xs font-medium">
                    {event.category}
                  </span>
                </div>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {event.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {event.highlights.slice(0, 3).map((highlight, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <User className="w-4 h-4 mr-1" />
                    {event.contactPerson.name}
                  </div>
                  <div className="text-blue-600 dark:text-blue-400 text-sm font-medium">
                    Click for details →
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <EventModal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default Events;
