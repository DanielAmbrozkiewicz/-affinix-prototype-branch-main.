"use client";

import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Copy,
  Edit3,
  FileCheck2,
  Gauge,
  Inbox,
  Mail,
  MessageSquareText,
  Phone,
  Plug,
  Send,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserRoundCheck,
  UsersRound,
  X
} from "lucide-react";
import { useMemo, useState } from "react";

type NavKey =
  | "Today"
  | "Enquiries"
  | "Follow-ups"
  | "Compliance Review"
  | "Manager View"
  | "Dealership DNA"
  | "Integrations";

type ComplianceStatus =
  | "Safe to Send"
  | "Human Review Required"
  | "Business Manager Review Required"
  | "Blocked";

type EnquiryStatus =
  | "New"
  | "Awaiting Action"
  | "Customer Replied"
  | "Human Review"
  | "Completed";

type Enquiry = {
  id: string;
  customer: string;
  vehicle: string;
  source: string;
  received: string;
  assigned: string;
  objective: string;
  compliance: ComplianceStatus;
  waiting: string;
  status: EnquiryStatus;
  contact: { phone?: string; email: string };
  currentEnquiry: string;
  previousEnquiries: string[];
  purchaseHistory: string;
  appointments: string;
  partExchange: string;
  notes: string[];
  recommendation: string;
  recommendationReason: string;
  briefing: {
    facts: string[];
    unanswered: string[];
    callDirection: string;
    objections: string[];
    care: string[];
    vehicleFacts: string[];
  };
  strategies: Strategy[];
  complianceCase?: ComplianceCase;
};

type Strategy = {
  name: string;
  objective: string;
  why: string;
  message: string;
  channel: "Phone" | "Email";
  compliance: ComplianceStatus;
};

type ComplianceCase = {
  riskReason: string;
  triggered: string[];
  reviewer: string;
  original: string;
  proposed: string;
  history: string[];
};

type FollowUp = {
  id: string;
  bucket: "Due now" | "Due today" | "Overdue" | "Waiting for customer" | "Completed";
  customer: string;
  vehicle: string;
  reason: string;
  assigned: string;
  due: string;
  action: string;
};

const navItems: { key: NavKey; icon: React.ElementType }[] = [
  { key: "Today", icon: Gauge },
  { key: "Enquiries", icon: Inbox },
  { key: "Follow-ups", icon: Bell },
  { key: "Compliance Review", icon: ShieldCheck },
  { key: "Manager View", icon: UsersRound },
  { key: "Dealership DNA", icon: Settings2 },
  { key: "Integrations", icon: Plug }
];

const baseEnquiries: Enquiry[] = [
  {
    id: "john-smith",
    customer: "John Smith",
    vehicle: "Volkswagen Golf GTD",
    source: "Dealer website",
    received: "09:18",
    assigned: "Jess Martin",
    objective: "Book an appointment",
    compliance: "Safe to Send",
    waiting: "24 min",
    status: "Awaiting Action",
    contact: { phone: "07700 900 142", email: "john.smith@example.co.uk" },
    currentEnquiry: "Asked whether the Volkswagen Golf GTD is still available and if he can see it this week.",
    previousEnquiries: ["Asked about a Golf R estate in March; vehicle sold before he could visit."],
    purchaseHistory: "No previous purchase recorded.",
    appointments: "No current appointment.",
    partExchange: "Likely has a 2017 Audi A3 based on earlier notes; not confirmed.",
    notes: ["Prefers a call after 10:00.", "Mentioned he is comparing GTD and GTI running costs."],
    recommendation: "Call John now and aim to secure a viewing.",
    recommendationReason:
      "He has a telephone number, asked a direct availability question and has shown intent around similar Volkswagen stock.",
    briefing: {
      facts: ["Availability is the immediate question.", "He has previously missed out when a similar vehicle sold."],
      unanswered: ["Preferred viewing day", "Part-exchange details", "Finance or cash route"],
      callDirection: "Confirm availability, acknowledge the previous missed opportunity, then offer two viewing times.",
      objections: ["May be concerned the car sells before he visits", "May compare running costs against a GTI"],
      care: ["Avoid implying the car will definitely sell today.", "Keep the appointment ask helpful rather than pressurised."],
      vehicleFacts: ["Volkswagen Golf GTD", "Diesel performance hatchback", "Good fit for customers asking about economy and pace"]
    },
    strategies: [
      {
        name: "Appointment Builder",
        objective: "Secure a viewing or telephone conversation.",
        why: "John asked a clear availability question and can be contacted by phone.",
        channel: "Phone",
        compliance: "Safe to Send",
        message:
          "Hi John, it’s Jess at Affinix Motors. Good news, the Volkswagen Golf GTD is still showing as available. I know you missed out on a Golf previously, so I thought it would be useful to call you quickly and help you arrange a viewing before you make a wasted trip. Would late morning or later this afternoon suit you better?"
      },
      {
        name: "Relationship Builder",
        objective: "Build trust and invite a natural response.",
        why: "It recognises his previous research without treating it negatively.",
        channel: "Email",
        compliance: "Safe to Send",
        message:
          "Hello John, thanks for getting back in touch. The Volkswagen Golf GTD is currently available, and I can understand why you would want to check before travelling in. You mentioned similar Volkswagen models before, so I’m happy to walk around the car for you and answer anything specific before we book a time. What would you most like to know first?"
      },
      {
        name: "Information First",
        objective: "Answer the availability question thoroughly before progressing.",
        why: "John may simply need confidence that the vehicle is worth viewing.",
        channel: "Email",
        compliance: "Safe to Send",
        message:
          "Hi John, thank you for your enquiry about the Volkswagen Golf GTD. It is available at the moment. If helpful, I can confirm the key specification, send a short walkaround video and check any part-exchange details before arranging a viewing. Are you looking to see it this week, or would you prefer a quick call first?"
      }
    ]
  },
  {
    id: "sarah-jones",
    customer: "Sarah Jones",
    vehicle: "Kia Sportage 1.6 T-GDi",
    source: "Auto Trader",
    received: "08:46",
    assigned: "Jake Ellis",
    objective: "Acknowledge and arrange human finance discussion",
    compliance: "Business Manager Review Required",
    waiting: "56 min",
    status: "Human Review",
    contact: { phone: "07700 900 263", email: "sarah.jones@example.co.uk" },
    currentEnquiry: "Asked whether the Kia Sportage can be around £250 per month.",
    previousEnquiries: ["Viewed a Nissan Qashqai enquiry online in January."],
    purchaseHistory: "No previous purchase recorded.",
    appointments: "No current appointment.",
    partExchange: "Not known.",
    notes: ["Finance wording requires care.", "Do not create a personalised quote automatically."],
    recommendation: "Acknowledge Sarah’s budget and arrange a Business Manager conversation.",
    recommendationReason:
      "The enquiry mentions monthly payments, so the response should be helpful while avoiding unreviewed finance figures or recommendations.",
    briefing: {
      facts: ["Sarah has stated a monthly budget.", "The vehicle and finance route need human review."],
      unanswered: ["Deposit", "Annual mileage", "Agreement type", "Credit status", "Part exchange"],
      callDirection: "Acknowledge the budget, explain that a specialist colleague can discuss options, and gather basic preferences.",
      objections: ["Budget may not match the selected vehicle", "May expect an instant quote"],
      care: ["Do not mention guaranteed acceptance.", "Do not recommend a finance product.", "Do not invent APR or payment examples."],
      vehicleFacts: ["Kia Sportage 1.6 T-GDi", "Family SUV", "Finance discussion should be handled by the Business Manager"]
    },
    strategies: [
      {
        name: "Appointment Builder",
        objective: "Arrange a reviewed finance conversation.",
        why: "It moves the conversation forward while keeping finance handling with the right person.",
        channel: "Email",
        compliance: "Business Manager Review Required",
        message:
          "Hello Sarah, thank you for asking about the Kia Sportage. I can see you are hoping to keep things around £250 per month. Rather than guess at figures by email, the best next step is for our Business Manager to talk through the details properly, including deposit, mileage and agreement type. Would you prefer a call today or tomorrow?"
      },
      {
        name: "Relationship Builder",
        objective: "Create trust around a sensitive finance enquiry.",
        why: "It recognises her budget without presenting an unreviewed quotation.",
        channel: "Email",
        compliance: "Business Manager Review Required",
        message:
          "Hi Sarah, thanks for your message. It makes complete sense to start with the monthly budget before spending time on the car. I do not want to send you a rough figure that may not reflect your circumstances, so I can ask our Business Manager to look after that conversation with you. I can also answer any questions about the Sportage itself in the meantime."
      },
      {
        name: "Information First",
        objective: "Answer what can be answered before a finance review.",
        why: "It separates vehicle information from regulated finance details.",
        channel: "Email",
        compliance: "Business Manager Review Required",
        message:
          "Hello Sarah, the Kia Sportage you asked about is the 1.6 T-GDi model. I can help with specification, availability and viewing times straight away. For the £250-per-month question, we would need a proper finance discussion before giving any figures. Would you like me to arrange that with our Business Manager?"
      }
    ],
    complianceCase: {
      riskReason: "The enquiry and proposed communication discuss monthly payments and a possible finance route.",
      triggered: ["£250 per month", "monthly budget", "finance discussion", "Business Manager"],
      reviewer: "Business Manager",
      original: "Can you do this Sportage for £250 a month?",
      proposed:
        "Hello Sarah, thank you for asking about the Kia Sportage. I can see you are hoping to keep things around £250 per month. Rather than guess at figures by email, the best next step is for our Business Manager to talk through the details properly, including deposit, mileage and agreement type. Would you prefer a call today or tomorrow?",
      history: ["09:02 Rule triggered: monthly payments", "09:03 Routed to Business Manager review"]
    }
  },
  {
    id: "mohammed-ali",
    customer: "Mohammed Ali",
    vehicle: "BMW 320d M Sport",
    source: "Gumtree Motors",
    received: "10:03",
    assigned: "Jake Ellis",
    objective: "Rebuild value before discussing price",
    compliance: "Safe to Send",
    waiting: "18 min",
    status: "New",
    contact: { phone: "07700 900 381", email: "mohammed.ali@example.co.uk" },
    currentEnquiry: "Asked for the lowest price on the BMW 320d.",
    previousEnquiries: ["Asked about an Audi A4 in April and requested service history."],
    purchaseHistory: "No previous purchase recorded.",
    appointments: "No current appointment.",
    partExchange: "May have a Mercedes C-Class; not confirmed.",
    notes: ["Price-focused opening question.", "Has previously asked sensible condition and history questions."],
    recommendation: "Call Mohammed and understand what matters before discussing any movement.",
    recommendationReason:
      "He is asking about price, but previous notes suggest condition and history also influence his decision.",
    briefing: {
      facts: ["Opening question is price-led.", "He has previously asked about vehicle history."],
      unanswered: ["Timing", "Part exchange", "Must-have specification", "Viewing availability"],
      callDirection: "Acknowledge the price question, confirm the car details, and ask what would make the BMW right for him.",
      objections: ["May compare adverts purely on price", "May expect an immediate discount"],
      care: ["Do not imply manager approval has been given.", "Do not invent a discount."],
      vehicleFacts: ["BMW 320d M Sport", "Popular diesel saloon", "Service history can be a deciding point"]
    },
    strategies: [
      {
        name: "Appointment Builder",
        objective: "Turn a price enquiry into a meaningful conversation.",
        why: "A call can uncover timing, part exchange and priorities.",
        channel: "Phone",
        compliance: "Safe to Send",
        message:
          "Hi Mohammed, it’s Jake from Affinix Motors about the BMW 320d M Sport. I saw your question about our best price. Before I give you an unhelpful one-line answer, could I quickly understand what you are comparing it against and whether you have a part exchange? That way I can give you a straight answer in context."
      },
      {
        name: "Relationship Builder",
        objective: "Reduce negotiation friction and show respect for the question.",
        why: "It keeps the tone direct without rushing to a discount.",
        channel: "Email",
        compliance: "Safe to Send",
        message:
          "Hello Mohammed, thanks for asking about the BMW 320d M Sport. I understand why price matters, especially when you are comparing several cars. I can talk through where the car sits on condition, history and preparation, then we can look at whether there is anything sensible to discuss. Are you hoping to view it soon?"
      },
      {
        name: "Information First",
        objective: "Give useful context before negotiation.",
        why: "It helps him compare like for like.",
        channel: "Email",
        compliance: "Safe to Send",
        message:
          "Hi Mohammed, the BMW 320d M Sport is available and I can send you the key details on specification, history and preparation so you can compare it properly. If you have seen another 320d you are weighing it against, send it over and I will help you understand the differences before we discuss price."
      }
    ]
  },
  {
    id: "emily-carter",
    customer: "Emily Carter",
    vehicle: "Ford Puma ST-Line",
    source: "Dealer website",
    received: "09:51",
    assigned: "Jess Martin",
    objective: "Book a Saturday appointment",
    compliance: "Safe to Send",
    waiting: "31 min",
    status: "Customer Replied",
    contact: { phone: "07700 900 417", email: "emily.carter@example.co.uk" },
    currentEnquiry: "Asked to view a Ford Puma on Saturday.",
    previousEnquiries: ["No previous enquiries recorded."],
    purchaseHistory: "No previous purchase recorded.",
    appointments: "Saturday viewing not yet confirmed.",
    partExchange: "Not known.",
    notes: ["Direct appointment request.", "Confirm time and whether test drive is needed."],
    recommendation: "Confirm Saturday availability and offer two appointment times.",
    recommendationReason: "Emily has already asked to visit, so the action is to remove friction and confirm the slot.",
    briefing: {
      facts: ["She wants Saturday.", "The appointment is not confirmed."],
      unanswered: ["Preferred time", "Test drive licence status", "Part exchange"],
      callDirection: "Confirm the Saturday request and offer two precise times.",
      objections: ["May need a family-friendly appointment time"],
      care: ["Avoid vague availability.", "Confirm what she should bring for a test drive."],
      vehicleFacts: ["Ford Puma ST-Line", "Compact crossover", "Often compared on practicality and running costs"]
    },
    strategies: [
      {
        name: "Appointment Builder",
        objective: "Secure the Saturday viewing.",
        why: "Emily has made a direct viewing request.",
        channel: "Email",
        compliance: "Safe to Send",
        message:
          "Hi Emily, Saturday works for viewing the Ford Puma ST-Line. I can hold either 10:30 or 14:15 for you. If you would like to drive it as well, please bring your driving licence and I will make sure the car is ready. Which time suits you best?"
      },
      {
        name: "Relationship Builder",
        objective: "Make the visit feel organised and easy.",
        why: "It reassures her that the appointment will be prepared.",
        channel: "Email",
        compliance: "Safe to Send",
        message:
          "Hello Emily, thanks for your message about the Ford Puma. We can certainly look at Saturday. I will make sure the car is available to view properly and can answer anything around space, features or ownership costs while you are here. Would morning or afternoon be easier for you?"
      },
      {
        name: "Information First",
        objective: "Confirm availability and give practical visit details.",
        why: "It answers the request while preparing the next step.",
        channel: "Email",
        compliance: "Safe to Send",
        message:
          "Hi Emily, the Ford Puma ST-Line can be viewed on Saturday. We are open from 09:00, and I can arrange a test drive subject to the usual licence check. If you tell me your preferred time, I will confirm the appointment and prepare the vehicle for you."
      }
    ]
  },
  {
    id: "robert-green",
    customer: "Robert Green",
    vehicle: "Toyota Corolla Hybrid",
    source: "Email enquiry",
    received: "Yesterday 17:42",
    assigned: "Jess Martin",
    objective: "Begin conversation by email and encourage a response",
    compliance: "Safe to Send",
    waiting: "15 hr",
    status: "Awaiting Action",
    contact: { email: "robert.green@example.co.uk" },
    currentEnquiry: "Sent an email asking whether the Toyota Corolla Hybrid is still in stock. No telephone number provided.",
    previousEnquiries: ["No previous enquiries recorded."],
    purchaseHistory: "No previous purchase recorded.",
    appointments: "No current appointment.",
    partExchange: "Not known.",
    notes: ["Email only.", "Dealership DNA says email first when no telephone number exists."],
    recommendation: "Email Robert with a useful acknowledgement and ask one easy question.",
    recommendationReason:
      "There is no telephone number, so the best action is to begin a low-friction email conversation and invite a reply.",
    briefing: {
      facts: ["No telephone number available.", "Asked a direct availability question."],
      unanswered: ["Preferred contact method", "Viewing timing", "Part exchange", "Hybrid priorities"],
      callDirection: "Use email, answer availability and ask one clear next question.",
      objections: ["May be early in research", "May not want a call yet"],
      care: ["Do not ask for too much information at once."],
      vehicleFacts: ["Toyota Corolla Hybrid", "Hybrid hatchback", "Likely interest areas include economy and reliability"]
    },
    strategies: [
      {
        name: "Appointment Builder",
        objective: "Move from email to a viewing.",
        why: "It gives Robert a clear next step despite no phone number.",
        channel: "Email",
        compliance: "Safe to Send",
        message:
          "Hello Robert, thank you for your email about the Toyota Corolla Hybrid. It is currently available. If you would like to see it, I can arrange a viewing today or tomorrow and make sure the car is ready before you arrive. Would either day work for you?"
      },
      {
        name: "Relationship Builder",
        objective: "Encourage a reply without pushing for a phone call.",
        why: "Email-only customers often respond better to one simple question.",
        channel: "Email",
        compliance: "Safe to Send",
        message:
          "Hi Robert, thanks for getting in touch. The Toyota Corolla Hybrid is available at the moment. If you are comparing hybrid options, I am happy to help with the details that matter to you rather than sending a long generic reply. Are you mainly looking at economy, space or overall condition?"
      },
      {
        name: "Information First",
        objective: "Answer availability and invite a practical next question.",
        why: "It respects the email-only channel and starts useful dialogue.",
        channel: "Email",
        compliance: "Safe to Send",
        message:
          "Hello Robert, yes, the Toyota Corolla Hybrid you asked about is still in stock. I can send more detail on specification, history and preparation if useful. If you are planning to visit, let me know your preferred day and I will check the best time for you."
      }
    ]
  },
  {
    id: "laura-wilson",
    customer: "Laura Wilson",
    vehicle: "Audi Q3 S line",
    source: "Auto Trader",
    received: "Yesterday 16:15",
    assigned: "Jake Ellis",
    objective: "Rebuild trust",
    compliance: "Safe to Send",
    waiting: "17 hr",
    status: "Awaiting Action",
    contact: { phone: "07700 900 609", email: "laura.wilson@example.co.uk" },
    currentEnquiry: "Returned to ask whether the Audi Q3 S line is still available and if the rear seats fold flat.",
    previousEnquiries: [
      "Asked about a Mercedes GLA in November; wanted more boot-space photos.",
      "Asked about an Audi Q2 in February; postponed due to timing.",
      "Asked about a Volvo XC40 in April; requested service history before deciding."
    ],
    purchaseHistory: "No previous purchase recorded.",
    appointments: "No current appointment.",
    partExchange: "Has mentioned a 2016 Mini Countryman; details not recorded.",
    notes: [
      "Researches over an extended period and asks practical questions.",
      "Respond with patience and useful detail; do not reduce effort."
    ],
    recommendation: "Answer Laura’s practical question and invite a prepared viewing.",
    recommendationReason:
      "Laura has researched several vehicles over time, so a patient, specific reply is more appropriate than a generic chase.",
    briefing: {
      facts: ["Laura has made three previous enquiries.", "Her questions are practical and detail-led."],
      unanswered: ["Current timing", "Boot-space requirements", "Part-exchange details"],
      callDirection: "Answer the seat question, reference her practical priorities, and offer to prepare the Q3 for a visit.",
      objections: ["May still be comparing SUV boot space", "May not be ready to decide quickly"],
      care: ["Do not describe her previous enquiries negatively.", "Avoid pressure or judgement."],
      vehicleFacts: ["Audi Q3 S line", "Compact premium SUV", "Rear-seat practicality should be confirmed accurately"]
    },
    strategies: [
      {
        name: "Appointment Builder",
        objective: "Invite a prepared viewing that answers her practical questions.",
        why: "Laura values detail and may appreciate a properly prepared appointment.",
        channel: "Phone",
        compliance: "Safe to Send",
        message:
          "Hi Laura, it’s Jake at Affinix Motors. Thanks for asking about the Audi Q3 S line. I know from your earlier enquiries that boot space and practicality matter, so I can check the rear-seat arrangement properly and have the car ready for you to view. Would you like me to call you with the details first?"
      },
      {
        name: "Relationship Builder",
        objective: "Show continuity and patience.",
        why: "It treats her extended research as normal and useful.",
        channel: "Email",
        compliance: "Safe to Send",
        message:
          "Hello Laura, thanks for coming back to us. The Audi Q3 S line is currently available, and I remember you have been looking carefully at practical SUV options. I will confirm the rear-seat folding arrangement for this exact car rather than assume. If boot space is the deciding factor, I can also send clear photos before you visit."
      },
      {
        name: "Information First",
        objective: "Answer the specification question before asking for an appointment.",
        why: "It suits a customer who researches details over time.",
        channel: "Email",
        compliance: "Safe to Send",
        message:
          "Hi Laura, thank you for your question about the Audi Q3 S line. I will check the rear seats on this specific vehicle and come back with a precise answer. If useful, I can include boot photos and measurements so you can decide whether it is worth viewing before making the journey."
      }
    ]
  }
];

const initialFollowUps: FollowUp[] = [
  {
    id: "watched-video",
    bucket: "Due now",
    customer: "Amelia Brown",
    vehicle: "Skoda Karoq",
    reason: "Customer watched the vehicle video but has not been called.",
    assigned: "Jess Martin",
    due: "Now",
    action: "Call and ask whether the video answered her main questions."
  },
  {
    id: "callback-overdue",
    bucket: "Overdue",
    customer: "Peter Hughes",
    vehicle: "Mazda CX-5",
    reason: "Promised callback overdue.",
    assigned: "Jake Ellis",
    due: "42 min ago",
    action: "Call, apologise for the delay and continue the appointment discussion."
  },
  {
    id: "confirm-appointment",
    bucket: "Due today",
    customer: "Emily Carter",
    vehicle: "Ford Puma ST-Line",
    reason: "Appointment requires confirmation.",
    assigned: "Jess Martin",
    due: "14:00",
    action: "Confirm Saturday viewing time and test-drive requirements."
  },
  {
    id: "email-only",
    bucket: "Due today",
    customer: "Robert Green",
    vehicle: "Toyota Corolla Hybrid",
    reason: "Email-only customer awaiting response.",
    assigned: "Jess Martin",
    due: "15:30",
    action: "Send an email-first acknowledgement."
  },
  {
    id: "handover-reply",
    bucket: "Due now",
    customer: "Nadia Khan",
    vehicle: "MINI Cooper",
    reason: "Customer replied while salesperson was completing a handover.",
    assigned: "Jake Ellis",
    due: "Now",
    action: "Read the reply and answer the insurance-group question."
  },
  {
    id: "waiting",
    bucket: "Waiting for customer",
    customer: "Thomas Reed",
    vehicle: "Hyundai Tucson",
    reason: "Asked customer to confirm part-exchange mileage.",
    assigned: "Jess Martin",
    due: "Tomorrow",
    action: "Wait until tomorrow morning before chasing."
  }
];

const futureIntegrations = [
  "CRM/DMS",
  "Microsoft Outlook",
  "Gmail",
  "Auto Trader",
  "Dealer website",
  "Calendar",
  "Telephone system",
  "WhatsApp Business",
  "Video platform"
];

const statusColours: Record<ComplianceStatus, string> = {
  "Safe to Send": "border-sage/30 bg-sage/10 text-sage",
  "Human Review Required": "border-gold/40 bg-goldSoft text-[#7c5b24]",
  "Business Manager Review Required": "border-bluegrey/30 bg-bluegrey/10 text-bluegrey",
  Blocked: "border-cranberry/30 bg-cranberry/10 text-cranberry"
};

export default function Home() {
  const [activeNav, setActiveNav] = useState<NavKey>("Today");
  const [enquiryFilter, setEnquiryFilter] = useState<EnquiryStatus | "All">("All");
  const [selectedId, setSelectedId] = useState("john-smith");
  const [selectedStrategy, setSelectedStrategy] = useState(0);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [sentLog, setSentLog] = useState<string[]>([]);
  const [reviewState, setReviewState] = useState<Record<string, string>>({});
  const [followUps, setFollowUps] = useState(initialFollowUps);
  const [dna, setDna] = useState({
    approach: "Call first",
    sales: ["Appointment before negotiation", "Finance discussion handled by Business Manager"],
    tone: ["Professional", "Warm", "Concise"],
    openingHours: "Mon-Fri 08:30-18:00, Sat 09:00-17:00",
    responseSla: "20 minutes",
    escalation: "45 minutes",
    review: "Finance, discounts and vulnerable-customer wording",
    outOfHours: "Automatic acknowledgement outside working hours",
    callback: "Promised callbacks escalate after 15 minutes"
  });

  const selected = baseEnquiries.find((item) => item.id === selectedId) ?? baseEnquiries[0];
  const strategy = selected.strategies[selectedStrategy] ?? selected.strategies[0];
  const shownMessage = editing ? draft : strategy.message;
  const filteredEnquiries =
    enquiryFilter === "All" ? baseEnquiries : baseEnquiries.filter((item) => item.status === enquiryFilter);

  const recommendation = useMemo(() => {
    if (!selected.contact.phone || dna.approach === "Email first when no telephone number exists") {
      if (!selected.contact.phone) return selected.recommendation;
    }

    if (dna.approach === "Email acknowledgement before call") {
      return `Email ${selected.customer.split(" ")[0]} first, then follow with a call once they have the basic answer.`;
    }

    if (dna.approach === "Manual only") {
      return `Prepare the response for manual salesperson review before contacting ${selected.customer.split(" ")[0]}.`;
    }

    if (dna.sales.includes("Finance discussion handled by Business Manager") && selected.id === "sarah-jones") {
      return "Acknowledge Sarah’s budget and arrange a Business Manager conversation.";
    }

    return selected.recommendation;
  }, [dna.approach, dna.sales, selected]);

  function openEnquiry(id: string) {
    setSelectedId(id);
    setSelectedStrategy(0);
    setEditing(false);
    setDraft("");
    setActiveNav("Enquiries");
  }

  function selectStrategy(index: number) {
    setSelectedStrategy(index);
    setEditing(false);
    setDraft("");
  }

  function startEditing() {
    setDraft(strategy.message);
    setEditing(true);
  }

  function sendReply() {
    setSentLog((items) => [
      `${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })} simulated send to ${selected.customer}`,
      ...items
    ]);
    setEditing(false);
  }

  function completeFollowUp(id: string) {
    setFollowUps((items) => items.map((item) => (item.id === id ? { ...item, bucket: "Completed" } : item)));
  }

  function snoozeFollowUp(id: string) {
    setFollowUps((items) => items.map((item) => (item.id === id ? { ...item, bucket: "Due today", due: "Later today" } : item)));
  }

  return (
    <main className="min-h-screen bg-paper font-sans text-ink">
      <div className="flex min-h-screen">
        <aside className="fixed inset-y-0 left-0 z-20 flex w-72 flex-col bg-graphite px-5 py-6 text-white">
          <div className="mb-8">
            <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-gold text-graphite">
              <Sparkles className="h-5 w-5" />
            </div>
            <h1 className="text-xl font-semibold tracking-normal">Affinix</h1>
            <p className="text-sm text-white/62">Lead Intelligence</p>
          </div>
          <nav className="space-y-1">
            {navItems.map(({ key, icon: Icon }) => (
            <button
              key={key}
              data-testid={`nav-${key.toLowerCase().replaceAll(" ", "-")}`}
              onClick={() => setActiveNav(key)}
                className={`focus-ring flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${
                  activeNav === key ? "bg-white/10 text-white" : "text-white/68 hover:bg-white/7 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{key}</span>
              </button>
            ))}
          </nav>
          <div className="mt-auto rounded-2xl border border-white/10 bg-white/6 p-4">
            <p className="text-xs uppercase tracking-[0.18em] text-gold">Prototype Mode</p>
            <p className="mt-2 text-sm leading-6 text-white/72">Mock dealership data, simulated AI and no live integrations.</p>
          </div>
        </aside>

        <section className="ml-72 min-h-screen flex-1 px-10 py-8">
          <Header activeNav={activeNav} />
          {activeNav === "Today" && <TodayScreen openEnquiry={openEnquiry} />}
          {activeNav === "Enquiries" && (
            <EnquiriesScreen
              selected={selected}
              filteredEnquiries={filteredEnquiries}
              enquiryFilter={enquiryFilter}
              setEnquiryFilter={setEnquiryFilter}
              openEnquiry={openEnquiry}
              selectedStrategy={selectedStrategy}
              selectStrategy={selectStrategy}
              strategy={strategy}
              shownMessage={shownMessage}
              editing={editing}
              draft={draft}
              setDraft={setDraft}
              startEditing={startEditing}
              sendReply={sendReply}
              sentLog={sentLog}
              recommendation={recommendation}
              requestReview={() => setActiveNav("Compliance Review")}
            />
          )}
          {activeNav === "Compliance Review" && (
            <ComplianceScreen
              sarah={baseEnquiries.find((item) => item.id === "sarah-jones") ?? baseEnquiries[1]}
              reviewState={reviewState}
              setReviewState={setReviewState}
              openSarah={() => openEnquiry("sarah-jones")}
            />
          )}
          {activeNav === "Follow-ups" && (
            <FollowUpsScreen followUps={followUps} completeFollowUp={completeFollowUp} snoozeFollowUp={snoozeFollowUp} />
          )}
          {activeNav === "Manager View" && <ManagerScreen openEnquiry={openEnquiry} />}
          {activeNav === "Dealership DNA" && <DnaScreen dna={dna} setDna={setDna} />}
          {activeNav === "Integrations" && <IntegrationsScreen />}
        </section>
      </div>
    </main>
  );
}

function Header({ activeNav }: { activeNav: NavKey }) {
  return (
    <header className="mb-8 flex items-start justify-between">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-gold">Affinix Lead Intelligence</p>
        <h2 className="mt-2 text-4xl font-semibold tracking-normal">{activeNav}</h2>
      </div>
      <div className="flex items-center gap-3 rounded-full border border-line bg-card px-4 py-2 text-sm text-muted shadow-soft">
        <BadgeCheck className="h-4 w-4 text-sage" />
        Local clickable prototype
      </div>
    </header>
  );
}

function TodayScreen({ openEnquiry }: { openEnquiry: (id: string) => void }) {
  const briefing = [
    ["4", "enquiries awaiting action"],
    ["2", "promised callbacks overdue"],
    ["1", "communication requiring review"],
    ["3", "appointments today"],
    ["1", "customer recently watched a vehicle video"]
  ];

  const attention = [
    {
      id: "john-smith",
      customer: "John Smith",
      vehicle: "Volkswagen Golf GTD",
      reason: "Availability question with phone number supplied",
      owner: "Jess Martin",
      action: "Call now and aim to secure a viewing",
      waiting: "24 min"
    },
    {
      id: "sarah-jones",
      customer: "Sarah Jones",
      vehicle: "Kia Sportage 1.6 T-GDi",
      reason: "Finance wording requires Business Manager review",
      owner: "Jake Ellis",
      action: "Acknowledge and route finance conversation",
      waiting: "56 min"
    },
    {
      id: "robert-green",
      customer: "Robert Green",
      vehicle: "Toyota Corolla Hybrid",
      reason: "Email-only enquiry outside response SLA",
      owner: "Jess Martin",
      action: "Send email-first acknowledgement",
      waiting: "15 hr"
    },
    {
      id: "laura-wilson",
      customer: "Laura Wilson",
      vehicle: "Audi Q3 S line",
      reason: "Returning researcher needs a specific practical answer",
      owner: "Jake Ellis",
      action: "Answer rear-seat question and invite prepared viewing",
      waiting: "17 hr"
    }
  ];

  return (
    <div className="space-y-8">
      <section className="grid grid-cols-5 gap-4">
        {briefing.map(([number, label]) => (
          <div key={label} className="rounded-2xl border border-line bg-card p-5 shadow-soft">
            <p className="text-3xl font-semibold">{number}</p>
            <p className="mt-2 text-sm leading-5 text-muted">{label}</p>
          </div>
        ))}
      </section>
      <section>
        <h3 className="mb-4 text-2xl font-semibold">Requires Attention Now</h3>
        <div className="space-y-3">
          {attention.map((item) => (
            <button
              key={item.id}
              data-testid={`attention-${item.id}`}
              onClick={() => openEnquiry(item.id)}
              className="focus-ring grid w-full grid-cols-[1.1fr_1.2fr_1.5fr_1fr_1.5fr_0.7fr_auto] items-center gap-4 rounded-2xl border border-line bg-card p-5 text-left shadow-soft transition hover:-translate-y-0.5 hover:border-gold/45"
            >
              <Cell label="Customer" value={item.customer} />
              <Cell label="Vehicle" value={item.vehicle} />
              <Cell label="Reason" value={item.reason} />
              <Cell label="Owner" value={item.owner} />
              <Cell label="Next action" value={item.action} />
              <Cell label="Waiting" value={item.waiting} />
              <ChevronRight className="h-5 w-5 text-gold" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function EnquiriesScreen(props: {
  selected: Enquiry;
  filteredEnquiries: Enquiry[];
  enquiryFilter: EnquiryStatus | "All";
  setEnquiryFilter: (filter: EnquiryStatus | "All") => void;
  openEnquiry: (id: string) => void;
  selectedStrategy: number;
  selectStrategy: (index: number) => void;
  strategy: Strategy;
  shownMessage: string;
  editing: boolean;
  draft: string;
  setDraft: (value: string) => void;
  startEditing: () => void;
  sendReply: () => void;
  sentLog: string[];
  recommendation: string;
  requestReview: () => void;
}) {
  const filters: (EnquiryStatus | "All")[] = ["All", "New", "Awaiting Action", "Customer Replied", "Human Review", "Completed"];

  return (
    <div className="grid grid-cols-[410px_minmax(0,1fr)] gap-6">
      <section className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => props.setEnquiryFilter(filter)}
              className={`focus-ring rounded-full border px-3 py-2 text-sm ${
                props.enquiryFilter === filter
                  ? "border-gold bg-gold text-graphite"
                  : "border-line bg-card text-muted hover:border-gold/50"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          {props.filteredEnquiries.map((item) => (
            <button
              key={item.id}
              data-testid={`enquiry-${item.id}`}
              onClick={() => props.openEnquiry(item.id)}
              className={`focus-ring w-full rounded-2xl border bg-card p-4 text-left shadow-soft transition hover:border-gold/50 ${
                props.selected.id === item.id ? "border-gold" : "border-line"
              }`}
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{item.customer}</p>
                  <p className="mt-1 text-sm text-muted">{item.vehicle}</p>
                </div>
                <StatusPill status={item.compliance} />
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <Cell label="Source" value={item.source} />
                <Cell label="Received" value={item.received} />
                <Cell label="Assigned" value={item.assigned} />
                <Cell label="Waiting" value={item.waiting} />
              </div>
              <div className="mt-3 rounded-xl bg-paper px-3 py-2 text-sm text-muted">{item.objective}</div>
            </button>
          ))}
        </div>
      </section>
      <EnquiryDetail {...props} />
    </div>
  );
}

function EnquiryDetail({
  selected,
  selectedStrategy,
  selectStrategy,
  strategy,
  shownMessage,
  editing,
  draft,
  setDraft,
  startEditing,
  sendReply,
  sentLog,
  recommendation,
  requestReview
}: {
  selected: Enquiry;
  selectedStrategy: number;
  selectStrategy: (index: number) => void;
  strategy: Strategy;
  shownMessage: string;
  editing: boolean;
  draft: string;
  setDraft: (value: string) => void;
  startEditing: () => void;
  sendReply: () => void;
  sentLog: string[];
  recommendation: string;
  requestReview: () => void;
}) {
  return (
    <section className="space-y-5">
      <div className="rounded-3xl border border-gold/35 bg-card p-6 shadow-soft">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-gold">Next Best Action</p>
            <h3 className="text-2xl font-semibold">{recommendation}</h3>
            <p className="mt-3 max-w-3xl leading-7 text-muted">{selected.recommendationReason}</p>
          </div>
          <StatusPill status={selected.compliance} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <InfoCard title="Customer Context">
          <div className="grid grid-cols-2 gap-4">
            <Cell label="Current enquiry" value={selected.currentEnquiry} />
            <Cell label="Contact" value={`${selected.contact.phone ?? "No telephone number"} · ${selected.contact.email}`} />
            <Cell label="Vehicle" value={selected.vehicle} />
            <Cell label="Previous purchase history" value={selected.purchaseHistory} />
            <Cell label="Existing appointments" value={selected.appointments} />
            <Cell label="Known part exchange" value={selected.partExchange} />
          </div>
          <List label="Previous enquiries" items={selected.previousEnquiries} />
          <List label="Important previous notes" items={selected.notes} />
        </InfoCard>
        <InfoCard title="Current Objective">
          <div className="rounded-2xl border border-line bg-paper p-5 text-xl font-semibold">{selected.objective}</div>
          <List label="Important customer facts" items={selected.briefing.facts} />
          <List label="Questions still unanswered" items={selected.briefing.unanswered} />
        </InfoCard>
      </div>

      <InfoCard title="Intelligence Briefing">
        <div className="grid grid-cols-3 gap-4">
          <BriefBlock title="Suggested call direction" body={selected.briefing.callDirection} />
          <BriefBlock title="Potential objections" body={selected.briefing.objections.join(" · ")} />
          <BriefBlock title="Topics requiring care" body={selected.briefing.care.join(" · ")} />
        </div>
        <List label="Relevant vehicle facts" items={selected.briefing.vehicleFacts} />
      </InfoCard>

      <InfoCard title="Communication Strategies">
        <div className="mb-4 grid grid-cols-3 gap-3">
          {selected.strategies.map((item, index) => (
            <button
              key={item.name}
              data-testid={`strategy-${item.name.toLowerCase().replaceAll(" ", "-")}`}
              onClick={() => selectStrategy(index)}
              className={`focus-ring rounded-2xl border p-4 text-left transition ${
                selectedStrategy === index ? "border-gold bg-goldSoft" : "border-line bg-paper hover:border-gold/50"
              }`}
            >
              <p className="font-semibold">{item.name}</p>
              <p className="mt-2 text-sm leading-5 text-muted">{item.objective}</p>
            </button>
          ))}
        </div>
        <div className="rounded-2xl border border-line bg-paper p-5">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <p className="text-lg font-semibold">{strategy.name}</p>
              <p className="mt-1 text-sm text-muted">{strategy.why}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-line bg-card px-3 py-1 text-sm">{strategy.channel}</span>
              <StatusPill status={strategy.compliance} />
            </div>
          </div>
          {editing ? (
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="focus-ring min-h-44 w-full rounded-2xl border border-line bg-card p-4 leading-7 text-ink"
            />
          ) : (
            <p className="min-h-44 whitespace-pre-wrap rounded-2xl border border-line bg-card p-4 leading-7 text-ink">
              {shownMessage}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-3">
            <ActionButton icon={Phone} label="Call Customer" />
            <ActionButton testId="edit-send" icon={Edit3} label={editing ? "Save Edit" : "Edit and Send"} onClick={editing ? sendReply : startEditing} />
            <ActionButton icon={Copy} label="Copy Reply" onClick={() => navigator.clipboard?.writeText(shownMessage)} />
            <ActionButton testId="request-review" icon={FileCheck2} label="Request Manager Review" onClick={requestReview} />
            <ActionButton icon={Clock3} label="Snooze" />
            <ActionButton icon={Check} label="Mark Action Complete" />
            <button
              data-testid="simulate-send"
              onClick={sendReply}
              className="focus-ring ml-auto inline-flex items-center gap-2 rounded-xl bg-graphite px-4 py-3 text-sm font-medium text-white hover:bg-graphiteSoft"
            >
              <Send className="h-4 w-4" />
              Select and Simulate Send
            </button>
          </div>
          {sentLog.length > 0 && (
            <div className="mt-4 rounded-xl bg-sage/10 px-4 py-3 text-sm text-sage">{sentLog[0]}</div>
          )}
        </div>
      </InfoCard>
    </section>
  );
}

function ComplianceScreen({
  sarah,
  reviewState,
  setReviewState,
  openSarah
}: {
  sarah: Enquiry;
  reviewState: Record<string, string>;
  setReviewState: (value: Record<string, string>) => void;
  openSarah: () => void;
}) {
  const complianceCase = sarah.complianceCase!;
  const blocked = {
    riskReason: "Blocked wording examples are shown for reviewer training and are not sent.",
    triggered: ["guaranteed acceptance", "best finance option for you", "only available today"],
    reviewer: "Blocked by policy",
    original: "Can you do this Sportage for £250 a month?",
    proposed:
      "We can guarantee finance acceptance and this is definitely the best finance option for you if you act today.",
    history: ["09:05 Blocked example generated for safety demonstration"]
  };

  return (
    <div className="grid grid-cols-[1fr_380px] gap-6">
      <section className="space-y-5">
        <InfoCard title="Compliance Shield">
          <p className="leading-7 text-muted">
            Suggested communications are screened for risk signals and routed for human or Business Manager review when needed.
            This prototype does not claim to guarantee FCA compliance.
          </p>
          <div className="mt-5 grid grid-cols-4 gap-3">
            {(["Safe to Send", "Human Review Required", "Business Manager Review Required", "Blocked"] as ComplianceStatus[]).map(
              (status) => (
                <div key={status} className={`rounded-2xl border p-4 text-sm font-semibold ${statusColours[status]}`}>
                  {status}
                </div>
              )
            )}
          </div>
        </InfoCard>
        <ReviewCase
          title="Sarah Jones Finance Enquiry"
          customer={sarah.customer}
          status={sarah.compliance}
          item={complianceCase}
          state={reviewState[sarah.id]}
          onApprove={() => setReviewState({ ...reviewState, [sarah.id]: "Approved by Business Manager" })}
          onReject={() => setReviewState({ ...reviewState, [sarah.id]: "Rejected for rewrite" })}
          openEnquiry={openSarah}
        />
        <ReviewCase
          title="Blocked Example"
          customer="Training sample"
          status="Blocked"
          item={blocked}
          state={reviewState.blocked}
          onApprove={() => setReviewState({ ...reviewState, blocked: "Cannot approve blocked wording" })}
          onReject={() => setReviewState({ ...reviewState, blocked: "Rejected as blocked" })}
        />
      </section>
      <InfoCard title="Simulated Rules">
        <List
          label="Review required when wording discusses"
          items={[
            "Finance",
            "APR",
            "Monthly payments",
            "Credit approval",
            "Affordability",
            "Commission",
            "Lenders",
            "PCP",
            "HP",
            "Negative equity",
            "Vulnerable customers"
          ]}
        />
        <List
          label="Blocked examples include"
          items={[
            "Guaranteed finance acceptance",
            "Unsupported vehicle claims",
            "Misleading urgency",
            "Financial recommendations",
            "Claims that cannot be verified"
          ]}
        />
      </InfoCard>
    </div>
  );
}

function ReviewCase({
  title,
  customer,
  status,
  item,
  state,
  onApprove,
  onReject,
  openEnquiry
}: {
  title: string;
  customer: string;
  status: ComplianceStatus;
  item: ComplianceCase;
  state?: string;
  onApprove: () => void;
  onReject: () => void;
  openEnquiry?: () => void;
}) {
  return (
    <div className="rounded-3xl border border-line bg-card p-6 shadow-soft">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.16em] text-gold">{customer}</p>
          <h3 className="mt-2 text-2xl font-semibold">{title}</h3>
        </div>
        <StatusPill status={status} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Cell label="Risk reason" value={item.riskReason} />
        <Cell label="Reviewer required" value={item.reviewer} />
        <Cell label="Triggered wording" value={item.triggered.join(", ")} />
        <Cell label="Audit history" value={item.history.join(" · ")} />
      </div>
      <div className="mt-5 grid grid-cols-2 gap-4">
        <BriefBlock title="Original message" body={item.original} />
        <BriefBlock title="Proposed communication" body={item.proposed} />
      </div>
      <div className="mt-5 flex gap-3">
        <ActionButton testId={`approve-${customer.toLowerCase().replaceAll(" ", "-")}`} icon={Check} label="Approve" onClick={onApprove} />
        <ActionButton testId={`reject-${customer.toLowerCase().replaceAll(" ", "-")}`} icon={X} label="Reject" onClick={onReject} />
        {openEnquiry && <ActionButton icon={ArrowRight} label="Open enquiry" onClick={openEnquiry} />}
        {state && <span className="rounded-xl bg-paper px-4 py-3 text-sm text-muted">{state}</span>}
      </div>
    </div>
  );
}

function FollowUpsScreen({
  followUps,
  completeFollowUp,
  snoozeFollowUp
}: {
  followUps: FollowUp[];
  completeFollowUp: (id: string) => void;
  snoozeFollowUp: (id: string) => void;
}) {
  const buckets: FollowUp["bucket"][] = ["Due now", "Due today", "Overdue", "Waiting for customer", "Completed"];

  return (
    <div className="grid grid-cols-5 gap-4">
      {buckets.map((bucket) => (
        <section key={bucket} className="min-h-[620px] rounded-3xl border border-line bg-card p-4 shadow-soft">
          <h3 className="mb-4 text-lg font-semibold">{bucket}</h3>
          <div className="space-y-3">
            {followUps
              .filter((item) => item.bucket === bucket)
              .map((item) => (
                <div key={item.id} className="rounded-2xl border border-line bg-paper p-4">
                  <p className="font-semibold">{item.customer}</p>
                  <p className="mt-1 text-sm text-muted">{item.vehicle}</p>
                  <p className="mt-3 text-sm leading-5">{item.reason}</p>
                  <div className="mt-4 space-y-2 text-sm text-muted">
                    <p>Assigned: {item.assigned}</p>
                    <p>Due: {item.due}</p>
                    <p>{item.action}</p>
                  </div>
                  {bucket !== "Completed" && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      <SmallButton testId={`complete-${item.id}`} label="Complete" onClick={() => completeFollowUp(item.id)} />
                      <SmallButton testId={`snooze-${item.id}`} label="Snooze" onClick={() => snoozeFollowUp(item.id)} />
                      <SmallButton label="Reassign request" />
                    </div>
                  )}
                </div>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function ManagerScreen({ openEnquiry }: { openEnquiry: (id: string) => void }) {
  const items = [
    ["Enquiries outside response policy", "Robert Green and Laura Wilson are waiting beyond the configured SLA."],
    ["Promised callbacks missed", "Peter Hughes is 42 minutes overdue for a promised callback."],
    ["Staff carrying excessive unresolved work", "Jake Ellis has six unresolved items, including one review-required finance enquiry."],
    ["Communications awaiting review", "Sarah Jones requires Business Manager review before finance wording is sent."],
    ["Customers who recently re-engaged", "Laura Wilson returned after three previous practical enquiries."],
    ["Appointments requiring confirmation", "Emily Carter’s Saturday viewing needs a confirmed time."]
  ];

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-3 gap-4">
        {items.map(([title, body]) => (
          <div key={title} className="rounded-3xl border border-line bg-card p-5 shadow-soft">
            <p className="font-semibold">{title}</p>
            <p className="mt-3 leading-6 text-muted">{body}</p>
          </div>
        ))}
      </section>
      <section className="rounded-3xl border border-line bg-card p-6 shadow-soft">
        <h3 className="text-2xl font-semibold">Early-stage Intelligence</h3>
        <div className="mt-5 grid grid-cols-3 gap-4">
          <BriefBlock title="Observed behaviour" body="Jess responds faster than Jake for similar enquiry types." />
          <BriefBlock title="Conversation pattern" body="Jess usually asks about the customer’s current vehicle before proposing figures." />
          <BriefBlock
            title="Evidence boundary"
            body="More evidence is required before concluding that this behaviour causes higher conversion."
          />
        </div>
      </section>
      <div className="flex gap-3">
        <ActionButton icon={FileCheck2} label="Review Sarah finance wording" onClick={() => openEnquiry("sarah-jones")} />
        <ActionButton icon={UserRoundCheck} label="Open Laura re-engagement" onClick={() => openEnquiry("laura-wilson")} />
      </div>
    </div>
  );
}

function DnaScreen({
  dna,
  setDna
}: {
  dna: {
    approach: string;
    sales: string[];
    tone: string[];
    openingHours: string;
    responseSla: string;
    escalation: string;
    review: string;
    outOfHours: string;
    callback: string;
  };
  setDna: (dna: {
    approach: string;
    sales: string[];
    tone: string[];
    openingHours: string;
    responseSla: string;
    escalation: string;
    review: string;
    outOfHours: string;
    callback: string;
  }) => void;
}) {
  const approaches = [
    "Call first",
    "Email acknowledgement before call",
    "Email first when no telephone number exists",
    "Manual only",
    "Automatic acknowledgement outside working hours"
  ];
  const sales = [
    "Appointment before negotiation",
    "Rapport before discussing figures",
    "Ask about part exchange early",
    "Finance discussion handled by Business Manager",
    "Manager approval required for discounts"
  ];
  const tones = ["Professional", "Warm", "Direct", "Premium", "Family-owned", "Concise"];

  const toggle = (group: "sales" | "tone", value: string) => {
    const current = dna[group];
    setDna({ ...dna, [group]: current.includes(value) ? current.filter((item) => item !== value) : [...current, value] });
  };

  return (
    <div className="grid grid-cols-[1fr_420px] gap-6">
      <section className="space-y-5">
        <InfoCard title="Communication Approach">
          <div className="grid grid-cols-2 gap-3">
            {approaches.map((item) => (
              <button
                key={item}
                data-testid={`approach-${item.toLowerCase().replaceAll(" ", "-")}`}
                onClick={() => setDna({ ...dna, approach: item })}
                className={`focus-ring rounded-2xl border p-4 text-left ${
                  dna.approach === item ? "border-gold bg-goldSoft" : "border-line bg-paper"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </InfoCard>
        <InfoCard title="Sales Preferences">
          <ToggleGrid items={sales} selected={dna.sales} onToggle={(item) => toggle("sales", item)} />
        </InfoCard>
        <InfoCard title="Brand Tone">
          <ToggleGrid items={tones} selected={dna.tone} onToggle={(item) => toggle("tone", item)} />
        </InfoCard>
      </section>
      <InfoCard title="Operational Rules">
        <EditableField label="Opening hours" value={dna.openingHours} onChange={(openingHours) => setDna({ ...dna, openingHours })} />
        <EditableField label="Response SLA" value={dna.responseSla} onChange={(responseSla) => setDna({ ...dna, responseSla })} />
        <EditableField label="Escalation timing" value={dna.escalation} onChange={(escalation) => setDna({ ...dna, escalation })} />
        <EditableField label="Manager-review requirements" value={dna.review} onChange={(review) => setDna({ ...dna, review })} />
        <EditableField label="Out-of-hours behaviour" value={dna.outOfHours} onChange={(outOfHours) => setDna({ ...dna, outOfHours })} />
        <EditableField label="Callback policy" value={dna.callback} onChange={(callback) => setDna({ ...dna, callback })} />
      </InfoCard>
    </div>
  );
}

function IntegrationsScreen() {
  return (
    <div className="grid grid-cols-3 gap-5">
      {futureIntegrations.map((item) => (
        <div key={item} className="rounded-3xl border border-line bg-card p-6 shadow-soft">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-paper text-gold">
            <Plug className="h-5 w-5" />
          </div>
          <h3 className="text-xl font-semibold">{item}</h3>
          <p className="mt-3 text-muted">Prototype Only · Not Connected</p>
          <button className="focus-ring mt-6 rounded-xl border border-line px-4 py-3 text-sm text-muted">View future setup</button>
        </div>
      ))}
    </div>
  );
}

function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-line bg-card p-6 shadow-soft">
      <h3 className="mb-5 text-xl font-semibold">{title}</h3>
      {children}
    </section>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">{label}</p>
      <p className="mt-1 leading-6 text-ink">{value}</p>
    </div>
  );
}

function List({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="mt-5">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">{label}</p>
      <div className="mt-3 space-y-2">
        {items.map((item) => (
          <div key={item} className="rounded-xl border border-line bg-paper px-3 py-2 text-sm leading-5 text-muted">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function BriefBlock({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-line bg-paper p-4">
      <p className="text-sm font-semibold">{title}</p>
      <p className="mt-2 text-sm leading-6 text-muted">{body}</p>
    </div>
  );
}

function StatusPill({ status }: { status: ComplianceStatus }) {
  return <span className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${statusColours[status]}`}>{status}</span>;
}

function ActionButton({
  icon: Icon,
  label,
  onClick,
  testId
}: {
  icon: React.ElementType;
  label: string;
  onClick?: () => void;
  testId?: string;
}) {
  return (
    <button
      data-testid={testId}
      onClick={onClick}
      className="focus-ring inline-flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-3 text-sm font-medium text-ink hover:border-gold/55"
    >
      <Icon className="h-4 w-4 text-gold" />
      {label}
    </button>
  );
}

function SmallButton({ label, onClick, testId }: { label: string; onClick?: () => void; testId?: string }) {
  return (
    <button
      data-testid={testId}
      onClick={onClick}
      className="focus-ring rounded-lg border border-line bg-card px-3 py-2 text-xs text-muted hover:border-gold/60"
    >
      {label}
    </button>
  );
}

function ToggleGrid({ items, selected, onToggle }: { items: string[]; selected: string[]; onToggle: (item: string) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {items.map((item) => (
        <button
          key={item}
          onClick={() => onToggle(item)}
          className={`focus-ring flex items-center gap-3 rounded-2xl border p-4 text-left ${
            selected.includes(item) ? "border-gold bg-goldSoft" : "border-line bg-paper"
          }`}
        >
          <span
            className={`flex h-5 w-5 items-center justify-center rounded border ${
              selected.includes(item) ? "border-gold bg-gold text-graphite" : "border-line bg-card"
            }`}
          >
            {selected.includes(item) && <Check className="h-3 w-3" />}
          </span>
          {item}
        </button>
      ))}
    </div>
  );
}

function EditableField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="mb-4 block">
      <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="focus-ring mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3 text-sm text-ink"
      />
    </label>
  );
}
