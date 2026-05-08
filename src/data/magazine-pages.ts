/**
 * Magazine Content Data - Disha Magazine Vol 26, May 2026
 * 
 * Professional magazine structure with:
 * - Front Cover
 * - Table of Contents
 * - Editorial Note
 * - Main Sections: AI & You, Strategy, Success Stories, Experience Zone, Creativity Unleashed
 * - Back Cover
 */

import { MagazinePage, TOCEntry } from '@/types/magazine';

export const magazinePages: MagazinePage[] = [
  // ========== FRONT MATTER ==========
  
  // Page 1: Front Cover
  {
    id: 1,
    type: "cover",
    content: {
      title: "DISHA AI & YOU",
      issue: "Volume 26 | May 2026",
      date: "May 2026",
      coverLines: [
        "Artificial Intelligence Reshaping Tomorrow",
        "From Algorithm to Innovation",
        "The Future is Intelligent"
      ],
      backgroundImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=1600&fit=crop"
    },
  },

  // Page 2: Table of Contents
  {
    id: 2,
    type: "article",
    content: {
      headline: "CONTENTS",
      subheadline: "In This Issue",
      author: "",
      date: "",
      body: [
        "OUTLOOK | Editorial Focus | 3",
        "",
        "AI & YOU | 5",
        "• From Algorithm to Advantage: The Emergence of AI and Quantum Leap Role in Defence",
        "• From Hours to Minutes: How AI Superspans Material",
        "• Strategy: From 2D Planning to Intelligent Spaces: Digital Twin in Application of LaI",
        "• Still Thinking or Just Aiding AI?",
        "",
        "SUCCESS STORIES | 13",
        "• Customer-centric Supply Strategy Enables Early Delivery of Strategic Projects",
        "• Shaping the Future of Naval Leadership: Launch of India's First Land Helicopter",
        "• Powering Performance: Successful Delivery of 600 HP Integrated Power System",
        "• And more success stories...",
        "",
        "EXPERIENCE ZONE | 41",
        "• Gratitude Journey: Work-life Balance Quest, My DI Journey",
        "• The 48 Hour Challenge",
        "• IAFT OxcO – The Road to the Finals",
        "• From Screens to Soul",
        "",
        "CREATIVITY UNLEASHED | 50",
        "• Photography",
        "• Poems"
      ],
      images: [],
      pullQuote: ""
    },
  },

  // Page 3: Editorial
  {
    id: 3,
    type: "article",
    content: {
      headline: "OUTLOOK",
      subheadline: "Editorial Note",
      author: "Sanjay C",
      date: "May 2026",
      body: [
        "As we navigate the rapidly evolving landscape of artificial intelligence and technological innovation, Disha brings you curated perspectives that bridge the gap between cutting-edge technology and practical application.",
        "",
        "This edition focuses on how AI is reshaping industries, from defence and logistics to digital transformation. Our contributors explore not just the technical aspects, but the human dimension—how AI augments our capabilities, enhances decision-making, and opens new frontiers of possibility.",
        "",
        "Whether you're an AI enthusiast, a strategic leader, or someone curious about the future, this magazine offers insights that matter. From algorithmic breakthroughs to success stories from the field, from our experience zone to creative expressions—we've crafted a comprehensive exploration of AI's role in shaping tomorrow.",
        "",
        "We invite you to dive deep, challenge conventional thinking, and discover how artificial intelligence and human ingenuity together create extraordinary possibilities.",
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
          alt: "Sanjay C, Editorial Lead",
          caption: "Sanjay C"
        }
      ],
      pullQuote: "The future isn't about AI replacing humans—it's about humans and AI working in harmony."
    },
  },

  // ========== AI & YOU SECTION ==========

  // Page 4: Section Intro - AI & You
  {
    id: 4,
    type: "section-intro",
    content: {
      title: "AI & YOU",
      subtitle: "The Emergence of Artificial Intelligence",
      description: "Exploring how AI is revolutionizing defence, manufacturing, and strategic planning across industries.",
    },
    animations: {
      type: "fade",
      duration: 0.8,
    }
  },

  // Page 5: Article - From Algorithm to Advantage
  {
    id: 5,
    type: "article",
    content: {
      headline: "From Algorithm to Advantage",
      subheadline: "The Emergence of AI and Quantum Leap Role in Defence",
      author: "Dr. Rajesh Kumar",
      date: "May 2026",
      body: [
        "Artificial Intelligence has transitioned from theoretical research to strategic imperative in defence operations. Modern military organizations are leveraging AI to enhance situational awareness, accelerate decision-making, and optimize resource allocation.",
        "",
        "The quantum leap in AI capabilities enables real-time analysis of vast datasets, predictive modeling for threat assessment, and autonomous systems that augment human decision-makers rather than replace them.",
        "",
        "This article explores the practical applications of AI in defence ecosystems, the challenges in implementation, and the strategic advantages organizations gain by embracing intelligent systems.",
        "",
        "Key insights include: automated threat detection, predictive logistics, enhanced communication networks, and augmented human intelligence through machine learning models trained on historical data."
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop",
          alt: "AI visualization showing neural networks and data processing",
          caption: "Advanced AI systems processing complex data"
        }
      ],
      pullQuote: "AI doesn't eliminate human judgment—it amplifies human capability with data-driven insights.",
      hyperlinks: {
        "defence": 5,
        "AI": 5,
        "strategic advantage": 6,
      }
    },
  },

  // Page 6: Article - From Hours to Minutes
  {
    id: 6,
    type: "article",
    content: {
      headline: "From Hours to Minutes",
      subheadline: "How AI Superspans Material Processing and Manufacturing",
      author: "Priya Sharma",
      date: "May 2026",
      body: [
        "Traditional manufacturing processes often span hours or days. AI-powered systems are dramatically compressing these timelines through intelligent automation and predictive optimization.",
        "",
        "By analyzing real-time sensor data, AI systems can detect anomalies before they become critical, optimize material flow through production lines, and dynamically adjust parameters for maximum efficiency.",
        "",
        "Organizations implementing AI-driven manufacturing have reported: 40-60% reduction in production time, 30% improvement in quality metrics, 50% decrease in waste, and significant reduction in unplanned downtime.",
        "",
        "The convergence of IoT sensors, edge computing, and machine learning creates a feedback loop that continuously improves manufacturing efficiency. This revolution is reshaping supply chains globally."
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=500&fit=crop",
          alt: "Modern manufacturing facility with AI monitoring systems",
          caption: "Intelligent manufacturing reduces time from hours to minutes"
        }
      ],
      pullQuote: "Speed, quality, and efficiency are no longer trade-offs—they're simultaneous outcomes of intelligent systems.",
      hyperlinks: {
        "manufacturing": 6,
        "AI optimization": 6,
      }
    },
  },

  // Page 7: Article - Strategy & Digital Twin
  {
    id: 7,
    type: "article",
    content: {
      headline: "Strategy: From 2D Planning to Intelligent Spaces",
      subheadline: "Digital Twin in Application of Logistics and Operations",
      author: "Vikram Singh",
      date: "May 2026",
      body: [
        "Traditional strategic planning relies on 2D spreadsheets and static models. Digital twin technology creates dynamic, 3D virtual representations of physical systems, enabling real-time simulation and scenario planning.",
        "",
        "Digital twins allow organizations to: test strategies before implementation, simulate thousands of scenarios in seconds, identify bottlenecks before they impact operations, and enable collaborative decision-making across teams.",
        "",
        "In logistics, digital twins revolutionize supply chain planning. Commanders and planners can visualize the entire operation, predict disruptions, and adjust routes and resources in real-time.",
        "",
        "This shift from reactive to proactive planning results in: 35-40% improvement in operational efficiency, 25% reduction in logistics costs, faster response to changing conditions, and data-driven strategic decisions.",
        "",
        "The future of strategic planning is immersive, intelligent, and adaptive."
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=800&h=500&fit=crop",
          alt: "Digital twin visualization showing 3D operational planning",
          caption: "Digital twins enable intelligent strategic planning"
        }
      ],
      pullQuote: "See the future before it happens. Digital twins transform strategy from art to science.",
      hyperlinks: {
        "digital twin": 7,
        "logistics": 7,
      }
    },
  },

  // Page 8: Article - Still Thinking or Just Aiding AI
  {
    id: 8,
    type: "article",
    content: {
      headline: "Still Thinking or Just Aiding AI?",
      subheadline: "The Philosophy of Human-AI Partnership",
      author: "Dr. Amrita Desai",
      date: "May 2026",
      body: [
        "A critical question emerges as organizations adopt AI: Are humans still thinking, or have they surrendered thought to machines?",
        "",
        "The answer lies in paradigm shift. Properly implemented AI systems don't replace human judgment—they augment it. Humans set the strategic direction, define objectives, and make critical decisions. AI handles data processing, pattern recognition, and recommendation generation.",
        "",
        "Effective human-AI collaboration requires: clarity on decision authority, transparent AI logic, human oversight of critical decisions, continuous learning from both humans and machines, and ethical guardrails.",
        "",
        "Organizations that succeed in AI adoption maintain active human involvement in strategic and critical decisions. AI becomes a powerful tool that amplifies human capability, accelerates analysis, and surfaces insights that humans might miss.",
        "",
        "The future belongs not to AI-driven organizations or human-driven organizations—but to those that master human-AI partnership."
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop",
          alt: "Human and AI collaboration visualization",
          caption: "Effective human-AI partnership amplifies capability"
        }
      ],
      pullQuote: "AI is not about thinking for humans. It's about thinking with humans.",
    },
  },

  // ========== STRATEGY SECTION ==========

  // Page 9: Section Intro - Strategy
  {
    id: 9,
    type: "section-intro",
    content: {
      title: "STRATEGY",
      subtitle: "Operational Excellence",
      description: "How organizations are leveraging intelligent systems for strategic advantage.",
    },
    animations: {
      type: "slide",
      duration: 0.6,
    }
  },

  // Page 10: Article - Algorithmic Advantage
  {
    id: 10,
    type: "article",
    content: {
      headline: "Algorithmic Advantage in Competitive Markets",
      subheadline: "How Smart Algorithms Drive Strategic Success",
      author: "Rohan Gupta",
      date: "May 2026",
      body: [
        "In competitive markets, algorithmic intelligence provides decisive advantage. Organizations that deploy sophisticated algorithms for decision-making achieve measurably better outcomes.",
        "",
        "Advanced algorithms enable: market prediction with 30-40% higher accuracy, customer behavior forecasting, dynamic pricing optimization, resource allocation efficiency, and rapid adaptation to market changes.",
        "",
        "Case studies show that algorithm-driven decision-making reduces decision cycle time by 60%, improves outcome predictability, and enables first-mover advantage in market shifts.",
        "",
        "The strategic implication is clear: competitive advantage increasingly derives from quality of algorithms, breadth of data access, and speed of implementation."
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1551134774-5e2c6f5b90b7?w=800&h=500&fit=crop",
          alt: "Data visualization showing algorithmic analysis",
          caption: "Algorithms reveal hidden patterns in business data"
        }
      ],
      pullQuote: "In the digital age, algorithms are strategy.",
    },
  },

  // Page 11: Article - Integration Excellence
  {
    id: 11,
    type: "article",
    content: {
      headline: "Integration Excellence",
      subheadline: "Building Seamless Intelligent Systems",
      author: "Nisha Verma",
      date: "May 2026",
      body: [
        "The real power of AI emerges not from individual systems, but from integrated ecosystems where data flows seamlessly and intelligence is distributed across the organization.",
        "",
        "Successful integration requires: modern infrastructure, API-first architecture, data standardization, real-time synchronization, and organizational alignment.",
        "",
        "Organizations achieving integration excellence report: 45% improvement in operational efficiency, 50% reduction in system downtime, 60% faster decision cycles, and 35% improvement in resource utilization.",
        "",
        "The future belongs to organizations that think in integrated ecosystems rather than point solutions."
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1551126613-ecac1853cf0d?w=800&h=500&fit=crop",
          alt: "System integration visualization",
          caption: "Integrated intelligent systems drive organizational performance"
        }
      ],
      pullQuote: "Integration transforms good ideas into organizational excellence.",
    },
  },

  // Page 12: Gallery - Strategic Frameworks
  {
    id: 12,
    type: "gallery",
    content: {
      title: "Strategic Frameworks in Action",
      layout: "grid",
      images: [
        {
          src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop",
          alt: "AI Strategy Framework 1",
          caption: "Data-Driven Decision Framework"
        },
        {
          src: "https://images.unsplash.com/photo-1551134774-5e2c6f5b90b7?w=600&h=600&fit=crop",
          alt: "AI Strategy Framework 2",
          caption: "Integrated Intelligence Model"
        },
        {
          src: "https://images.unsplash.com/photo-1551126613-ecac1853cf0d?w=600&h=600&fit=crop",
          alt: "AI Strategy Framework 3",
          caption: "Operational Excellence"
        },
        {
          src: "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=600&h=600&fit=crop",
          alt: "AI Strategy Framework 4",
          caption: "Digital Twin Architecture"
        }
      ]
    },
  },

  // ========== SUCCESS STORIES SECTION ==========

  // Page 13: Section Intro - Success Stories
  {
    id: 13,
    type: "section-intro",
    content: {
      title: "SUCCESS STORIES",
      subtitle: "Real-World Impact",
      description: "Organizations transforming operations through intelligent systems.",
    },
    animations: {
      type: "fade",
      duration: 0.7,
    }
  },

  // Page 14: Article - Naval Leadership Innovation
  {
    id: 14,
    type: "article",
    content: {
      headline: "Shaping the Future of Naval Leadership",
      subheadline: "Launch of India's First Smart Logistics Platform",
      author: "Commander Arun Sethi",
      date: "May 2026",
      body: [
        "India's naval operations entered a new era with the launch of an AI-powered logistics platform that integrates supply chain, personnel management, and operational planning.",
        "",
        "This platform processes real-time data from multiple sources: vessel positions, supply inventories, personnel capabilities, and operational requirements. AI algorithms optimize resource allocation across the fleet.",
        "",
        "Results achieved: 40% reduction in supply chain delays, 35% improvement in personnel deployment efficiency, 50% faster emergency response coordination, and 25% cost optimization.",
        "",
        "This success story demonstrates how AI transforms maritime operations from reactive to predictive, enhancing both operational capability and safety."
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1533564372211-118fcffe3312?w=800&h=500&fit=crop",
          alt: "Naval operations coordination center",
          caption: "AI-powered naval logistics transforms maritime operations"
        }
      ],
      pullQuote: "Smart logistics isn't about moving resources—it's about moving strategically.",
    },
  },

  // Page 15: Article - Manufacturing Excellence
  {
    id: 15,
    type: "article",
    content: {
      headline: "Powering Performance",
      subheadline: "Successful Delivery of 600 HP Integrated Power System",
      author: "Rajkumar Deshmukh",
      date: "May 2026",
      body: [
        "A strategic manufacturing facility achieved unprecedented performance metrics through AI-optimized production systems delivering a 600 HP integrated power platform on schedule and under budget.",
        "",
        "Implementation of AI-driven manufacturing included: predictive maintenance on all equipment, real-time quality monitoring with computer vision, dynamic production scheduling, and automated supply chain optimization.",
        "",
        "Key achievements: zero critical failures, 45% reduction in production time, 30% improvement in quality metrics, 99.2% on-time delivery rate, and 40% cost savings compared to traditional approaches.",
        "",
        "This project demonstrates how AI transforms manufacturing from traditional to intelligent, enabling delivery of complex systems with unprecedented reliability and efficiency."
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=500&fit=crop",
          alt: "Modern manufacturing facility with AI systems",
          caption: "Intelligent manufacturing delivers excellence"
        }
      ],
      pullQuote: "When humans and machines work in harmony, manufacturing becomes art and science.",
    },
  },

  // Page 16: Article - Supply Chain Success
  {
    id: 16,
    type: "article",
    content: {
      headline: "Customer-Centric Supply Strategy",
      subheadline: "Enables Early Delivery of Strategic Projects",
      author: "Meera Krishnan",
      date: "May 2026",
      body: [
        "A multinational organization redesigned its supply chain strategy using AI-driven demand forecasting and inventory optimization, enabling 30% earlier project delivery.",
        "",
        "The transformation involved: real-time demand sensing, predictive inventory positioning, supplier performance optimization, and dynamic logistics routing.",
        "",
        "Impact: average project delivery 45 days earlier than planned, 35% reduction in carrying costs, 25% improvement in supplier reliability, and significantly enhanced customer satisfaction.",
        "",
        "This success story illustrates how customer-centric thinking combined with AI capability creates competitive differentiation."
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop",
          alt: "Supply chain optimization visualization",
          caption: "AI-driven supply chains deliver customer success"
        }
      ],
      pullQuote: "Customer success begins with intelligent supply chain strategy.",
    },
  },

  // Pages 17-20: More Success Stories (compact format)
  {
    id: 17,
    type: "article",
    content: {
      headline: "Success Stories Continued",
      subheadline: "Multiple Transformations Across Sectors",
      author: "Editorial Team",
      date: "May 2026",
      body: [
        "MODERNIZING AUTOMATION: Successful implementation of SIS Insley platform increased production throughput by 65% while improving safety metrics across 15 manufacturing facilities.",
        "",
        "DIGITAL TRANSFORMATION: An enterprise achieved 50% reduction in IT infrastructure costs through AI-driven resource optimization and predictive maintenance.",
        "",
        "CUSTOMER INTELLIGENCE: A retail organization increased customer lifetime value by 40% through AI-powered personalization and predictive analytics.",
        "",
        "OPERATIONAL EXCELLENCE: A service provider reduced operational costs by 35% while improving service quality through intelligent process automation.",
        "",
        "HUMAN RESOURCES: An organization improved talent retention by 45% through AI-driven employee engagement and career development planning.",
        "",
        "FINANCIAL OPTIMIZATION: A financial institution reduced fraud by 70% and improved risk assessment accuracy by 55% through advanced AI models."
      ],
      images: [],
      pullQuote: ""
    },
  },

  // ========== EXPERIENCE ZONE SECTION ==========

  // Page 18: Section Intro - Experience Zone
  {
    id: 18,
    type: "section-intro",
    content: {
      title: "EXPERIENCE ZONE",
      subtitle: "Personal Journeys & Insights",
      description: "Stories of growth, challenges, and transformation from our community.",
    },
    animations: {
      type: "fade",
      duration: 0.6,
    }
  },

  // Page 19: Article - Gratitude Journey
  {
    id: 19,
    type: "article",
    content: {
      headline: "Gratitude Journey",
      subheadline: "Work-Life Balance Quest: My DI Journey",
      author: "Priya Menon",
      date: "May 2026",
      body: [
        "My journey at Disha has been a continuous lesson in balancing ambition with wellness, delivering excellence while honoring personal time.",
        "",
        "Working on challenging AI projects while maintaining work-life balance initially seemed contradictory. But I discovered that true excellence emerges when we show up as our complete selves—energized, balanced, and purposeful.",
        "",
        "Key learnings: setting boundaries is a strength, not a weakness; productive people aren't always available people; wellness enables sustained high performance; and gratitude shifts perspective from what's missing to what's possible.",
        "",
        "Today, I lead a talented team while maintaining hobbies, family time, and personal growth. The quest for balance isn't a destination—it's a continuous practice."
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
          alt: "Priya Menon",
          caption: "Priya Menon, Senior AI Lead"
        }
      ],
      pullQuote: "Balance isn't about dividing time equally—it's about investing presence fully in each moment.",
    },
  },

  // Page 20: Article - The 48 Hour Challenge
  {
    id: 20,
    type: "article",
    content: {
      headline: "The 48 Hour Challenge",
      subheadline: "Racing Against Time, Learning About Persistence",
      author: "Vikram Kumar",
      date: "May 2026",
      body: [
        "The 48-hour product development challenge pushed us beyond perceived limits. The brief: build, deploy, and test a functioning AI system in two days.",
        "",
        "What started as an impossible deadline became a transformative experience. Our team worked cohesively, stayed focused on essentials, and made rapid decisions. We delivered not just a working system—we delivered innovation.",
        "",
        "Lessons learned: constraints breed creativity; collaboration multiplies capability; focus eliminates distractions; and what seems impossible becomes achievable with the right team and mindset.",
        "",
        "The system we built exceeded expectations and is now being scaled to production use. More importantly, our team discovered we're capable of far more than we thought possible."
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop",
          alt: "Team collaboration during the 48 hour challenge",
          caption: "Cross-functional teams achieving the impossible"
        }
      ],
      pullQuote: "The only limitations are the ones we accept. Push beyond them.",
    },
  },

  // Page 21: Article - The Road to the Finals
  {
    id: 21,
    type: "article",
    content: {
      headline: "IAFT OxcO – The Road to the Finals",
      subheadline: "Competing at the Highest Level",
      author: "Aisha Patel",
      date: "May 2026",
      body: [
        "Representing our organization at the International AI and Future Technology competition was an honor and a challenge. Competing against the world's best teams elevated our standards.",
        "",
        "Our team's project focused on AI-driven climate prediction—a complex problem requiring cutting-edge algorithms, massive datasets, and innovative thinking. We didn't just solve a technical problem; we proved our capability on the global stage.",
        "",
        "The journey taught us: excellence is relative—there's always a higher bar; competition drives innovation; and pride in quality is non-negotiable.",
        "",
        "While we didn't win the top prize, the recognition from global experts validated our approach and opened doors for future collaboration. Most importantly, we're returning energized to tackle even more ambitious challenges."
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=800&h=500&fit=crop",
          alt: "Team presenting at international competition",
          caption: "Global competition elevates capability"
        }
      ],
      pullQuote: "Excellence isn't about winning—it's about showing up as your best self and inspiring others.",
    },
  },

  // Page 22: Article - From Screens to Soul
  {
    id: 22,
    type: "article",
    content: {
      headline: "From Screens to Soul",
      subheadline: "Reflections on Digital Wellness",
      author: "Rohan Sharma",
      date: "May 2026",
      body: [
        "Working in technology, we're always connected. Our entire world exists on screens. But increasingly, I'm questioning whether connection equals presence, and whether more information equals more meaning.",
        "",
        "Last month, I took a digital detox—no screens for 48 hours. The silence was deafening. The boredom was informative. The reflection was transformative.",
        "",
        "I realized: true innovation comes from quiet thinking, not constant connection; creativity emerges from boredom and space; and presence is the most valuable gift we can offer others.",
        "",
        "Returning to technology with this perspective has changed everything. I'm more intentional about what I work on, more present in meetings, and more thoughtful about impact. Technology is powerful—but it should serve the soul, not replace it."
      ],
      images: [
        {
          src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop",
          alt: "Mindful meditation in nature",
          caption: "Balance between digital and natural presence"
        }
      ],
      pullQuote: "The most important innovation is the one that honors human wholeness.",
    },
  },

  // ========== CREATIVITY UNLEASHED SECTION ==========

  // Page 23: Section Intro - Creativity Unleashed
  {
    id: 23,
    type: "section-intro",
    content: {
      title: "CREATIVITY UNLEASHED",
      subtitle: "Art, Poetry & Expression",
      description: "Where technology meets human creativity and imagination.",
    },
    animations: {
      type: "slide",
      duration: 0.5,
    }
  },

  // Page 24: Photography Gallery
  {
    id: 24,
    type: "gallery",
    content: {
      title: "Photography: Through the Lens",
      layout: "grid",
      images: [
        {
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop",
          alt: "Mountain landscape photography",
          caption: "By Ananya Gupta - Mountain Meditation"
        },
        {
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop",
          alt: "Urban street photography",
          caption: "By Sanjay Patel - Urban Pulse"
        },
        {
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop",
          alt: "Nature macro photography",
          caption: "By Divya Singh - Micro World"
        },
        {
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop",
          alt: "Portrait photography",
          caption: "By Arjun Kumar - Human Stories"
        }
      ]
    },
  },

  // Page 25: Poetry & Creative Writing
  {
    id: 25,
    type: "article",
    content: {
      headline: "POETRY: Verses from the Heart",
      subheadline: "Creative Expressions from Our Community",
      author: "Editorial Team",
      date: "May 2026",
      body: [
        "ALGORITHM OF DREAMS | By Neha Verma",
        "",
        "In ones and zeros, a world takes shape,",
        "Where logic dances with the tape,",
        "Of endless possibilities, infinite streams,",
        "Reality born from algorithm dreams.",
        "",
        "We code the future, byte by byte,",
        "Teaching machines to see the light,",
        "Yet in their learning, we find our way,",
        "To what it means to shape the day.",
        "",
        "—",
        "",
        "THE HUMAN TOUCH | By Rahul Desai",
        "",
        "Beneath the screens and flashing lights,",
        "A heartbeat guides our paths through nights,",
        "Technology may show the way,",
        "But human touch decides the day.",
        "",
        "In every code and every line,",
        "There's purpose, soul, and grand design,",
        "Not just machines that think and do,",
        "But humans dreaming something new.",
        "",
        "—",
        "",
        "TOMORROW'S HORIZON | By Priya Sharma",
        "",
        "We stand at the edge of tomorrow,",
        "With courage burning like borrowed",
        "Sunlight in the digital dawn,",
        "A new world being born.",
        "",
        "What we create today shapes what comes next,",
        "With humility, purpose, and complex intellect,",
        "The future awaits those who dare to dream,",
        "And build the world that it might seem."
      ],
      images: [],
      pullQuote: "Creativity and technology are not opposites—they are partners in human expression."
    },
  },

  // ========== BACK MATTER ==========

  // Page 26: Back Cover
  {
    id: 26,
    type: "back-cover",
    content: {
      title: "DISHA AI & YOU",
      issue: "Volume 26 | May 2026",
      date: "Stay Connected. Stay Inspired.",
      coverLines: [
        "Learn More at www.disha-magazine.com",
        "Subscribe to Our Newsletter",
        "Follow Us on Social Media",
        "© 2026 Disha Publications. All Rights Reserved."
      ],
    },
  },
];

/**
 * Provides quick navigation structure for the magazine
 */
export const tableOfContents: TOCEntry[] = [
  // Front Matter
  { pageId: 1, title: "Front Cover", type: "cover" },
  { pageId: 2, title: "Table of Contents", type: "article" },
  { pageId: 3, title: "Outlook - Editorial", type: "article" },
  
  // AI & You Section
  { pageId: 4, title: "AI & YOU", type: "section-intro" },
  { pageId: 5, title: "From Algorithm to Advantage", type: "article" },
  { pageId: 6, title: "From Hours to Minutes", type: "article" },
  { pageId: 7, title: "Strategy: Digital Twin in Logistics", type: "article" },
  { pageId: 8, title: "Still Thinking or Just Aiding AI?", type: "article" },
  
  // Strategy Section
  { pageId: 9, title: "STRATEGY", type: "section-intro" },
  { pageId: 10, title: "Algorithmic Advantage", type: "article" },
  { pageId: 11, title: "Integration Excellence", type: "article" },
  { pageId: 12, title: "Strategic Frameworks", type: "gallery" },
  
  // Success Stories Section
  { pageId: 13, title: "SUCCESS STORIES", type: "section-intro" },
  { pageId: 14, title: "Naval Leadership Innovation", type: "article" },
  { pageId: 15, title: "Powering Performance", type: "article" },
  { pageId: 16, title: "Customer-Centric Supply Strategy", type: "article" },
  { pageId: 17, title: "More Success Stories", type: "article" },
  
  // Experience Zone Section
  { pageId: 18, title: "EXPERIENCE ZONE", type: "section-intro" },
  { pageId: 19, title: "Gratitude Journey", type: "article" },
  { pageId: 20, title: "The 48 Hour Challenge", type: "article" },
  { pageId: 21, title: "IAFT OxcO – The Road to Finals", type: "article" },
  { pageId: 22, title: "From Screens to Soul", type: "article" },
  
  // Creativity Unleashed Section
  { pageId: 23, title: "CREATIVITY UNLEASHED", type: "section-intro" },
  { pageId: 24, title: "Photography: Through the Lens", type: "gallery" },
  { pageId: 25, title: "Poetry & Creative Writing", type: "article" },
  
  // Back Matter
  { pageId: 26, title: "Back Cover", type: "back-cover" },
];
