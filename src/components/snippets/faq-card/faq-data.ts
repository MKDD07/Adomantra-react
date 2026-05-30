export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCategory {
  heading: string;
  subheading: string;
  description: string;
  faqs: FaqItem[];
}

// Map each page name to its specific array of questions or categories
export const allPageFaqs: Record<string, FaqItem[] | FaqCategory[]> = {
  home: [
    {
      question: "What is Adomantra and what digital marketing services does it offer?",
      answer: "Adomantra is an ISO 9001:2015 certified digital advertising agency founded in 2012. It offers end-to-end services including programmatic advertising, PPC, SEO, social media marketing, content marketing, CTV advertising, video advertising, WhatsApp marketing, influencer marketing, rich media, online reputation management, and website & app development."
    },
    {
      question: "Which industries does Adomantra serve in India and globally?",
      answer: "Adomantra works across healthcare, automobile, real estate, travel & hospitality, FMCG & FMCD, education, e-commerce, banking & financial services, IT, and security services. Its client roster includes global brands such as Microsoft, Honda, Hilton, Emirates, Garnier, and Punjab National Bank."
    },
    {
      question: "Is Adomantra an award-winning or certified digital agency?",
      answer: "Yes. Adomantra holds ISO 9001:2015 certification and has received multiple industry recognitions. The agency has also been empanelled by the National e-Governance Division (NeGD) of the Government of India as an official digital media agency."
    },
    {
      question: "What makes Adomantra different from other digital marketing agencies in India?",
      answer: "Adomantra combines data-driven strategy with creative brand building, supported by official partnerships with Google Ads, Google DV360, Facebook, Amazon Ads, Hotstar, JIO, Zee5, Truecaller, Swiggy, and Uber. Its full-funnel approach spans awareness to conversion across all digital channels."
    },
    {
      question: "How do I get started with Adomantra for my business?",
      answer: "You can request a free digital audit directly on the Adomantra website. The team evaluates your current online presence, campaign performance, and goals before recommending a tailored strategy. You can also reach out via the Contact Us page or by submitting a requirement form with your monthly budget."
    },
    {
      question: "What is programmatic advertising in India and how does Adomantra use it?",
      answer: "Programmatic advertising is the automated buying and selling of online ad space using algorithms and real-time bidding (RTB). Adomantra leverages DSPs and DMPs to reach over 1.5 billion audiences across 2,500+ targeting combinations, ensuring ads are served to the right person at the right time across display, mobile, native, CTV, and video formats."
    },
    {
      question: "What is Performance Marketing?",
      answer: "It is a results-driven strategy where you only pay when specific actions—such as clicks, leads, or sales—are completed."
    }
  ],

  FAQSPage: [
    {
      heading: "Adomantra Corporate Identity",
      subheading: "Who We Are",
      description: "Foundational details about the company, leadership, and our 14-year legacy.",
      faqs: [
        {
          question: "When was Adomantra established?",
          answer: "Adomantra was founded in 2012 and has spent over 14 years pioneering the digital advertising landscape in India and globally."
        },
        {
          question: "Is Adomantra an ISO-certified agency?",
          answer: "Yes, we are a leading ISO 9001:2015 certified digital media company, adhering to the highest global standards for quality and process."
        },
        {
          question: "Who is the founder of Adomantra?",
          answer: "The company was founded by Dr. Vikas Katoch, a visionary leader who also spearheads ventures like Adotrip and Adopremium."
        },
        {
          question: "Where is Adomantra headquartered?",
          answer: "Our main head office is located in New Delhi (Rama Road Industrial Area), with a significant operational presence in Mumbai."
        },
        {
          question: "What is the meaning behind 'Reaching the Unimaginable'?",
          answer: "It is our brand philosophy—turning bold, unconventional ideas into measurable results that push the boundaries of traditional marketing."
        },
        {
          question: "What is Adomantra's commitment to social impact?",
          answer: "We build purpose-driven campaigns for our clients that focus on critical issues like sustainability, inclusivity, and equality."
        },
        {
          question: "Does Adomantra offer performance guarantees?",
          answer: "We are one of the few agencies to offer a unique cash-back option if pre-defined campaign objectives and digital milestones are not met."
        },
        {
          question: "How many publishers are in the Adomantra network?",
          answer: "We converge more than 6,500+ premium global publishers to ensure high-quality ad placements for every campaign."
        }
      ]
    },
    {
      heading: "Programmatic & CTV Excellence",
      subheading: "Automated Advertising & Smart TV Solutions",
      description: "Technical insights into our automated bidding and television solutions.",
      faqs: [
        {
          question: "What is Adomantra’s scale in programmatic advertising?",
          answer: "We reach over 1.5 billion audiences globally and serve more than 10 billion monthly impressions across display and video."
        },
        {
          question: "How does Adomantra handle CTV (Connected TV)?",
          answer: "We specialize in 'Attention-Based Buying' on Smart TVs and OTT platforms, achieving view-through rates (VTR) that consistently exceed 90%."
        },
        {
          question: "What targeting combinations are available?",
          answer: "Our platform offers over 2,500 distinct targeting combinations, including demographic, contextual, behavioral, and hyper-local data."
        },
        {
          question: "How do you ensure brand safety in programmatic buying?",
          answer: "We utilize industry-leading verification tools like DoubleVerify and IAS to protect against fraud and ensure ads appear in safe environments."
        },
        {
          question: "What is Rich Media Innovation at Adomantra?",
          answer: "We create interactive ad formats—like 3D cubes and gamified banners—that capture up to 15x more attention than standard display ads."
        },
        {
          question: "Do you support In-Game advertising?",
          answer: "Yes, our programmatic ecosystem extends to immersive in-game ads and native formats that blend seamlessly with user content."
        },
        {
          question: "How does real-time bidding (RTB) work here?",
          answer: "Our technology uses AI to analyze audience data in microseconds, placing your ad in front of the right user at the exact moment of intent."
        },
        {
          question: "What is Dynamic Creative Optimization (DCO)?",
          answer: "DCO allows us to automatically serve different ad versions (images/copy) to different users in real-time based on their specific profile."
        }
      ]
    },
    {
      heading: "Industry Specializations",
      subheading: "Vertical-Specific Expertise",
      description: "Tailored digital strategies designed for Automotive, FMCG, and Healthcare markets.",
      faqs: [
        {
          question: "What is Adomantra’s experience in the Automotive sector?",
          answer: "Automotive brands make up 42% of our portfolio; we specialize in high-intent lead generation and showroom-visit driving campaigns."
        },
        {
          question: "How do you support FMCG and FMCD brands?",
          answer: "We focus on mass-reach video campaigns and 'omnichannel' strategies that link online digital ads to in-store purchase intent."
        },
        {
          question: "What solutions do you offer for Healthcare and Hospitals?",
          answer: "We provide HIPAA-compliant digital strategies, focused on patient trust, localized SEO, and online reputation management for medical groups."
        },
        {
          question: "Do you work with Real Estate developers?",
          answer: "Yes, we have extensive case studies in Real Estate, using hyper-local targeting and virtual tour ads to drive high-quality property inquiries."
        },
        {
          question: "How can you help Education and EdTech brands?",
          answer: "We build full-funnel student recruitment strategies, optimizing for 'Near Me' search and lead-nurturing through WhatsApp automation."
        },
        {
          question: "Do you handle campaigns for startups?",
          answer: "Absolutely. We scale with you, offering agile digital footprints that allow startups to compete with established enterprises."
        },
        {
          question: "What is your approach to Telecom marketing?",
          answer: "We have worked with the country's top telecom operators to manage massive subscriber acquisition and brand awareness campaigns."
        },
        {
          question: "Can you manage regional language campaigns?",
          answer: "Yes, we execute multi-lingual campaigns to reach diverse audiences across India's tier-2 and tier-3 cities effectively."
        }
      ]
    },
    {
      heading: "Modern Search & Social Growth",
      subheading: "The Next Generation of Visibility",
      description: "Adapting to the future of SEO, AI search ecosystem, and social platforms.",
      faqs: [
        {
          question: "What is GEO (Generative Engine Optimization)?",
          answer: "In 2026, we optimize your brand to be recommended by AI models like Gemini and ChatGPT, moving beyond traditional search engine rankings."
        },
        {
          question: "How do you handle Online Reputation Management (ORM)?",
          answer: "We proactively monitor digital sentiment and deploy content strategies to neutralize negative feedback and highlight brand wins."
        },
        {
          question: "Do you provide Influencer Marketing services?",
          answer: "Yes, we manage end-to-end influencer collaborations, selecting creators whose audience alignment matches your brand values perfectly."
        },
        {
          question: "What is your approach to Short-Form Video?",
          answer: "We prioritize vertical, snackable video content for Reels, Shorts, and TikTok to maximize mobile engagement and viral potential."
        },
        {
          question: "How do you optimize for Voice Search?",
          answer: "We structure content to answer natural language 'question-based' queries, ensuring your brand is the top result for smart assistants."
        },
        {
          question: "Do you offer WhatsApp Marketing solutions?",
          answer: "Yes, we provide automated WhatsApp Business API integrations for real-time lead nurturing and customer support."
        },
        {
          question: "What is 'Intent-Led' Video Advertising?",
          answer: "Instead of just chasing impressions, we serve video ads based on what the user is actively searching for or interested in at that moment."
        },
        {
          question: "How often are SEO strategies updated?",
          answer: "We monitor algorithm shifts daily, adapting our 'White Hat' techniques to ensure your rankings remain stable and dominant."
        }
      ]
    },
    {
      heading: "Performance & Data Analytics",
      subheading: "Data-Driven ROI",
      description: "How we track, measure, and optimize your complete marketing performance.",
      faqs: [
        {
          question: "What metrics do you use to measure success?",
          answer: "We track full-funnel KPIs including CPA (Cost Per Acquisition), ROAS (Return on Ad Spend), and high-value conversion rates."
        },
        {
          question: "Do you provide real-time reporting dashboards?",
          answer: "Yes, clients get access to live data visualization tools that show exactly where every rupee of their budget is being spent."
        },
        {
          question: "How do you handle 'Zero-Click' visibility?",
          answer: "We optimize for 'Featured Snippets' so that users get value from your brand directly on the search results page, increasing brand authority."
        },
        {
          question: "What is your process for A/B testing?",
          answer: "We run constant experiments on ad copy, landing pages, and creative elements to double-down on what works and cut what doesn't."
        },
        {
          question: "How do you manage first-party data?",
          answer: "We help brands build and leverage their own databases (emails/phone numbers) to bypass the limitations of a 'cookie-less' world."
        },
        {
          question: "What analytical tools does Adomantra use?",
          answer: "We integrate GA4, GTM, and proprietary business intelligence tools to give a 360-degree view of the customer journey."
        },
        {
          question: "Can you track offline conversions from digital ads?",
          answer: "Yes, using advanced attribution models, we can link digital ad exposure to physical store visits and offline sales."
        },
        {
          question: "What is the 'Pre-Campaign Audit'?",
          answer: "Before spending a dime, we perform a deep-dive audit of your digital presence to identify gaps and set realistic growth benchmarks."
        }
      ]
    },
    {
      heading: "Web & Martech Development",
      subheading: "Engineering & Digital Foundations",
      description: "The technical architecture—building custom portals, mobile apps, and UI/UX design.",
      faqs: [
        {
          question: "Do you offer custom Website and Portal development?",
          answer: "Yes, we design and build high-performance, mobile-first websites optimized for speed, security, and conversion."
        },
        {
          question: "What is your UI/UX design philosophy?",
          answer: "We focus on a 'Premium Minimalist' aesthetic (often Apple-inspired) that prioritizes ease of use and visual luxury."
        },
        {
          question: "Can you build custom Mobile Applications?",
          answer: "Our team manages the full app lifecycle, from wireframing and design to deployment on the iOS and Google Play stores."
        },
        {
          question: "Do you handle API and CRM integrations?",
          answer: "Yes, we sync your digital marketing funnel directly with your internal CRM (like HubSpot or Salesforce) for seamless lead flow."
        },
        {
          question: "What is 'Interactive Ad' development?",
          answer: "We code custom rich-media units that allow users to interact with your product (like changing car colors) directly within the ad unit."
        },
        {
          question: "Do you offer Website Maintenance services?",
          answer: "Yes, we provide ongoing support to ensure your site stays updated with the latest security patches and performance optimizations."
        },
        {
          question: "Is your development team experienced in E-commerce?",
          answer: "We specialize in building scalable e-commerce platforms with integrated payment gateways and optimized checkout flows."
        },
        {
          question: "Can you help with app store optimization (ASO)?",
          answer: "Yes, we help your mobile app get discovered by optimizing its listing, keywords, and creative assets within the app stores."
        }
      ]
    }
  ],
  contact: [
  {
    question: "How can I contact Adomantra?",
    answer: "You can contact Adomantra through the Contact Us page, by filling out the inquiry form, emailing the team, or calling the provided business number. Our experts respond promptly to discuss your requirements."
  },
  {
    question: "What information should I provide when submitting an inquiry?",
    answer: "To help us understand your needs, please share your business name, website (if available), services required, marketing goals, and an estimated budget. This allows our team to provide more accurate recommendations."
  },
  {
    question: "How quickly will Adomantra respond to my inquiry?",
    answer: "Most inquiries receive a response within one business day. For urgent requirements, we recommend contacting us directly by phone."
  },
  {
    question: "Can I request a free digital marketing consultation?",
    answer: "Yes. Adomantra offers a free initial consultation to understand your business objectives, evaluate your current digital presence, and recommend suitable marketing strategies."
  },
  {
    question: "Does Adomantra work with businesses outside India?",
    answer: "Yes. Adomantra serves clients globally across multiple industries and markets, providing customized digital marketing solutions for both domestic and international businesses."
  },
  {
    question: "Can I visit Adomantra's office for a meeting?",
    answer: "Yes. You can schedule an appointment with our team for an in-person discussion. We recommend contacting us in advance to arrange a convenient meeting time."
  },
  {
    question: "What services can I discuss through the contact form?",
    answer: "You can inquire about SEO, PPC advertising, social media marketing, programmatic advertising, content marketing, website development, app development, branding, influencer marketing, and other digital growth services."
  },
  {
    question: "Do I need a minimum budget to work with Adomantra?",
    answer: "Adomantra works with businesses of different sizes and budgets. During the consultation, our team will recommend the most effective strategy based on your goals and available marketing investment."
  }
]
};