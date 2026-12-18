import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

const A = (f: string) => `/assets/${f}`;
const ic = {
  home: A("139f924eb07a03d3.svg"),
  homeOff: A("c22bd2e9b81c8053.svg"),
  ticket: A("d48e268f9ab0b3ea.svg"),
  ticketOn: A("f3a5974900f09845.svg"),
  help: A("4fb488c9c713a00a.svg"),
  pinSm: A("b7f9aef00eeb8e6f.svg"),
  clockSm: A("840862c3236dc1f4.svg"),
  dotGreen: A("fca9904e01ca1744.svg"),
  dotAmber: A("a036077d9adc0247.svg"),
  pinTop: A("5165a6f739581b46.svg"),
  chevd: A("bf6f2a5906b8808f.svg"),
  globe: A("88296b3e327424ca.svg"),
  search: A("fcd326746c9ef1ed.svg"),
  pill: A("47b59541d64c3d90.svg"),
  smile: A("a42ae42b1ddc36c4.svg"),
  heart: A("c0831259aa6e8a0e.svg"),
  hpulse: A("427bda40ffc9fa16.svg"),
  chevl: A("8da502d21192ea91.svg"),
  pin: A("8aa298283a542f09.svg"),
  clock: A("a222d07fc896f24a.svg"),
  user: A("36553e53738de501.svg"),
  card: A("5369e63073c59828.svg"),
  info: A("4892f7d84648157f.svg"),
  alertSm: A("b830a12436a005c6.svg"),
  check: A("b4bf907d4ea2623b.svg"),
  checkc: A("3f38f234da9b480d.svg"),
  clockW: A("83b4e4cba9cc0102.svg"),
  checkcGreen: A("7ca12249bff93a69.svg"),
  alert: A("160fb80958b61f28.svg"),
};

const EN: Record<string, string> = {
  "বিশেষজ্ঞ": "Specialties",
  "খুঁজুন": "Search",
  "শিডিউল": "Schedule",
  "প্রোফাইল": "Profile",
  "প্রধান মেনু": "Main menu",
  "আমার ডাক্তার থেকে সরান": "Remove from My Doctor",
  "আমার ডাক্তারে যোগ করুন": "Add to My Doctor",
  "আমার ডাক্তার থেকে সরানো হয়েছে": "Removed from My Doctor",
  "আমার ডাক্তারে যোগ হয়েছে": "Added to My Doctor",
  "কোনো ডাক্তার সেভ করা নেই": "No saved doctors",
  "ডাক্তারের কার্ডে হার্ট চিহ্নে চাপ দিন, তাহলে এখানে দ্রুত খুঁজে পাবেন।": "Tap the heart on a doctor's card to find them here quickly.",
  "দয়া করে আপনার নাম লিখুন": "Please enter your name",
  "প্রোফাইল সেভ হয়েছে": "Profile saved",
  "নাম যোগ করুন": "Add your name",
  "মোবাইল নম্বর যোগ করুন": "Add mobile number",
  "ব্যক্তিগত তথ্য": "Personal info",
  "আপনার নাম": "Your name",
  "নিজের জন্য সিরিয়াল নিলে এই তথ্য আগে থেকে বসে যাবে": "Used to prefill bookings made for yourself",
  "সেভ করুন": "Save",
  "সেটিংস": "Settings",
  "ভাষা": "Language",
  "জেলা": "District",
  "সাহায্য ও প্রশ্ন": "Help & FAQ",
  "বাগেরহাট": "Bagerhat",
  "বান্দরবান": "Bandarban",
  "বরগুনা": "Barguna",
  "বরিশাল": "Barishal",
  "ভোলা": "Bhola",
  "ব্রাহ্মণবাড়িয়া": "Brahmanbaria",
  "চাঁদপুর": "Chandpur",
  "চাঁপাইনবাবগঞ্জ": "Chapai Nawabganj",
  "চট্টগ্রাম": "Chattogram",
  "চুয়াডাঙ্গা": "Chuadanga",
  "কুমিল্লা": "Cumilla",
  "কক্সবাজার": "Cox's Bazar",
  "ঢাকা": "Dhaka",
  "দিনাজপুর": "Dinajpur",
  "ফরিদপুর": "Faridpur",
  "ফেনী": "Feni",
  "গাইবান্ধা": "Gaibandha",
  "গাজীপুর": "Gazipur",
  "গোপালগঞ্জ": "Gopalganj",
  "হবিগঞ্জ": "Habiganj",
  "জামালপুর": "Jamalpur",
  "যশোর": "Jashore",
  "ঝালকাঠি": "Jhalokathi",
  "ঝিনাইদহ": "Jhenaidah",
  "জয়পুরহাট": "Joypurhat",
  "খাগড়াছড়ি": "Khagrachhari",
  "খুলনা": "Khulna",
  "কিশোরগঞ্জ": "Kishoreganj",
  "কুড়িগ্রাম": "Kurigram",
  "কুষ্টিয়া": "Kushtia",
  "লক্ষ্মীপুর": "Lakshmipur",
  "লালমনিরহাট": "Lalmonirhat",
  "মাদারীপুর": "Madaripur",
  "মাগুরা": "Magura",
  "মানিকগঞ্জ": "Manikganj",
  "মেহেরপুর": "Meherpur",
  "মৌলভীবাজার": "Moulvibazar",
  "মুন্সীগঞ্জ": "Munshiganj",
  "ময়মনসিংহ": "Mymensingh",
  "নওগাঁ": "Naogaon",
  "নড়াইল": "Narail",
  "নারায়ণগঞ্জ": "Narayanganj",
  "নরসিংদী": "Narsingdi",
  "নাটোর": "Natore",
  "নেত্রকোণা": "Netrokona",
  "নীলফামারী": "Nilphamari",
  "নোয়াখালী": "Noakhali",
  "পাবনা": "Pabna",
  "পঞ্চগড়": "Panchagarh",
  "পটুয়াখালী": "Patuakhali",
  "পিরোজপুর": "Pirojpur",
  "রাজবাড়ী": "Rajbari",
  "রাজশাহী": "Rajshahi",
  "রাঙ্গামাটি": "Rangamati",
  "রংপুর": "Rangpur",
  "সাতক্ষীরা": "Satkhira",
  "শরীয়তপুর": "Shariatpur",
  "শেরপুর": "Sherpur",
  "সিরাজগঞ্জ": "Sirajganj",
  "সুনামগঞ্জ": "Sunamganj",
  "সিলেট": "Sylhet",
  "টাঙ্গাইল": "Tangail",
  "ঠাকুরগাঁও": "Thakurgaon",
  "জেলা বেছে নিন": "Choose district",
  "জেলার নাম লিখুন": "Search district",
  "কোনো জেলা পাওয়া যায়নি": "No district found",
  "বন্ধ করুন": "Close",
  "এই জেলায় এখনো কোনো ডাক্তার যুক্ত হয়নি।": "No doctors have been added in this district yet.",
  "বগুড়ার ডাক্তার দেখুন": "See doctors in Bogura",
  "অন্য কারো জন্য": "For someone else",
  "অভিজ্ঞতা": "Experience",
  "আনুমানিক অপেক্ষা": "Estimated wait",
  "আনুমানিক সময়": "Estimated time",
  "আপনার বাছাই": "Your pick",
  "আপনার মোবাইল নম্বর (বুকিংকারী)": "Your mobile number (booker)",
  "আপনার সিরিয়াল": "Your serial",
  "আপনার সিরিয়াল নম্বর": "Your serial number",
  "আপনি": "You",
  "আমাকেও রিমাইন্ডার পাঠান": "Send me reminders too",
  "আমি নিজেই চেম্বারে যাব": "I will visit the chamber myself",
  "আসসালামু আলাইকুম": "Assalamu Alaikum",
  "এখন আপনার পালা! চেম্বারে প্রবেশ করুন": "It's your turn! Please enter the chamber",
  "এখন চলছে": "Now serving",
  "এলাকা: বগুড়া": "Area: Bogura",
  "এসএমএসে বুকিং নম্বর পাঠানো হয়েছে। স্ক্রিনশট নিয়ে রাখতে পারেন।": "Your booking number has been sent by SMS. You can take a screenshot too.",
  "এসএমএসে “আসছি” জানাবেন": "Reply “Coming” by SMS",
  "কম দেখুন": "Show less",
  "কাছের ডাক্তার": "Nearby doctors",
  "কার জন্য সিরিয়াল নিচ্ছেন?": "Who is this serial for?",
  "কোন ডাক্তার দেখাতে চান?": "Which doctor do you want to see?",
  "কোন দিন যাবেন?": "Which day will you go?",
  "কোনো ডাক্তার পাওয়া যায়নি। অন্য নাম লিখে দেখুন।": "No doctors found. Try another name.",
  "কোনো সক্রিয় সিরিয়াল নেই": "No active serial",
  "খালি": "Available",
  "চেম্বার": "Chamber",
  "চেম্বারে ফোন করুন": "Call the chamber",
  "ডাক্তার খুঁজুন": "Find a doctor",
  "ডাক্তার বা রোগের নাম লিখুন": "Search doctor or condition",
  "ডাক্তার বেছে নিয়ে সিরিয়াল নিন, তারপর এখানে লাইভ অবস্থা দেখতে পাবেন।": "Pick a doctor and book a serial, then track it live here.",
  "ডাক্তার সময়মতো চলছেন": "Doctor is running on time",
  "দিন": "Day",
  "দিন ও সিরিয়াল": "Day & serial",
  "না, সিরিয়াল রাখুন": "No, keep my serial",
  "নিজের জন্য": "For myself",
  "পরের ধাপ": "Next step",
  "পিছনে যান": "Go back",
  "পুরো নাম লিখুন": "Enter full name",
  "বগুড়া": "Bogura",
  "বাবা-মা বা পরিবারের সদস্যের জন্য": "For parents or family members",
  "বুক হয়ে গেছে": "Booked",
  "বুকিং নিশ্চিতকরণ এই নম্বরে আসবে": "Booking confirmation will be sent here",
  "ভিজিট ফি": "Visit fee",
  "ভিজিটিং সময়": "Visiting hours",
  "মিনিট": "min",
  "মুছুন": "Clear",
  "যেমন: মোছাঃ রহিমা বেগম": "e.g. Mst. Rahima Begum",
  "রাস্তা দেখুন (ম্যাপ)": "Get directions (map)",
  "রোগীর তথ্য": "Patient info",
  "রোগীর নাম": "Patient name",
  "লাইভ সিরিয়াল দেখুন": "View live serial",
  "শনিবার, ১৯ ডিসেম্বর": "Saturday, 19 December",
  "সব দেখুন": "See all",
  "সময় দেখে যাবেন": "Go at your time",
  "সিরিয়াল": "Serial",
  "সিরিয়াল নম্বরের সাথে আপনার আনুমানিক সময় দেওয়া হবে ঘণ্টার পর ঘণ্টা বসে থাকতে হবে না।": "You get an estimated time with your serial number — no more waiting for hours.",
  "সিরিয়াল নিন": "Book serial",
  "সিরিয়াল নিশ্চিত করুন": "Confirm serial",
  "সিরিয়াল নিশ্চিত হয়েছে!": "Serial confirmed!",
  "সিরিয়াল বাছাই করুন": "Select a serial",
  "সিরিয়াল বাতিল করবেন?": "Cancel this serial?",
  "সিরিয়াল বাতিল করা হয়েছে": "Serial cancelled",
  "সিরিয়াল বাতিল করুন": "Cancel serial",
  "সিরিয়াল বেছে নিন": "Choose a serial",
  "সিরিয়ালের আগে একটি এসএমএস যাবে। উত্তর না এলে সিরিয়াল অন্যকে দেওয়া হতে পারে।": "You'll get an SMS before your turn. If there's no reply, the serial may go to someone else.",
  "সিরিয়ালের আগে এসএমএস পাবেন": "You'll get an SMS before your turn",
  "হেল্পলাইনে ফোন করুন (১৬২৬৩)": "Call helpline (16263)",
  "হোমে ফিরে যান": "Back to home",
  "হ্যাঁ, বাতিল করুন": "Yes, cancel",
  "০১XXX-XXXXXX": "01XXX-XXXXXX",
  "“আসছি” বা “আসছি না” জানালে আপনার সিরিয়াল সুরক্ষিত থাকবে।": "Reply “Coming” or “Not coming” to keep your serial safe.",
  "ডা. মোঃ রফিকুল ইসলাম": "Dr. Md. Rafiqul Islam",
  "মেডিসিন ও ডায়াবেটিস বিশেষজ্ঞ": "Medicine & Diabetes Specialist",
  "এমবিবিএস, এফসিপিএস (মেডিসিন)": "MBBS, FCPS (Medicine)",
  "রহমান ক্লিনিক, সাতমাথা মোড়, বগুড়া": "Rahman Clinic, Satmatha Mor, Bogura",
  "রহমান ক্লিনিক, সাতমাথা, বগুড়া": "Rahman Clinic, Satmatha, Bogura",
  "শনি–বৃহঃ · বিকাল ৪টা – রাত ৯টা": "Sat–Thu · 4 PM – 9 PM",
  "শনি–বৃহঃ, বিকাল ৪টা – রাত ৯টা (শুক্রবার বন্ধ)": "Sat–Thu, 4 PM – 9 PM (closed Friday)",
  "২০ বছরের বেশি": "20+ years",
  "মেডিসিন": "Medicine",
  "হৃদরোগ": "Cardiology",
  "ডায়াবেটিস": "Diabetes",
  "ডা. নুসরাত জাহান": "Dr. Nusrat Jahan",
  "গাইনি ও প্রসূতি বিশেষজ্ঞ": "Gynae & Obstetrics Specialist",
  "এমবিবিএস, এমএস (গাইনি)": "MBBS, MS (Gynae)",
  "নবজীবন ক্লিনিক, ঠনঠনিয়া, বগুড়া": "Nobojibon Clinic, Thanthania, Bogura",
  "রবি–বৃহঃ · সন্ধ্যা ৬টা – রাত ৯টা": "Sun–Thu · 6 PM – 9 PM",
  "রবি–বৃহঃ, সন্ধ্যা ৬টা – রাত ৯টা (শুক্র ও শনি বন্ধ)": "Sun–Thu, 6 PM – 9 PM (closed Fri & Sat)",
  "১২ বছরের বেশি": "12+ years",
  "স্ত্রী রোগ": "Gynaecology",
  "শিশু রোগ": "Paediatrics",
  "শনি": "Sat",
  "রবি": "Sun",
  "সোম": "Mon",
  "মঙ্গল": "Tue",
  "বুধ": "Wed",
  "শনিবার": "Saturday",
  "রবিবার": "Sunday",
  "সোমবার": "Monday",
  "মঙ্গলবার": "Tuesday",
  "বুধবার": "Wednesday",
  "হোম": "Home",
  "আমার সিরিয়াল": "My serial",
  "সাহায্য": "Help",
  "খালি সিরিয়াল": "Free serials",
  "প্রতি রোগী গড়ে": "Avg. per patient",
  "মোবাইল নম্বর": "Mobile number",
  "রোগীর মোবাইল নম্বর": "Patient's mobile number",
  "এই নম্বরে বুকিং ও রিমাইন্ডার এসএমএস যাবে": "Booking and reminder SMS will go to this number",
  "এই নম্বরে রিমাইন্ডার এসএমএস যাবে": "Reminder SMS will go to this number",
  "দয়া করে রোগীর নাম লিখুন": "Please enter the patient's name",
  "সঠিক ১১ সংখ্যার মোবাইল নম্বর লিখুন": "Enter a valid 11-digit mobile number",
  "ডাক্তার": "Doctor",
  "তারিখ": "Date",
  "রোগী": "Patient",
  "বুকিং নং": "Booking no.",
  "কিভাবে সিরিয়াল নেব?": "How do I book a serial?",
  "হোম থেকে ডাক্তার বেছে নিন, দিন ও খালি সিরিয়াল নির্বাচন করুন, রোগীর তথ্য দিয়ে নিশ্চিত করুন।": "Pick a doctor from Home, choose a day and free serial, then enter patient info and confirm.",
  "ভিজিট ফি কখন দেব?": "When do I pay the visit fee?",
  "ভিজিট ফি চেম্বারে গিয়ে সরাসরি দিতে হবে।": "Pay the visit fee directly at the chamber.",
  "সিরিয়াল বাতিল করা যাবে?": "Can I cancel a serial?",
  "হ্যাঁ, “আমার সিরিয়াল” থেকে যে কোনো সময় বাতিল করতে পারবেন।": "Yes, you can cancel anytime from “My serial”.",
  "আনুমানিক সময় কিভাবে হিসাব হয়?": "How is the estimated time calculated?",
  "প্রতি রোগীর গড় সময় ১২ মিনিট ধরে আপনার সময় হিসাব করা হয়।": "It assumes an average of 12 minutes per patient.",
  "ডাক্তারের তথ্য": "Doctor info",
  "বুকিং নিশ্চিত": "Booking confirmed",
  "লাইভ সিরিয়াল": "Live serial",
};

const DISTRICTS: [string, string][] = [
  ["বাগেরহাট", "Bagerhat"],
  ["বান্দরবান", "Bandarban"],
  ["বরগুনা", "Barguna"],
  ["বরিশাল", "Barishal"],
  ["ভোলা", "Bhola"],
  ["বগুড়া", "Bogura"],
  ["ব্রাহ্মণবাড়িয়া", "Brahmanbaria"],
  ["চাঁদপুর", "Chandpur"],
  ["চাঁপাইনবাবগঞ্জ", "Chapai Nawabganj"],
  ["চট্টগ্রাম", "Chattogram"],
  ["চুয়াডাঙ্গা", "Chuadanga"],
  ["কুমিল্লা", "Cumilla"],
  ["কক্সবাজার", "Cox's Bazar"],
  ["ঢাকা", "Dhaka"],
  ["দিনাজপুর", "Dinajpur"],
  ["ফরিদপুর", "Faridpur"],
  ["ফেনী", "Feni"],
  ["গাইবান্ধা", "Gaibandha"],
  ["গাজীপুর", "Gazipur"],
  ["গোপালগঞ্জ", "Gopalganj"],
  ["হবিগঞ্জ", "Habiganj"],
  ["জামালপুর", "Jamalpur"],
  ["যশোর", "Jashore"],
  ["ঝালকাঠি", "Jhalokathi"],
  ["ঝিনাইদহ", "Jhenaidah"],
  ["জয়পুরহাট", "Joypurhat"],
  ["খাগড়াছড়ি", "Khagrachhari"],
  ["খুলনা", "Khulna"],
  ["কিশোরগঞ্জ", "Kishoreganj"],
  ["কুড়িগ্রাম", "Kurigram"],
  ["কুষ্টিয়া", "Kushtia"],
  ["লক্ষ্মীপুর", "Lakshmipur"],
  ["লালমনিরহাট", "Lalmonirhat"],
  ["মাদারীপুর", "Madaripur"],
  ["মাগুরা", "Magura"],
  ["মানিকগঞ্জ", "Manikganj"],
  ["মেহেরপুর", "Meherpur"],
  ["মৌলভীবাজার", "Moulvibazar"],
  ["মুন্সীগঞ্জ", "Munshiganj"],
  ["ময়মনসিংহ", "Mymensingh"],
  ["নওগাঁ", "Naogaon"],
  ["নড়াইল", "Narail"],
  ["নারায়ণগঞ্জ", "Narayanganj"],
  ["নরসিংদী", "Narsingdi"],
  ["নাটোর", "Natore"],
  ["নেত্রকোণা", "Netrokona"],
  ["নীলফামারী", "Nilphamari"],
  ["নোয়াখালী", "Noakhali"],
  ["পাবনা", "Pabna"],
  ["পঞ্চগড়", "Panchagarh"],
  ["পটুয়াখালী", "Patuakhali"],
  ["পিরোজপুর", "Pirojpur"],
  ["রাজবাড়ী", "Rajbari"],
  ["রাজশাহী", "Rajshahi"],
  ["রাঙ্গামাটি", "Rangamati"],
  ["রংপুর", "Rangpur"],
  ["সাতক্ষীরা", "Satkhira"],
  ["শরীয়তপুর", "Shariatpur"],
  ["শেরপুর", "Sherpur"],
  ["সিরাজগঞ্জ", "Sirajganj"],
  ["সুনামগঞ্জ", "Sunamganj"],
  ["সিলেট", "Sylhet"],
  ["টাঙ্গাইল", "Tangail"],
  ["ঠাকুরগাঁও", "Thakurgaon"],
];

let L: "bn" | "en" = "bn";
const tr = (b: string, e: string) => (L === "en" ? e : b);
const t = (s: string) => (L === "en" ? (EN[s] ?? s) : s);

const bnDigits = "০১২৩৪৫৬৭৮৯";
const bn = (v: number | string) => (L === "en" ? String(v) : String(v).replace(/\d/g, (d) => bnDigits[+d]));
const toLatin = (s: string) => s.replace(/[০-৯]/g, (d) => String(bnDigits.indexOf(d)));

function timeLabel(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const period = h < 12 ? "সকাল" : h < 18 ? "বিকাল" : h < 20 ? "সন্ধ্যা" : "রাত";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  if (L === "en") return `${h12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
  return `${period} ${bn(h12)}:${bn(String(m).padStart(2, "0"))}`;
}

type Doctor = {
  id: string;
  initial: string;
  name: string;
  specialty: string;
  degree: string;
  chamber: string;
  chamberShort: string;
  schedule: string;
  scheduleLong: string;
  experience: string;
  fee: number;
  start: number; // minutes from midnight of serial 1
  left: number;
  phone: string;
  tags: string[];
  district: string;
};

const BASE_DOCTORS: Doctor[] = [
  {
    id: "rafiq",
    initial: "র",
    name: "ডা. মোঃ রফিকুল ইসলাম",
    specialty: "মেডিসিন ও ডায়াবেটিস বিশেষজ্ঞ",
    degree: "এমবিবিএস, এফসিপিএস (মেডিসিন)",
    chamber: "রহমান ক্লিনিক, সাতমাথা মোড়, বগুড়া",
    chamberShort: "রহমান ক্লিনিক, সাতমাথা, বগুড়া",
    schedule: "শনি–বৃহঃ · বিকাল ৪টা – রাত ৯টা",
    scheduleLong: "শনি–বৃহঃ, বিকাল ৪টা – রাত ৯টা (শুক্রবার বন্ধ)",
    experience: "২০ বছরের বেশি",
    fee: 800,
    start: 16 * 60,
    left: 12,
    phone: "01712000000",
    district: "বগুড়া",
    tags: ["মেডিসিন", "হৃদরোগ", "ডায়াবেটিস"],
  },
  {
    id: "nusrat",
    initial: "ন",
    name: "ডা. নুসরাত জাহান",
    specialty: "গাইনি ও প্রসূতি বিশেষজ্ঞ",
    degree: "এমবিবিএস, এমএস (গাইনি)",
    chamber: "নবজীবন ক্লিনিক, ঠনঠনিয়া, বগুড়া",
    chamberShort: "নবজীবন ক্লিনিক, ঠনঠনিয়া, বগুড়া",
    schedule: "রবি–বৃহঃ · সন্ধ্যা ৬টা – রাত ৯টা",
    scheduleLong: "রবি–বৃহঃ, সন্ধ্যা ৬টা – রাত ৯টা (শুক্র ও শনি বন্ধ)",
    experience: "১২ বছরের বেশি",
    fee: 1000,
    start: 15 * 60 + 48,
    left: 3,
    phone: "01819000000",
    district: "বগুড়া",
    tags: ["স্ত্রী রোগ", "শিশু রোগ"],
  },
];

/* ---------- generated doctors: at least 3 per district ---------- */
const NAMES: [string, string][] = [
  ["মোঃ আরিফুল হক", "Md. Ariful Haque"], ["ফারহানা ইয়াসমিন", "Farhana Yasmin"], ["মোঃ কামরুল হাসান", "Md. Kamrul Hasan"],
  ["সাবরিনা আক্তার", "Sabrina Akter"], ["মোঃ মাহমুদুল করিম", "Md. Mahmudul Karim"], ["তানজিলা রহমান", "Tanzila Rahman"],
  ["মোঃ শফিকুল আলম", "Md. Shafiqul Alam"], ["নাসরিন সুলতানা", "Nasrin Sultana"], ["মোঃ জাহিদ হোসেন", "Md. Zahid Hossain"],
  ["রুমানা পারভীন", "Rumana Parvin"], ["মোঃ সাইফুল ইসলাম", "Md. Saiful Islam"], ["শারমিন জাহান", "Sharmin Jahan"],
  ["মোঃ আনোয়ার হোসেন", "Md. Anwar Hossain"], ["মাহবুবা খাতুন", "Mahbuba Khatun"], ["মোঃ রেজাউল করিম", "Md. Rezaul Karim"],
  ["ইশরাত জাহান", "Ishrat Jahan"], ["মোঃ তৌহিদুল ইসলাম", "Md. Tauhidul Islam"], ["সুমাইয়া হক", "Sumaiya Haque"],
  ["মোঃ নাজমুল হুদা", "Md. Nazmul Huda"], ["আফরোজা বেগম", "Afroza Begum"], ["মোঃ হাবিবুর রহমান", "Md. Habibur Rahman"],
  ["লায়লা আরজুমান্দ", "Laila Arjumand"], ["মোঃ মিজানুর রহমান", "Md. Mizanur Rahman"], ["নুসরাত ফারজানা", "Nusrat Farzana"],
];
const SPECS: { tag: string; bn: string; en: string; degBn: string; degEn: string }[] = [
  { tag: "মেডিসিন", bn: "মেডিসিন বিশেষজ্ঞ", en: "Medicine Specialist", degBn: "এমবিবিএস, এফসিপিএস (মেডিসিন)", degEn: "MBBS, FCPS (Medicine)" },
  { tag: "শিশু রোগ", bn: "শিশু রোগ বিশেষজ্ঞ", en: "Paediatrics Specialist", degBn: "এমবিবিএস, ডিসিএইচ", degEn: "MBBS, DCH" },
  { tag: "স্ত্রী রোগ", bn: "স্ত্রী রোগ ও প্রসূতি বিশেষজ্ঞ", en: "Gynae & Obstetrics Specialist", degBn: "এমবিবিএস, এফসিপিএস (গাইনি)", degEn: "MBBS, FCPS (Gynae)" },
  { tag: "হৃদরোগ", bn: "হৃদরোগ বিশেষজ্ঞ", en: "Cardiology Specialist", degBn: "এমবিবিএস, এমডি (কার্ডিওলজি)", degEn: "MBBS, MD (Cardiology)" },
];
const CLINICS: [string, string][] = [
  ["পপুলার ডায়াগনস্টিক সেন্টার", "Popular Diagnostic Centre"], ["ল্যাবএইড হাসপাতাল", "Labaid Hospital"],
  ["সেবা ক্লিনিক", "Sheba Clinic"], ["আল-আমিন হাসপাতাল", "Al-Amin Hospital"], ["জনতা ক্লিনিক", "Janata Clinic"],
  ["ইবনে সিনা ডায়াগনস্টিক", "Ibn Sina Diagnostic"], ["মডার্ন হাসপাতাল", "Modern Hospital"], ["শান্তি ক্লিনিক", "Shanti Clinic"],
];
const SCHEDULES: { start: number; bn: string; en: string; longBn: string; longEn: string }[] = [
  { start: 16 * 60, bn: "শনি–বৃহঃ · বিকাল ৪টা – রাত ৯টা", en: "Sat–Thu · 4 PM – 9 PM", longBn: "শনি–বৃহঃ, বিকাল ৪টা – রাত ৯টা (শুক্রবার বন্ধ)", longEn: "Sat–Thu, 4 PM – 9 PM (closed Friday)" },
  { start: 15 * 60, bn: "শনি–বুধ · বিকাল ৩টা – রাত ৮টা", en: "Sat–Wed · 3 PM – 8 PM", longBn: "শনি–বুধ, বিকাল ৩টা – রাত ৮টা (বৃহঃ ও শুক্র বন্ধ)", longEn: "Sat–Wed, 3 PM – 8 PM (closed Thu & Fri)" },
  { start: 17 * 60, bn: "রবি–বৃহঃ · বিকাল ৫টা – রাত ১০টা", en: "Sun–Thu · 5 PM – 10 PM", longBn: "রবি–বৃহঃ, বিকাল ৫টা – রাত ১০টা (শুক্র ও শনি বন্ধ)", longEn: "Sun–Thu, 5 PM – 10 PM (closed Fri & Sat)" },
];
function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}
const enDigits = (s: string) => s.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
const GENERATED: Doctor[] = DISTRICTS.flatMap(([dBn, dEn], di) => {
  const r = rng(di * 977 + 13);
  const pick = <T,>(a: T[]) => a[Math.floor(r() * a.length)];
  const count = dBn === "বগুড়া" ? 1 : 3 + (r() < 0.35 ? 1 : 0);
  const used = new Set<number>();
  return Array.from({ length: count }, (_, k) => {
    let ni = Math.floor(r() * NAMES.length);
    while (used.has(ni)) ni = (ni + 1) % NAMES.length;
    used.add(ni);
    const [nBn, nEn] = NAMES[ni];
    const sp = SPECS[(di + k) % SPECS.length];
    const [cBn, cEn] = pick(CLINICS);
    const sc = pick(SCHEDULES);
    const years = 6 + Math.floor(r() * 20);
    const yearsBn = String(years).replace(/\d/g, (x) => "০১২৩৪৫৬৭৮৯"[+x]);
    const fee = [500, 600, 700, 800, 1000, 1200][Math.floor(r() * 6)];
    const doc: Doctor = {
      id: `${dEn.toLowerCase().replace(/[^a-z]/g, "")}-${k}`,
      initial: nBn.replace("মোঃ ", "")[0],
      name: `ডা. ${nBn}`,
      specialty: sp.bn,
      degree: sp.degBn,
      chamber: `${cBn}, ${dBn} সদর, ${dBn}`,
      chamberShort: `${cBn}, ${dBn}`,
      schedule: sc.bn,
      scheduleLong: sc.longBn,
      experience: `${yearsBn} বছরের বেশি`,
      fee,
      start: sc.start,
      left: 2 + Math.floor(r() * 14),
      phone: `017${String(10000000 + Math.floor(r() * 89999999))}`,
      tags: [sp.tag],
      district: dBn,
    };
    Object.assign(EN, {
      [doc.name]: `Dr. ${nEn}`,
      [doc.specialty]: sp.en,
      [doc.degree]: sp.degEn,
      [doc.chamber]: `${cEn}, ${dEn} Sadar, ${dEn}`,
      [doc.chamberShort]: `${cEn}, ${dEn}`,
      [doc.schedule]: sc.en,
      [doc.scheduleLong]: sc.longEn,
      [doc.experience]: `${enDigits(yearsBn)}+ years`,
    });
    return doc;
  });
});
const DOCTORS: Doctor[] = [...BASE_DOCTORS, ...GENERATED];
const initialEn = (doc: Doctor) => (EN[doc.name] ?? "").replace("Dr. ", "").replace("Md. ", "")[0] ?? "";

const DAYS = [
  { short: "শনি", long: "শনিবার", d: 19 },
  { short: "রবি", long: "রবিবার", d: 20 },
  { short: "সোম", long: "সোমবার", d: 21 },
  { short: "মঙ্গল", long: "মঙ্গলবার", d: 22 },
  { short: "বুধ", long: "বুধবার", d: 23 },
];
const SERIALS = Array.from({ length: 12 }, (_, i) => 13 + i);
const bookedFor = (doc: Doctor, day: number) => {
  if (day === 0 && doc.id === "rafiq") return [13, 16];
  if (day === 0 && doc.id === "nusrat") return [13, 14, 15, 16, 17, 19, 20, 22, 24];
  const h = [...doc.id].reduce((a, c) => a + c.charCodeAt(0), 0);
  return SERIALS.filter((s) => (s * 7 + day * 3 + doc.fee + h) % 4 === 0);
};
const fmtFee = (f: number) => `৳ ${bn(f.toLocaleString("en-US"))}`;

type Screen = "home" | "details" | "serial" | "patient" | "confirm" | "live" | "help" | "mydoctors" | "profile";
type Tab = "home" | "live" | "mydoctors" | "profile";
type Booking = {
  doctor: Doctor;
  day: number;
  serial: number;
  patient: string;
  phone: string;
  ref: string;
};

/* ---------- shared UI ---------- */

function Icon({ src, size }: { src: string; size: number }) {
  return <img alt="" aria-hidden src={src} className="block shrink-0" style={{ width: size, height: size }} />;
}

function LangToggle({ lang, onToggle }: { lang: "bn" | "en"; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex h-12 shrink-0 items-center gap-1.5 rounded-full border border-[#d0d5dd] bg-white px-3.5 transition hover:bg-[#f5f8ff]"
    >
      <Icon src={ic.globe} size={18} />
      <span className={`text-sm font-semibold leading-[1.4] text-[#155eef] ${lang === "bn" ? "font-en" : "font-bn"}`}>
        {lang === "bn" ? "English" : "বাংলা"}
      </span>
    </button>
  );
}

function Header({ title, onBack, lang, onLang }: { title: string; onBack: () => void; lang: "bn" | "en"; onLang: () => void }) {
  return (
    <header className="sticky top-0 z-10 flex w-full items-center gap-2 bg-[#f8fafc]/95 px-4 py-1 backdrop-blur">
      <button
        type="button"
        aria-label={t("পিছনে যান")}
        onClick={onBack}
        className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[#d0d5dd] bg-white transition hover:bg-[#f5f8ff]"
      >
        <Icon src={ic.chevl} size={24} />
      </button>
      <h1 className="min-w-0 flex-1 truncate text-xl font-semibold leading-[1.5] text-[#101828]">{title}</h1>
      <LangToggle lang={lang} onToggle={onLang} />
    </header>
  );
}

type BtnVariant = "primary" | "secondary" | "danger" | "ghost";
function Btn({ children, variant = "primary", onClick, disabled }: { children: ReactNode; variant?: BtnVariant; onClick?: () => void; disabled?: boolean }) {
  const styles: Record<BtnVariant, string> = {
    primary: "bg-[#155eef] text-white hover:bg-[#004eeb] disabled:bg-[#98a2b3]",
    secondary: "bg-[#eff4ff] border-[1.5px] border-[#b2ccff] text-[#155eef] hover:bg-[#e0eaff]",
    danger: "bg-[#fef3f2] border-[1.5px] border-[#fecdca] text-[#d92d20] hover:bg-[#fee4e2]",
    ghost: "text-[#155eef] hover:bg-[#eff4ff]",
  };
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex h-14 w-full items-center justify-center rounded-xl px-6 text-base font-semibold leading-[1.5] transition active:scale-[0.99] disabled:cursor-not-allowed ${styles[variant]}`}
    >
      {children}
    </button>
  );
}

function Banner({ title, body, tone = "info" }: { title: string; body: string; tone?: "info" | "success" }) {
  const s = tone === "info" ? { box: "bg-[#eff4ff] border-[#b2ccff]", t: "text-[#155eef]", i: ic.info } : { box: "bg-[#ecfdf3] border-[#abefc6]", t: "text-[#067647]", i: ic.checkcGreen };
  return (
    <div className={`flex w-full items-start gap-3 rounded-2xl border p-4 ${s.box}`} role="note">
      <Icon src={s.i} size={24} />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 leading-[1.5]">
        <p className={`text-base font-semibold ${s.t}`}>{title}</p>
        <p className="text-sm text-[#101828]">{body}</p>
      </div>
    </div>
  );
}

function Stepper({ step, label }: { step: number; label: string }) {
  return (
    <div className="flex w-full flex-col gap-2" aria-label={tr(`ধাপ ${bn(step)} এর ৩`, `Step ${step} of 3`)}>
      <p className="text-sm font-semibold leading-[1.5] text-[#667085]">
        {tr("ধাপ", "Step")} {bn(step)} / {bn(3)} · {label}
      </p>
      <div className="flex w-full gap-1.5">
        {[1, 2, 3].map((n) => (
          <div key={n} className={`h-1.5 flex-1 rounded-[3px] ${n <= step ? "bg-[#155eef]" : "bg-[#eaecf0]"}`} />
        ))}
      </div>
    </div>
  );
}

function BottomBar({ children }: { children: ReactNode }) {
  return <div className="sticky bottom-0 z-10 flex w-full flex-col gap-3 border-t border-[#eaecf0] bg-white p-4">{children}</div>;
}

function StatusBar() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  const time = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, "0")}`;
  return (
    <div
      aria-hidden
      className="flex h-[54px] w-full items-center justify-between bg-[#f8fafc] pl-8 pr-7 pt-[max(4px,env(safe-area-inset-top))] text-[#101828]"
      style={{ fontFamily: '-apple-system, "SF Pro Text", "SF Pro Display", Inter, sans-serif' }}
    >
      <span className="w-[54px] text-center text-[17px] font-semibold tracking-[-0.4px]">{time}</span>
      <div className="flex items-center gap-[7px]">
        {/* cellular */}
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
          <rect x="0" y="7.5" width="3" height="4.5" rx="0.9" />
          <rect x="5" y="5" width="3" height="7" rx="0.9" />
          <rect x="10" y="2.5" width="3" height="9.5" rx="0.9" />
          <rect x="15" y="0" width="3" height="12" rx="0.9" />
        </svg>
        {/* wifi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
          <path d="M8 2.3c2.3 0 4.4.9 6 2.4.1.1.3.1.4 0l1.2-1.2c.1-.1.1-.3 0-.4A11 11 0 0 0 .4 3.1c-.1.1-.1.3 0 .4l1.2 1.2c.1.1.3.1.4 0A8.6 8.6 0 0 1 8 2.3Z" />
          <path d="M8 6.2c1.3 0 2.5.5 3.4 1.3.1.1.3.1.4 0L13 6.3c.1-.1.1-.3 0-.4a7.3 7.3 0 0 0-10 0c-.1.1-.1.3 0 .4l1.2 1.2c.1.1.3.1.4 0 .9-.8 2.1-1.3 3.4-1.3Z" />
          <path d="M10.3 9.4c.1-.1.1-.3 0-.4a3.4 3.4 0 0 0-4.6 0c-.1.1-.1.3 0 .4l2.1 2.1c.1.1.3.1.4 0l2.1-2.1Z" />
        </svg>
        {/* battery */}
        <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.8" stroke="currentColor" opacity="0.35" />
          <path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" fill="currentColor" opacity="0.4" />
          <rect x="2" y="2" width="14.5" height="9" rx="2.5" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}

function NavIcon({ name, on }: { name: Tab; on: boolean }) {
  const p = { width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "home")
    return on ? (
      <svg {...p} stroke="none" fill="currentColor"><path d="M10.6 2.6a2.2 2.2 0 0 1 2.8 0l7 5.8c.5.4.8 1 .8 1.7V19a3 3 0 0 1-3 3H5.8a3 3 0 0 1-3-3v-8.9c0-.7.3-1.3.8-1.7l7-5.8Z" /><rect x="9" y="15" width="6" height="1.8" rx=".9" fill="#fff" /></svg>
    ) : (
      <svg {...p}><path d="M3.5 10.1c0-.5.2-1 .6-1.3l7-5.7a1.4 1.4 0 0 1 1.8 0l7 5.7c.4.3.6.8.6 1.3V19a2.2 2.2 0 0 1-2.2 2.2H5.7A2.2 2.2 0 0 1 3.5 19v-8.9Z" /><path d="M9.5 16h5" /></svg>
    );
  if (name === "live")
    return (
      <svg {...p} fill={on ? "currentColor" : "none"}><rect x="4.5" y="2.8" width="15" height="18.4" rx="2.5" /><path d="M8.5 8h7M8.5 12h7M8.5 16h4" stroke={on ? "#fff" : "currentColor"} /></svg>
    );
  if (name === "mydoctors")
    return (
      <svg {...p}><circle cx="12" cy="5.5" r="2.7" fill={on ? "currentColor" : "none"} /><path d="M12 21s-7-4.2-7-9.1A3.6 3.6 0 0 1 12 10a3.6 3.6 0 0 1 7 1.9C19 16.8 12 21 12 21Z" fill={on ? "currentColor" : "none"} /></svg>
    );
  return (
    <svg {...p}><circle cx="12" cy="7.5" r="4" fill={on ? "currentColor" : "none"} /><path d="M4.5 20.5c0-3.6 3.4-6 7.5-6s7.5 2.4 7.5 6v.5h-15v-.5Z" fill={on ? "currentColor" : "none"} /></svg>
  );
}

function BottomNav({ active, onNav, hasBooking, favCount }: { active: Tab; onNav: (s: Screen) => void; hasBooking: boolean; favCount: number }) {
  const items: { key: Tab; label: string }[] = [
    { key: "home", label: "খুঁজুন" },
    { key: "live", label: "শিডিউল" },
    { key: "mydoctors", label: "আমার ডাক্তার" },
    { key: "profile", label: "প্রোফাইল" },
  ];
  return (
    <nav aria-label={t("প্রধান মেনু")} className="fixed inset-x-0 bottom-0 z-20 mx-auto w-full max-w-3xl border-t border-[#eaecf0] bg-white/95 backdrop-blur">
      <div className="flex w-full items-stretch pt-2">
        {items.map((it) => {
          const isOn = active === it.key;
          const badge = it.key === "live" ? hasBooking : it.key === "mydoctors" ? favCount > 0 : false;
          return (
            <button
              key={it.key}
              type="button"
              aria-current={isOn ? "page" : undefined}
              onClick={() => onNav(it.key)}
              className={`relative flex min-h-14 flex-1 flex-col items-center justify-center gap-1 rounded-xl transition-colors ${isOn ? "text-[#155eef]" : "text-[#667085] hover:text-[#344054]"}`}
            >
              <NavIcon name={it.key} on={isOn} />
              <span className="text-[15px] font-semibold leading-[1.3]">{t(it.label)}</span>
              {badge && !isOn && <span className="absolute left-1/2 top-0.5 ml-2.5 size-2.5 rounded-full border-2 border-white bg-[#d92d20]" />}
            </button>
          );
        })}
      </div>
      {/* iOS home indicator */}
      <div className="flex h-[34px] items-end justify-center pb-2" style={{ paddingBottom: "max(8px, env(safe-area-inset-bottom))" }}>
        <span className="h-[5px] w-[134px] rounded-full bg-[#101828]" />
      </div>
    </nav>
  );
}

/* favourites */
const FavContext = createContext<{ favs: string[]; toggle: (id: string) => void }>({ favs: [], toggle: () => {} });

function FavButton({ id }: { id: string }) {
  const { favs, toggle } = useContext(FavContext);
  const on = favs.includes(id);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? t("আমার ডাক্তার থেকে সরান") : t("আমার ডাক্তারে যোগ করুন")}
      onClick={(e) => {
        e.stopPropagation();
        toggle(id);
      }}
      className={`flex size-11 shrink-0 items-center justify-center rounded-full border transition ${on ? "border-[#fecdca] bg-[#fef3f2] text-[#d92d20]" : "border-[#eaecf0] bg-white text-[#667085] hover:text-[#d92d20]"}`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
        <path d="M12 20.5s-8-4.7-8-10.6A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 8 2.5c0 5.9-8 10.6-8 10.6Z" />
      </svg>
    </button>
  );
}

/* ---------- screens ---------- */

const SPECIALTIES = [
  { label: "মেডিসিন", icon: ic.pill },
  { label: "শিশু রোগ", icon: ic.smile },
  { label: "স্ত্রী রোগ", icon: ic.heart },
  { label: "হৃদরোগ", icon: ic.hpulse },
];

function DoctorCard({ doc, onOpen, onBook }: { doc: Doctor; onOpen: () => void; onBook: () => void }) {
  const many = doc.left > 5;
  return (
    <article className="relative flex w-full flex-col gap-4 rounded-2xl border border-[#eaecf0] bg-white p-4 drop-shadow-[0px_4px_6px_#10182814]">
      <div className="absolute right-3 top-3 z-[1]">
        <FavButton id={doc.id} />
      </div>
      <button type="button" onClick={onOpen} className="flex w-full flex-col gap-4 rounded-xl pr-12 text-left">
        <div className="flex w-full items-center gap-3">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#eff4ff] text-2xl font-bold text-[#155eef]">{tr(doc.initial, initialEn(doc))}</div>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5 leading-[1.5]">
            <p className="text-lg font-semibold text-[#101828]">{t(doc.name)}</p>
            <p className="text-base text-[#667085]">{t(doc.specialty)}</p>
          </div>
        </div>
        <div className="flex w-full flex-col gap-2 text-sm leading-[1.5] text-[#667085]">
          <div className="flex items-center gap-2">
            <Icon src={ic.pinSm} size={20} />
            <p className="flex-1">{t(doc.chamberShort)}</p>
          </div>
          <div className="flex items-center gap-2">
            <Icon src={ic.clockSm} size={20} />
            <p className="flex-1">{t(doc.schedule)}</p>
          </div>
          <div className="flex items-center gap-2">
            <p>{t("ভিজিট ফি")}</p>
            <p className="text-lg font-semibold text-[#101828]">{fmtFee(doc.fee)}</p>
          </div>
        </div>
      </button>
      <div className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 ${many ? "bg-[#ecfdf3]" : "bg-[#fffaeb]"}`}>
        <Icon src={many ? ic.dotGreen : ic.dotAmber} size={10} />
        <p className={`flex-1 text-sm font-semibold leading-[1.5] ${many ? "text-[#067647]" : "text-[#b54708]"}`}>
          {many ? tr(`আজ ${bn(doc.left)}টি সিরিয়াল বাকি`, `${doc.left} serials left today`) : tr(`আজ মাত্র ${bn(doc.left)}টি সিরিয়াল বাকি`, `Only ${doc.left} serials left today`)}
        </p>
      </div>
      <Btn onClick={onBook}>{t("সিরিয়াল নিন")}</Btn>
    </article>
  );
}

function DistrictPicker({ value, onSelect, onClose }: { value: string; onSelect: (d: string) => void; onClose: () => void }) {
  const [q, setQ] = useState("");
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  const query = q.trim().toLowerCase();
  const list = DISTRICTS.filter(([b, e]) => !query || b.includes(query) || e.toLowerCase().includes(query)).sort((a, b) =>
    L === "en" ? a[1].localeCompare(b[1]) : a[0].localeCompare(b[0], "bn"),
  );
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      <div className="absolute inset-0 bg-[#101828]/60" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-labelledby="dp-title" className="relative flex max-h-[85dvh] w-full max-w-md flex-col rounded-t-[20px] bg-white sm:rounded-[20px]">
        <div className="flex items-center justify-between px-5 pb-3 pt-5">
          <h2 id="dp-title" className="text-xl font-semibold leading-[1.5]">{t("জেলা বেছে নিন")}</h2>
          <button type="button" onClick={onClose} className="rounded-lg px-2 py-1 text-sm font-semibold text-[#155eef] hover:bg-[#eff4ff]">
            {t("বন্ধ করুন")}
          </button>
        </div>
        <div className="px-5 pb-3">
          <label className="flex h-12 items-center gap-3 rounded-xl border-[1.5px] border-[#d0d5dd] bg-white px-4 focus-within:border-[#155eef]">
            <Icon src={ic.search} size={20} />
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("জেলার নাম লিখুন")} aria-label={t("জেলার নাম লিখুন")} className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-[#667085]" />
          </label>
          <p className="mt-2 text-sm text-[#667085]">{tr(`মোট ${bn(64)}টি জেলা`, "64 districts")}</p>
        </div>
        <ul className="flex-1 overflow-y-auto px-3 pb-4" role="listbox" aria-label={t("জেলা বেছে নিন")}>
          {list.map(([b, e]) => {
            const on = b === value;
            return (
              <li key={b}>
                <button
                  type="button"
                  role="option"
                  aria-selected={on}
                  onClick={() => onSelect(b)}
                  className={`flex h-12 w-full items-center justify-between rounded-xl px-3 text-left text-base transition ${on ? "bg-[#eff4ff] font-semibold text-[#155eef]" : "text-[#101828] hover:bg-[#f8fafc]"}`}
                >
                  <span>{L === "en" ? e : b}</span>
                  <span className="text-sm text-[#667085]">{L === "en" ? b : e}</span>
                </button>
              </li>
            );
          })}
          {list.length === 0 && <li className="p-6 text-center text-sm text-[#667085]">{t("কোনো জেলা পাওয়া যায়নি")}</li>}
        </ul>
      </div>
    </div>
  );
}

function HomeScreen({ lang, onLang, onOpen, onBook, district, setDistrict }: { lang: "bn" | "en"; onLang: () => void; onOpen: (d: Doctor) => void; onBook: (d: Doctor) => void; district: string; setDistrict: (d: string) => void }) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [q, setQ] = useState("");
  const [spec, setSpec] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const list = useMemo(
    () =>
      DOCTORS.filter((d) => {
        const text = [d.name, d.specialty, ...d.tags].map((x) => `${x} ${EN[x] ?? ""}`).join(" ").toLowerCase();
        return d.district === district && (!q || text.includes(q.trim().toLowerCase())) && (!spec || d.tags.includes(spec));
      }),
    [q, spec, district],
  );
  const visible = showAll ? list : list.slice(0, 2);
  return (
    <>
      <div className="flex w-full items-center justify-between px-4 py-1">
        <button type="button" onClick={() => setPickerOpen(true)} aria-haspopup="dialog" className="flex h-12 items-center gap-1.5 rounded-full border border-[#d0d5dd] bg-white px-4 transition hover:bg-[#f5f8ff]" aria-label={`${t("জেলা বেছে নিন")}: ${t(district)}`}>
          <Icon src={ic.pinTop} size={18} />
          <span className="text-sm font-semibold leading-[1.5] text-[#101828]">{t(district)}</span>
          <Icon src={ic.chevd} size={18} />
        </button>
        <LangToggle lang={lang} onToggle={onLang} />
      </div>
      <main className="flex w-full flex-1 flex-col gap-5 px-4 pb-6 pt-2">
        <div className="flex flex-col gap-1 leading-[1.5]">
          <p className="text-base text-[#667085]">{t("আসসালামু আলাইকুম")}</p>
          <h1 className="text-2xl font-bold text-[#101828]">{t("কোন ডাক্তার দেখাতে চান?")}</h1>
        </div>
        <label className="flex h-14 w-full items-center gap-3 rounded-xl border-[1.5px] border-[#d0d5dd] bg-white px-4 focus-within:border-[#155eef]">
          <Icon src={ic.search} size={22} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("ডাক্তার বা রোগের নাম লিখুন")}
            aria-label={t("ডাক্তার খুঁজুন")}
            className="min-w-0 flex-1 bg-transparent text-lg leading-[1.5] text-[#101828] outline-none placeholder:text-[#667085]"
          />
          {q && (
            <button type="button" onClick={() => setQ("")} className="text-sm font-semibold text-[#155eef]">
              {t("মুছুন")}
            </button>
          )}
        </label>
        <div className="-mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto scroll-px-4 px-4" role="group" aria-label={t("বিশেষজ্ঞ")}>
          {SPECIALTIES.map((s) => {
            const on = spec === s.label;
            return (
              <button
                key={s.label}
                type="button"
                aria-pressed={on}
                onClick={() => setSpec(on ? null : s.label)}
                className={`flex w-[calc((100%-16px)/3)] shrink-0 snap-start flex-col items-center gap-2 rounded-2xl border px-1 py-3 transition ${on ? "border-[#155eef] bg-[#eff4ff]" : "border-[#eaecf0] bg-white hover:border-[#b2ccff]"}`}
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-[#eff4ff]">
                  <Icon src={s.icon} size={24} />
                </span>
                <span lang={L} className="w-full text-center text-sm font-semibold leading-[1.3] text-[#101828] [hyphens:auto] [overflow-wrap:anywhere]">{t(s.label)}</span>
              </button>
            );
          })}
        </div>
        <div className="flex h-12 items-center justify-between font-semibold leading-[1.5]">
          <h2 className="text-xl text-[#101828]">{spec ? tr(`${spec} ডাক্তার`, `${t(spec)} doctors`) : t("কাছের ডাক্তার")}</h2>
          <button type="button" onClick={() => setShowAll((v) => !v)} className="rounded-lg px-1 text-sm text-[#155eef]">
            {showAll ? t("কম দেখুন") : t("সব দেখুন")}
          </button>
        </div>
        <div className="grid w-full gap-5 md:grid-cols-2">
          {visible.map((d) => (
            <DoctorCard key={d.id} doc={d} onOpen={() => onOpen(d)} onBook={() => onBook(d)} />
          ))}
        </div>
        {list.length === 0 && (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-[#d0d5dd] bg-white p-6 text-center text-base text-[#667085]">
            <p>{DOCTORS.some((d) => d.district === district) ? t("কোনো ডাক্তার পাওয়া যায়নি। অন্য নাম লিখে দেখুন।") : t("এই জেলায় এখনো কোনো ডাক্তার যুক্ত হয়নি।")}</p>
            {district !== "বগুড়া" && (
              <button type="button" onClick={() => setDistrict("বগুড়া")} className="rounded-lg px-2 py-1 text-sm font-semibold text-[#155eef] hover:bg-[#eff4ff]">
                {t("বগুড়ার ডাক্তার দেখুন")}
              </button>
            )}
          </div>
        )}
      </main>
      {pickerOpen && (
        <DistrictPicker
          value={district}
          onClose={() => setPickerOpen(false)}
          onSelect={(d) => {
            setDistrict(d);
            setPickerOpen(false);
          }}
        />
      )}
    </>
  );
}

function Fact({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex w-full items-start gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#eff4ff]">
        <Icon src={icon} size={20} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col leading-[1.5]">
        <p className="text-sm text-[#667085]">{label}</p>
        <p className="text-base text-[#101828]">{value}</p>
      </div>
    </div>
  );
}

function DetailsScreen({ doc, nowServing }: { doc: Doctor; nowServing: number }) {
  return (
    <main className="flex w-full flex-1 flex-col gap-4 px-4 pb-6 pt-2">
      <section className="flex w-full items-center gap-4 rounded-2xl border border-[#eaecf0] bg-white p-4">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#eff4ff] text-[32px] font-bold text-[#155eef]">{tr(doc.initial, initialEn(doc))}</div>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5 leading-[1.5]">
          <p className="text-xl font-semibold text-[#101828]">{t(doc.name)}</p>
          <p className="text-base text-[#667085]">{t(doc.specialty)}</p>
          <p className="text-sm text-[#667085]">{t(doc.degree)}</p>
        </div>
        <FavButton id={doc.id} />
      </section>
      <section className="flex w-full flex-col gap-4 rounded-2xl border border-[#eaecf0] bg-white p-4">
        <Fact icon={ic.pin} label={t("চেম্বার")} value={t(doc.chamber)} />
        <Fact icon={ic.clock} label={t("ভিজিটিং সময়")} value={t(doc.scheduleLong)} />
        <Fact icon={ic.user} label={t("অভিজ্ঞতা")} value={t(doc.experience)} />
        <Fact icon={ic.card} label={t("ভিজিট ফি")} value={fmtFee(doc.fee)} />
      </section>
      <section className="flex w-full flex-col gap-3 rounded-2xl border border-[#eaecf0] bg-white p-4 leading-[1.5]">
        <p className="text-lg font-semibold text-[#101828]">{t("শনিবার, ১৯ ডিসেম্বর")}</p>
        <div className="flex w-full gap-2 text-center">
          {[
            [tr(`${bn(doc.left)}টি`, String(doc.left)), "খালি সিরিয়াল"],
            [bn(nowServing), "এখন চলছে"],
            [tr("১২ মি.", "12 min"), "প্রতি রোগী গড়ে"],
          ].map(([v, l]) => (
            <div key={l} className="flex flex-1 flex-col gap-0.5 rounded-xl bg-[#eff4ff] px-1 py-3">
              <p className="text-xl font-semibold text-[#155eef]">{v}</p>
              <p className="text-sm text-[#667085]">{t(l)}</p>
            </div>
          ))}
        </div>
      </section>
      <Banner title={t("সময় দেখে যাবেন")} body={t("সিরিয়াল নম্বরের সাথে আপনার আনুমানিক সময় দেওয়া হবে ঘণ্টার পর ঘণ্টা বসে থাকতে হবে না।")} />
      <a href={`tel:${doc.phone}`} className="flex h-14 w-full items-center justify-center rounded-xl border-[1.5px] border-[#b2ccff] bg-[#eff4ff] text-base font-semibold text-[#155eef] hover:bg-[#e0eaff]">
        {t("চেম্বারে ফোন করুন")}
      </a>
    </main>
  );
}

function SerialScreen({ doc, day, setDay, serial, setSerial }: { doc: Doctor; day: number; setDay: (d: number) => void; serial: number | null; setSerial: (s: number | null) => void }) {
  const booked = bookedFor(doc, day);
  return (
    <main className="flex w-full flex-1 flex-col gap-4 px-4 pb-6 pt-2">
      <Stepper step={1} label={t("দিন ও সিরিয়াল")} />
      <h2 className="text-xl font-semibold leading-[1.5]">{t("কোন দিন যাবেন?")}</h2>
      <div className="flex w-full gap-2 text-center font-semibold leading-[1.5]" role="radiogroup" aria-label={t("দিন")}>
        {DAYS.map((d, i) => {
          const on = i === day;
          return (
            <button
              key={d.d}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => {
                setDay(i);
                setSerial(null);
              }}
              className={`flex h-[72px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl border-[1.5px] px-0.5 transition ${on ? "border-[#155eef] bg-[#155eef] text-white" : "border-[#d0d5dd] bg-white hover:border-[#155eef]"}`}
            >
              <span className={`text-sm ${on ? "" : "text-[#667085]"}`}>{t(d.short)}</span>
              <span className={`text-xl ${on ? "" : "text-[#101828]"}`}>{bn(d.d)}</span>
            </button>
          );
        })}
      </div>
      <h2 className="text-xl font-semibold leading-[1.5]">{t("সিরিয়াল বেছে নিন")}</h2>
      <div className="flex flex-wrap items-center gap-3 text-sm leading-[1.5] text-[#667085]">
        <span className="flex items-center gap-1.5"><span className="size-4 rounded border-[1.5px] border-[#d0d5dd] bg-white" />{t("খালি")}</span>
        <span className="flex items-center gap-1.5"><span className="size-4 rounded border-[1.5px] border-[#155eef] bg-[#155eef]" />{t("আপনার বাছাই")}</span>
        <span className="flex items-center gap-1.5"><span className="size-4 rounded border-[1.5px] border-[#eaecf0] bg-[#f2f4f7]" />{t("বুক হয়ে গেছে")}</span>
      </div>
      <div className="grid w-full grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-4" role="radiogroup" aria-label={t("সিরিয়াল")}>
        {SERIALS.map((s) => {
          const isBooked = booked.includes(s);
          const on = serial === s;
          const tm = timeLabel(doc.start + (s - 1) * 12);
          return (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={on}
              disabled={isBooked}
              aria-label={`${t("সিরিয়াল")} ${bn(s)}, ${tm}${isBooked ? `, ${t("বুক হয়ে গেছে")}` : ""}`}
              onClick={() => setSerial(s)}
              className={`flex h-[72px] flex-col items-center justify-center gap-0.5 rounded-xl leading-[1.5] transition ${
                isBooked
                  ? "cursor-not-allowed border-[1.5px] border-[#eaecf0] bg-[#f2f4f7] text-[#98a2b3]"
                  : on
                    ? "border-2 border-[#155eef] bg-[#155eef] text-white"
                    : "border-[1.5px] border-[#d0d5dd] bg-white hover:border-[#155eef]"
              }`}
            >
              <span className={`text-xl font-semibold ${!isBooked && !on ? "text-[#101828]" : ""}`}>{bn(s)}</span>
              <span className={`text-sm ${!isBooked && !on ? "text-[#667085]" : ""}`}>{tm}</span>
            </button>
          );
        })}
      </div>
    </main>
  );
}

function ChoiceCard({ selected, title, sub, onClick }: { selected: boolean; title: string; sub: string; onClick: () => void }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={`flex h-[76px] w-full items-center gap-3 rounded-2xl px-4 text-left transition ${selected ? "border-2 border-[#155eef] bg-[#eff4ff]" : "border-[1.5px] border-[#d0d5dd] bg-white hover:border-[#155eef]"}`}
    >
      <span className={`flex size-6 shrink-0 items-center justify-center rounded-full border-2 ${selected ? "border-[#155eef] bg-[#155eef]" : "border-[#d0d5dd]"}`}>
        {selected && <Icon src={ic.check} size={14} />}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5 leading-[1.5]">
        <span className="text-lg font-semibold text-[#101828]">{title}</span>
        <span className="text-sm text-[#667085]">{sub}</span>
      </span>
    </button>
  );
}

function Field({ id, label, value, onChange, placeholder, helper, error, type = "text" }: { id: string; label: string; value: string; onChange: (v: string) => void; placeholder: string; helper: string; error?: string; type?: string }) {
  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={id} className="text-base font-semibold leading-[1.5] text-[#101828]">
        {label}
      </label>
      <input
        id={id}
        type={type}
        inputMode={type === "tel" ? "tel" : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={`${id}-help`}
        className={`h-14 w-full rounded-xl bg-white px-4 text-lg leading-[1.5] text-[#101828] outline-none placeholder:text-[#667085] ${error ? "border-2 border-[#d92d20]" : "border-[1.5px] border-[#d0d5dd] focus:border-[#155eef]"}`}
      />
      <div id={`${id}-help`} className="flex items-center gap-1.5 text-sm leading-[1.5]">
        {error ? (
          <>
            <Icon src={ic.alertSm} size={16} />
            <span className="text-[#d92d20]">{t(error)}</span>
          </>
        ) : (
          <span className="text-[#667085]">{helper}</span>
        )}
      </div>
    </div>
  );
}

type PatientForm = { forSelf: boolean; name: string; phone: string; booker: string; remind: boolean };
const validPhone = (p: string) => /^01[3-9]\d{8}$/.test(toLatin(p).replace(/[\s-]/g, ""));

function PatientScreen({ form, setForm, showErrors }: { form: PatientForm; setForm: (f: PatientForm) => void; showErrors: boolean }) {
  const set = (p: Partial<PatientForm>) => setForm({ ...form, ...p });
  const err = showErrors ? patientErrors(form) : {};
  return (
    <main className="flex w-full flex-1 flex-col gap-4 px-4 pb-6 pt-2">
      <Stepper step={2} label={t("রোগীর তথ্য")} />
      <h2 className="text-xl font-semibold leading-[1.5]">{t("কার জন্য সিরিয়াল নিচ্ছেন?")}</h2>
      <div role="radiogroup" className="flex flex-col gap-4">
        <ChoiceCard selected={form.forSelf} title={t("নিজের জন্য")} sub={t("আমি নিজেই চেম্বারে যাব")} onClick={() => set({ forSelf: true })} />
        <ChoiceCard selected={!form.forSelf} title={t("অন্য কারো জন্য")} sub={t("বাবা-মা বা পরিবারের সদস্যের জন্য")} onClick={() => set({ forSelf: false })} />
      </div>
      <Field id="name" label={t("রোগীর নাম")} value={form.name} onChange={(v) => set({ name: v })} placeholder={t("পুরো নাম লিখুন")} helper={t("যেমন: মোছাঃ রহিমা বেগম")} error={err.name} />
      <Field
        id="phone"
        type="tel"
        label={t(form.forSelf ? "মোবাইল নম্বর" : "রোগীর মোবাইল নম্বর")}
        value={form.phone}
        onChange={(v) => set({ phone: v })}
        placeholder={t("০১XXX-XXXXXX")}
        helper={t(form.forSelf ? "এই নম্বরে বুকিং ও রিমাইন্ডার এসএমএস যাবে" : "এই নম্বরে রিমাইন্ডার এসএমএস যাবে")}
        error={err.phone}
      />
      {!form.forSelf && (
        <>
          <Field id="booker" type="tel" label={t("আপনার মোবাইল নম্বর (বুকিংকারী)")} value={form.booker} onChange={(v) => set({ booker: v })} placeholder={t("০১XXX-XXXXXX")} helper={t("বুকিং নিশ্চিতকরণ এই নম্বরে আসবে")} error={err.booker} />
          <div className="flex h-16 w-full items-center gap-3 rounded-xl border border-[#eaecf0] bg-white px-4">
            <label htmlFor="remind" className="flex-1 text-base leading-[1.5] text-[#101828]">{t("আমাকেও রিমাইন্ডার পাঠান")}</label>
            <button
              id="remind"
              type="button"
              role="switch"
              aria-checked={form.remind}
              onClick={() => set({ remind: !form.remind })}
              className={`relative h-8 w-[52px] shrink-0 rounded-full transition ${form.remind ? "bg-[#155eef]" : "bg-[#d0d5dd]"}`}
            >
              <span className={`absolute top-[3px] size-[26px] rounded-full bg-white shadow transition-all ${form.remind ? "left-[23px]" : "left-[3px]"}`} />
            </button>
          </div>
        </>
      )}
      <Banner title={t("এসএমএসে “আসছি” জানাবেন")} body={t("সিরিয়ালের আগে একটি এসএমএস যাবে। উত্তর না এলে সিরিয়াল অন্যকে দেওয়া হতে পারে।")} />
    </main>
  );
}
function patientErrors(f: PatientForm) {
  const e: { name?: string; phone?: string; booker?: string } = {};
  if (f.name.trim().length < 3) e.name = "দয়া করে রোগীর নাম লিখুন";
  if (!validPhone(f.phone)) e.phone = "সঠিক ১১ সংখ্যার মোবাইল নম্বর লিখুন";
  if (!f.forSelf && !validPhone(f.booker)) e.booker = "সঠিক ১১ সংখ্যার মোবাইল নম্বর লিখুন";
  return e;
}

function ConfirmScreen({ b, onLive, onHome }: { b: Booking; onLive: () => void; onHome: () => void }) {
  const rows = [
    ["ডাক্তার", t(b.doctor.name)],
    ["চেম্বার", t(b.doctor.chamberShort)],
    ["তারিখ", tr(`${DAYS[b.day].long}, ${bn(DAYS[b.day].d)} ডিসেম্বর ২০২৬`, `${t(DAYS[b.day].long)}, ${DAYS[b.day].d} December 2026`)],
    ["রোগী", b.patient],
    ["বুকিং নং", b.ref],
  ];
  return (
    <main className="flex w-full flex-1 flex-col gap-4 px-4 pb-6 pt-2">
      <div className="flex w-full flex-col items-center gap-2 py-2 text-center leading-[1.5]">
        <span className="flex size-16 items-center justify-center rounded-full bg-[#ecfdf3]">
          <Icon src={ic.checkc} size={32} />
        </span>
        <h2 className="text-2xl font-bold text-[#101828]">{t("সিরিয়াল নিশ্চিত হয়েছে!")}</h2>
        <p className="text-base text-[#667085]">{t("এসএমএসে বুকিং নম্বর পাঠানো হয়েছে। স্ক্রিনশট নিয়ে রাখতে পারেন।")}</p>
      </div>
      <section className="w-full overflow-clip rounded-[20px] border border-[#eaecf0] bg-white shadow-[0px_4px_12px_0px_#10182814]">
        <div className="flex flex-col items-center gap-1 bg-[#155eef] p-5 text-white">
          <p className="text-base leading-[1.5]">{t("আপনার সিরিয়াল নম্বর")}</p>
          <p className="text-[64px] font-bold leading-[1.5]">{bn(b.serial)}</p>
          <div className="flex items-center gap-2 rounded-full bg-[#004eeb] px-4 py-2">
            <Icon src={ic.clockW} size={18} />
            <p className="text-sm font-semibold leading-[1.5]">{t("আনুমানিক সময়")}: {timeLabel(b.doctor.start + (b.serial - 1) * 12)}</p>
          </div>
        </div>
        <dl className="flex flex-col gap-3 p-5 leading-[1.5]">
          {rows.map(([k, v]) => (
            <div key={k} className="flex gap-3">
              <dt className="w-[72px] shrink-0 text-sm text-[#667085]">{t(k)}</dt>
              <dd className="flex-1 text-base font-semibold text-[#101828]">{v}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Banner title={t("সিরিয়ালের আগে এসএমএস পাবেন")} body={t("“আসছি” বা “আসছি না” জানালে আপনার সিরিয়াল সুরক্ষিত থাকবে।")} />
      <Btn onClick={onLive}>{t("লাইভ সিরিয়াল দেখুন")}</Btn>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.doctor.chamber)}`}
        target="_blank"
        rel="noreferrer"
        className="flex h-14 w-full items-center justify-center rounded-xl border-[1.5px] border-[#b2ccff] bg-[#eff4ff] text-base font-semibold text-[#155eef] hover:bg-[#e0eaff]"
      >
        {t("রাস্তা দেখুন (ম্যাপ)")}
      </a>
      <Btn variant="ghost" onClick={onHome}>{t("হোমে ফিরে যান")}</Btn>
    </main>
  );
}

function LiveScreen({ b, nowServing, onCancel }: { b: Booking; nowServing: number; onCancel: () => void }) {
  const ahead = Math.max(0, b.serial - nowServing);
  const wait = ahead * 12;
  // Always 4 steps ending at the user's serial, as in the design.
  const first = Math.max(1, ahead >= 3 ? nowServing : b.serial - 3);
  const steps = ahead > 3 ? [nowServing, nowServing + 1, nowServing + 2, b.serial] : Array.from({ length: b.serial - first + 1 }, (_, i) => first + i);
  const eta = timeLabel(b.doctor.start + (b.serial - 1) * 12);
  return (
    <main className="flex w-full flex-1 flex-col gap-4 px-4 pb-6 pt-2">
      <div className="flex w-full gap-3 text-center leading-[1.5]">
        <div className="flex flex-1 flex-col items-center rounded-[20px] bg-[#eff4ff] px-2 py-4">
          <p className="text-sm font-semibold text-[#667085]">{t("এখন চলছে")}</p>
          <p className="text-[64px] font-bold text-[#155eef]" aria-live="polite">{bn(nowServing)}</p>
        </div>
        <div className="flex flex-1 flex-col items-center rounded-[20px] bg-[#155eef] px-2 py-4 text-white">
          <p className="text-sm font-semibold">{t("আপনার সিরিয়াল")}</p>
          <p className="text-[64px] font-bold">{bn(b.serial)}</p>
        </div>
      </div>
      <section className="flex w-full flex-col gap-4 rounded-2xl border border-[#eaecf0] bg-white p-4">
        <p className="text-lg font-semibold leading-[1.5]">{ahead > 0 ? tr(`আপনার আগে ${bn(ahead)} জন রোগী`, `${ahead} patient${ahead > 1 ? "s" : ""} ahead of you`) : t("এখন আপনার পালা! চেম্বারে প্রবেশ করুন")}</p>
        <div className="flex w-full items-center">
          {steps.map((s, i) => {
            const isNow = s === nowServing;
            const isYou = s === b.serial;
            const done = s < nowServing;
            return (
              <div key={s} className={`flex items-center ${i > 0 ? "flex-1" : ""}`}>
                {i > 0 && <div className={`h-[3px] flex-1 ${s <= nowServing + 1 && steps[i - 1] <= nowServing ? "bg-[#155eef]" : "bg-[#d0d5dd]"}`} />}
                <div
                  className={`flex size-11 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold ${
                    isYou ? "border-[#155eef] bg-[#155eef] text-white" : isNow || done ? "border-[#155eef] bg-[#eff4ff] text-[#155eef]" : "border-[#d0d5dd] bg-white text-[#667085]"
                  }`}
                >
                  {bn(s)}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-between text-sm leading-[1.5]">
          <span className="text-[#667085]">{steps[0] === nowServing ? t("এখন চলছে") : ""}</span>
          <span className="text-[#155eef]">{t("আপনি")}</span>
        </div>
      </section>
      <div className="flex w-full gap-3 leading-[1.5]">
        <div className="flex flex-1 flex-col gap-0.5 rounded-2xl border border-[#eaecf0] bg-white p-4">
          <p className="text-sm text-[#667085]">{t("আনুমানিক অপেক্ষা")}</p>
          <p className="text-xl font-semibold">{bn(wait)} {t("মিনিট")}</p>
        </div>
        <div className="flex flex-1 flex-col gap-0.5 rounded-2xl border border-[#eaecf0] bg-white p-4">
          <p className="text-sm text-[#667085]">{t("আনুমানিক সময়")}</p>
          <p className="text-xl font-semibold">{eta}</p>
        </div>
      </div>
      <Banner tone="success" title={t("ডাক্তার সময়মতো চলছেন")} body={tr(`আপনি ${timeLabel(b.doctor.start + (b.serial - 1) * 12 - 16)}টার মধ্যে চেম্বারে পৌঁছান।`, `Please reach the chamber by ${timeLabel(b.doctor.start + (b.serial - 1) * 12 - 16)}.`)} />
      <a href={`tel:${b.doctor.phone}`} className="flex h-14 w-full items-center justify-center rounded-xl border-[1.5px] border-[#b2ccff] bg-[#eff4ff] text-base font-semibold text-[#155eef] hover:bg-[#e0eaff]">
        {t("চেম্বারে ফোন করুন")}
      </a>
      <Btn variant="danger" onClick={onCancel}>{t("সিরিয়াল বাতিল করুন")}</Btn>
    </main>
  );
}

function EmptyLive({ onHome }: { onHome: () => void }) {
  return (
    <main className="flex w-full flex-1 flex-col items-center justify-center gap-4 px-6 py-16 text-center leading-[1.5]">
      <span className="flex size-16 items-center justify-center rounded-full bg-[#eff4ff]">
        <Icon src={ic.ticketOn} size={32} />
      </span>
      <h2 className="text-xl font-semibold">{t("কোনো সক্রিয় সিরিয়াল নেই")}</h2>
      <p className="text-base text-[#667085]">{t("ডাক্তার বেছে নিয়ে সিরিয়াল নিন, তারপর এখানে লাইভ অবস্থা দেখতে পাবেন।")}</p>
      <div className="w-full max-w-xs"><Btn onClick={onHome}>{t("ডাক্তার খুঁজুন")}</Btn></div>
    </main>
  );
}

function MyDoctorsScreen({ onOpen, onBook, onFind }: { onOpen: (d: Doctor) => void; onBook: (d: Doctor) => void; onFind: () => void }) {
  const { favs } = useContext(FavContext);
  const list = favs.map((id) => DOCTORS.find((d) => d.id === id)).filter(Boolean) as Doctor[];
  if (!list.length)
    return (
      <main className="flex w-full flex-1 flex-col items-center justify-center gap-4 px-6 py-16 text-center leading-[1.5]">
        <span className="flex size-16 items-center justify-center rounded-full bg-[#fef3f2] text-[#d92d20]">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 20.5s-8-4.7-8-10.6A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 8 2.5c0 5.9-8 10.6-8 10.6Z" /></svg>
        </span>
        <h2 className="text-xl font-semibold">{t("কোনো ডাক্তার সেভ করা নেই")}</h2>
        <p className="text-base text-[#667085]">{t("ডাক্তারের কার্ডে হার্ট চিহ্নে চাপ দিন, তাহলে এখানে দ্রুত খুঁজে পাবেন।")}</p>
        <div className="w-full max-w-xs"><Btn onClick={onFind}>{t("ডাক্তার খুঁজুন")}</Btn></div>
      </main>
    );
  return (
    <main className="flex w-full flex-1 flex-col gap-4 px-4 pb-6 pt-2">
      <p className="text-sm leading-[1.5] text-[#667085]">{tr(`${bn(list.length)} জন ডাক্তার সেভ করা আছে`, `${list.length} saved doctor${list.length > 1 ? "s" : ""}`)}</p>
      <div className="grid w-full gap-5 md:grid-cols-2">
        {list.map((d) => (
          <DoctorCard key={d.id} doc={d} onOpen={() => onOpen(d)} onBook={() => onBook(d)} />
        ))}
      </div>
    </main>
  );
}

type Profile = { name: string; phone: string };

function ProfileScreen({ profile, setProfile, lang, setLang, district, onHelp, onToast }: { profile: Profile; setProfile: (p: Profile) => void; lang: "bn" | "en"; setLang: (l: "bn" | "en") => void; district: string; onHelp: () => void; onToast: (m: string) => void }) {
  const [draft, setDraft] = useState(profile);
  const [err, setErr] = useState<{ name?: string; phone?: string }>({});
  const dirty = draft.name !== profile.name || draft.phone !== profile.phone;
  const save = () => {
    const e: typeof err = {};
    if (draft.name.trim().length < 3) e.name = "দয়া করে আপনার নাম লিখুন";
    if (draft.phone && !validPhone(draft.phone)) e.phone = "সঠিক ১১ সংখ্যার মোবাইল নম্বর লিখুন";
    setErr(e);
    if (Object.keys(e).length) return;
    setProfile({ name: draft.name.trim(), phone: draft.phone.trim() });
    onToast("প্রোফাইল সেভ হয়েছে");
  };
  const initial = (profile.name.trim()[0] ?? "?").toUpperCase();
  return (
    <main className="flex w-full flex-1 flex-col gap-4 px-4 pb-6 pt-2">
      <section className="flex items-center gap-4 rounded-2xl border border-[#eaecf0] bg-white p-4">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#155eef] text-2xl font-bold text-white">{initial}</div>
        <div className="flex min-w-0 flex-1 flex-col leading-[1.5]">
          <p className="truncate text-xl font-semibold">{profile.name || t("নাম যোগ করুন")}</p>
          <p className="text-sm text-[#667085]">{profile.phone ? bn(profile.phone) : t("মোবাইল নম্বর যোগ করুন")}</p>
        </div>
      </section>
      <section className="flex flex-col gap-4 rounded-2xl border border-[#eaecf0] bg-white p-4">
        <h2 className="text-lg font-semibold leading-[1.5]">{t("ব্যক্তিগত তথ্য")}</h2>
        <Field id="p-name" label={t("আপনার নাম")} value={draft.name} onChange={(v) => setDraft({ ...draft, name: v })} placeholder={t("পুরো নাম লিখুন")} helper={t("নিজের জন্য সিরিয়াল নিলে এই তথ্য আগে থেকে বসে যাবে")} error={err.name} />
        <Field id="p-phone" type="tel" label={t("মোবাইল নম্বর")} value={draft.phone} onChange={(v) => setDraft({ ...draft, phone: v })} placeholder={t("০১XXX-XXXXXX")} helper={t("এই নম্বরে বুকিং ও রিমাইন্ডার এসএমএস যাবে")} error={err.phone} />
        <Btn onClick={save} disabled={!dirty}>{t("সেভ করুন")}</Btn>
      </section>
      <section className="flex flex-col gap-3 rounded-2xl border border-[#eaecf0] bg-white p-4">
        <h2 className="text-lg font-semibold leading-[1.5]">{t("সেটিংস")}</h2>
        <div className="flex items-center justify-between gap-3">
          <span className="text-base">{t("ভাষা")}</span>
          <div role="radiogroup" className="flex rounded-full bg-[#f2f4f7] p-1">
            {(["bn", "en"] as const).map((l) => (
              <button key={l} type="button" role="radio" aria-checked={lang === l} onClick={() => setLang(l)} className={`h-10 rounded-full px-4 text-sm font-semibold transition ${lang === l ? "bg-white text-[#155eef] shadow" : "text-[#667085]"}`}>
                {l === "bn" ? "বাংলা" : "English"}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-[#eaecf0] pt-3">
          <span className="text-base">{t("জেলা")}</span>
          <span className="text-base font-semibold text-[#155eef]">{t(district)}</span>
        </div>
      </section>
      <button type="button" onClick={onHelp} className="flex h-14 w-full items-center justify-between rounded-2xl border border-[#eaecf0] bg-white px-4 text-base font-semibold hover:bg-[#f8fafc]">
        <span className="flex items-center gap-3"><Icon src={ic.help} size={24} />{t("সাহায্য ও প্রশ্ন")}</span>
        <span aria-hidden className="text-[#667085]">›</span>
      </button>
    </main>
  );
}

function HelpScreen() {
  const faqs = [
    ["কিভাবে সিরিয়াল নেব?", "হোম থেকে ডাক্তার বেছে নিন, দিন ও খালি সিরিয়াল নির্বাচন করুন, রোগীর তথ্য দিয়ে নিশ্চিত করুন।"],
    ["ভিজিট ফি কখন দেব?", "ভিজিট ফি চেম্বারে গিয়ে সরাসরি দিতে হবে।"],
    ["সিরিয়াল বাতিল করা যাবে?", "হ্যাঁ, “আমার সিরিয়াল” থেকে যে কোনো সময় বাতিল করতে পারবেন।"],
    ["আনুমানিক সময় কিভাবে হিসাব হয়?", "প্রতি রোগীর গড় সময় ১২ মিনিট ধরে আপনার সময় হিসাব করা হয়।"],
  ];
  return (
    <main className="flex w-full flex-1 flex-col gap-3 px-4 pb-6 pt-2">
      {faqs.map(([q, a]) => (
        <details key={q} className="group rounded-2xl border border-[#eaecf0] bg-white p-4">
          <summary className="cursor-pointer list-none text-base font-semibold leading-[1.5] text-[#101828]">{t(q)}</summary>
          <p className="mt-2 text-sm leading-[1.5] text-[#667085]">{t(a)}</p>
        </details>
      ))}
      <a href="tel:16263" className="mt-2 flex h-14 w-full items-center justify-center rounded-xl border-[1.5px] border-[#b2ccff] bg-[#eff4ff] text-base font-semibold text-[#155eef]">
        {t("হেল্পলাইনে ফোন করুন (১৬২৬৩)")}
      </a>
    </main>
  );
}

function CancelDialog({ serial, onConfirm, onDismiss }: { serial: number; onConfirm: () => void; onDismiss: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onDismiss();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onDismiss]);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#101828]/70" onClick={onDismiss} />
      <div role="alertdialog" aria-modal="true" aria-labelledby="cd-title" className="relative flex w-full max-w-[328px] flex-col items-center gap-4 rounded-[20px] bg-white p-6 text-center drop-shadow-[0px_4px_6px_#10182814]">
        <span className="flex size-14 items-center justify-center rounded-full bg-[#fef3f2]">
          <Icon src={ic.alert} size={28} />
        </span>
        <h2 id="cd-title" className="text-xl font-semibold leading-[1.5]">{t("সিরিয়াল বাতিল করবেন?")}</h2>
        <p className="text-base leading-[1.5] text-[#667085]">{tr(`সিরিয়াল ${bn(serial)} বাতিল করলে অন্য রোগী এই সময়ের সুযোগ পাবেন। আপনি চাইলে আবার সিরিয়াল নিতে পারবেন।`, `If you cancel serial ${serial}, another patient will get this slot. You can book again anytime.`)}</p>
        <Btn variant="danger" onClick={onConfirm}>{t("হ্যাঁ, বাতিল করুন")}</Btn>
        <Btn variant="secondary" onClick={onDismiss}>{t("না, সিরিয়াল রাখুন")}</Btn>
      </div>
    </div>
  );
}

function Toast({ msg }: { msg: string }) {
  return (
    <div role="status" className="fixed bottom-32 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-[#101828] px-4 py-3 text-sm font-semibold text-white shadow-lg">
      {msg}
    </div>
  );
}

/* ---------- app ---------- */

const EMPTY_FORM: PatientForm = { forSelf: true, name: "", phone: "", booker: "", remind: true };

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [history, setHistory] = useState<Screen[]>([]);
  const [district, setDistrictState] = useState(() => localStorage.getItem("district") ?? "বগুড়া");
  const setDistrict = (d: string) => {
    setDistrictState(d);
    localStorage.setItem("district", d);
  };
  const [lang, setLang] = useState<"bn" | "en">(() => (localStorage.getItem("lang") === "en" ? "en" : "bn"));
  const [doc, setDoc] = useState<Doctor>(DOCTORS[0]);
  const [day, setDay] = useState(0);
  const [serial, setSerial] = useState<number | null>(null);
  const [form, setForm] = useState<PatientForm>(EMPTY_FORM);
  const [showErrors, setShowErrors] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(() => {
    try {
      const raw = localStorage.getItem("booking");
      if (!raw) return null;
      const b = JSON.parse(raw);
      const d = DOCTORS.find((x) => x.id === b.doctorId);
      return d ? { ...b, doctor: d } : null;
    } catch {
      return null;
    }
  });
  const [nowServing, setNowServing] = useState(() => {
    try {
      const b = JSON.parse(localStorage.getItem("booking") ?? "null");
      return b ? Math.max(1, b.serial - 3) : 11;
    } catch {
      return 11;
    }
  });
  const [cancelOpen, setCancelOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [favs, setFavs] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("favs") ?? "[]");
    } catch {
      return [];
    }
  });
  const toggleFav = (id: string) =>
    setFavs((f) => {
      const next = f.includes(id) ? f.filter((x) => x !== id) : [...f, id];
      localStorage.setItem("favs", JSON.stringify(next));
      setToast(f.includes(id) ? "আমার ডাক্তার থেকে সরানো হয়েছে" : "আমার ডাক্তারে যোগ হয়েছে");
      return next;
    });
  const [profile, setProfileState] = useState<Profile>(() => {
    try {
      return { name: "", phone: "", ...JSON.parse(localStorage.getItem("profile") ?? "{}") };
    } catch {
      return { name: "", phone: "" };
    }
  });
  const setProfile = (p: Profile) => {
    setProfileState(p);
    localStorage.setItem("profile", JSON.stringify(p));
  };

  useEffect(() => {
    if (booking) {
      const { doctor, ...rest } = booking;
      localStorage.setItem("booking", JSON.stringify({ ...rest, doctorId: doctor.id }));
    } else localStorage.removeItem("booking");
  }, [booking]);

  // simulate the live queue advancing
  useEffect(() => {
    const t = setInterval(() => setNowServing((n) => (booking && n < booking.serial ? n + 1 : n)), 180000);
    return () => clearInterval(t);
  }, [booking]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  const go = (s: Screen) => {
    setHistory((h) => [...h, screen]);
    setScreen(s);
    window.scrollTo({ top: 0 });
  };
  const back = () => {
    setHistory((h) => {
      const prev = h[h.length - 1] ?? "home";
      setScreen(prev);
      return h.slice(0, -1);
    });
    window.scrollTo({ top: 0 });
  };
  const reset = (s: Screen) => {
    setHistory([]);
    setScreen(s);
    window.scrollTo({ top: 0 });
  };
  const startBooking = (d: Doctor) => {
    setDoc(d);
    setDay(0);
    setSerial(null);
    setForm({ ...EMPTY_FORM, name: profile.name, phone: profile.phone });
    go("serial");
  };
  const toggleLang = () => {
    setLang((l) => (l === "bn" ? "en" : "bn"));
  };
  const confirmBooking = () => {
    if (Object.keys(patientErrors(form)).length) {
      setShowErrors(true);
      return;
    }
    const ref = `BK-2612${DAYS[day].d}-${String(serial).padStart(3, "0")}`;
    setBooking({ doctor: doc, day, serial: serial!, patient: form.name.trim(), phone: form.phone, ref });
    setNowServing(Math.max(1, serial! - 3));
    setForm(EMPTY_FORM);
    setShowErrors(false);
    reset("confirm");
  };

  const titles: Partial<Record<Screen, string>> = {
    details: "ডাক্তারের তথ্য",
    serial: "সিরিয়াল নিন",
    patient: "রোগীর তথ্য",
    confirm: "বুকিং নিশ্চিত",
    live: "লাইভ সিরিয়াল",
    help: "সাহায্য",
    mydoctors: "আমার ডাক্তার",
    profile: "প্রোফাইল",
  };
  L = lang;
  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);
  }, [lang]);
  const navActive: Tab | null = screen === "home" || screen === "live" || screen === "mydoctors" || screen === "profile" ? screen : screen === "help" ? "profile" : null;

  return (
    <FavContext.Provider value={{ favs, toggle: toggleFav }}>
    <div className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col bg-[#f8fafc] text-[#101828]">
      <StatusBar />
      {screen !== "home" && <Header title={t(titles[screen]!)} onBack={screen === "confirm" ? () => reset("home") : back} lang={lang} onLang={toggleLang} />}

      {screen === "home" && <HomeScreen lang={lang} onLang={toggleLang} onOpen={(d) => { setDoc(d); go("details"); }} onBook={startBooking} district={district} setDistrict={setDistrict} />}
      {screen === "details" && (
        <>
          <DetailsScreen doc={doc} nowServing={booking?.doctor.id === doc.id ? nowServing : 11} />
          <BottomBar>
            <Btn onClick={() => startBooking(doc)}>{t("সিরিয়াল নিন")}</Btn>
          </BottomBar>
        </>
      )}
      {screen === "serial" && (
        <>
          <SerialScreen doc={doc} day={day} setDay={setDay} serial={serial} setSerial={setSerial} />
          <BottomBar>
            <div className="flex w-full items-center justify-between leading-[1.5]">
              <div className="flex flex-col">
                <p className="text-lg font-semibold">{serial ? `${t("আপনার সিরিয়াল")}: ${bn(serial)}` : t("সিরিয়াল বাছাই করুন")}</p>
                <p className="text-sm text-[#667085]">{serial ? `${t("আনুমানিক সময়")}: ${timeLabel(doc.start + (serial - 1) * 12)}` : tr(`${DAYS[day].long}, ${bn(DAYS[day].d)} ডিসেম্বর`, `${t(DAYS[day].long)}, ${DAYS[day].d} December`)}</p>
              </div>
              <p className="text-lg font-semibold text-[#155eef]">{fmtFee(doc.fee)}</p>
            </div>
            <Btn disabled={!serial} onClick={() => go("patient")}>{t("পরের ধাপ")}</Btn>
          </BottomBar>
        </>
      )}
      {screen === "patient" && (
        <>
          <PatientScreen form={form} setForm={setForm} showErrors={showErrors} />
          <BottomBar>
            <Btn onClick={confirmBooking}>{t("সিরিয়াল নিশ্চিত করুন")}</Btn>
          </BottomBar>
        </>
      )}
      {screen === "confirm" && booking && <ConfirmScreen b={booking} onLive={() => reset("live")} onHome={() => reset("home")} />}
      {screen === "live" && (booking ? <LiveScreen b={booking} nowServing={nowServing} onCancel={() => setCancelOpen(true)} /> : <EmptyLive onHome={() => reset("home")} />)}
      {screen === "help" && <HelpScreen />}

      {screen === "mydoctors" && <MyDoctorsScreen onOpen={(d) => { setDoc(d); go("details"); }} onBook={startBooking} onFind={() => reset("home")} />}
      {screen === "profile" && <ProfileScreen profile={profile} setProfile={setProfile} lang={lang} setLang={setLang} district={district} onHelp={() => go("help")} onToast={setToast} />}

      {navActive && <div aria-hidden className="h-[110px] shrink-0" style={{ height: "calc(100px + env(safe-area-inset-bottom))" }} />}
      {navActive && <BottomNav active={navActive} onNav={(s) => reset(s)} hasBooking={!!booking} favCount={favs.length} />}

      {cancelOpen && booking && (
        <CancelDialog
          serial={booking.serial}
          onDismiss={() => setCancelOpen(false)}
          onConfirm={() => {
            setCancelOpen(false);
            setBooking(null);
            setToast(t("সিরিয়াল বাতিল করা হয়েছে"));
            reset("home");
          }}
        />
      )}
      {toast && <Toast msg={t(toast)} />}
    </div>
    </FavContext.Provider>
  );
}
