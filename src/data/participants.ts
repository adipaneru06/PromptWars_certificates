import { normalizeParticipantName } from '../lib/renderCertificate';

/**
 * Official list of PromptWars x CSSS participants (MIT, Moradabad — 31 Oct 2026).
 */
export const REGISTERED_PARTICIPANTS: readonly string[] = [
  'Piyush Sharma',
  'Talha',
  'Pari Agarwal',
  'Dhruv sengar',
  'Sahil firoz',
  'Shubh Verma',
  'Tanishq Gupta',
  'Almunazza Ghazali',
  'Anuj Diwakar',
  'Meghraj',
  'Mohd Arshan',
  'Akarsh Singh',
  'Devansh wadhva',
  'Adhayan Vishnoi',
  'Aditya Gupta',
  'NIKUNJ GOYAL',
  'Yashfeen',
  'Shubh Agrawal',
  'Bhaskar Sharma',
  'Adithya Sharma',
  'Mohd Samad',
  'Abhishek Kumar',
  'Vibhor Sharma',
  'Tanisha Saxena',
  'kaushal gupta',
  'Yogita Pal',
  'Yash Goswami',
  'Kashish Chauhan',
  'ShouryaVarshney',
  'Ashu Kumar',
  'Aditya Rana',
  'Naman Mathur',
  'Bhoomi Mishra',
  'Kamaxi Sharma',
  'ANSHIKA AGARWAL',
  'Shorya Bhatnagar',
  'IMRAN KHAN',
  'Mohit Saini',
  'Arpit Singh',
  'Saurabh Tiwari',
  'Somil Kashyap',
  'Shweta',
  'Raghav Bhatnagar',
  'Kartikay Kaushik',
  'Aryan Verma',
  'YOGESH',
  'Keshav verma',
  'Gauri Rani',
  'Bhumika Vishnoi',
  'Avi Yadav',
  'Shayan Ansari',
  'Abdul Ahad',
  'Mohammad Taha',
  'Ritik Chaudhary',
  'abhaysingh',
  'KARTIK',
  'Mohammad Rayyan',
  'Aditi Yadav',
  'priyanshu kumar',
  'Pranshi Anand',
  'Ravi Thakur',
  'Vaibhav Jindal',
  'Aakriti Chauhan',
  'Sumit',
  'Gaurika Verma',
  'Mandeep Thakur',
  'Rajat Gupta',
  'Anjali Diwakar',
  'Nitin',
  'Kapil',
  'Pranav kumar Pandey',
  'aditya chaudhary',
  'Ananya Singh',
  'Lakshay Mishra',
  'Netresh Dager',
  'Shreya Singh',
  'Bhumika',
  'Japneet kaur',
  'Vijay',
  'Harsh Sharma',
  'CP Joshi',
  'Asmit Verma',
  'Aditi Singh',
  'Kanishk Ujjawal',
  'Devansh Arora',
  'Maneesha',
  'Ronika Prajapati',
  'LOVEPREET SINGH',
  'Abdulla Tayyab',
  'Arzoo Gupta',
  'Lakshay Agarwal',
  'Shorya Kuchchal',
  'Shagun gupta',
  'Aryan Gupta',
  'Tanu chaudhary',
  'Nikhil Nayal',
  'Jiya',
  'Anushka Singhal',
  'Shaurya Kashyap',
  'Laiha bazil',
];

const EXACT_LOWER_SET = new Set(
  REGISTERED_PARTICIPANTS.map((name) => normalizeParticipantName(name).toLowerCase()),
);

const COMPACT_LOWER_SET = new Set(
  REGISTERED_PARTICIPANTS.map((name) =>
    normalizeParticipantName(name).toLowerCase().replace(/\s+/g, ''),
  ),
);

/**
 * Checks whether the given name matches a registered PromptWars participant
 * (case-insensitive, extra-space-insensitive, and resilient to missing spaces
 * such as "Shourya Varshney" vs "ShouryaVarshney").
 */
export function isRegisteredParticipant(rawName: string): boolean {
  const normalized = normalizeParticipantName(rawName).toLowerCase();
  if (!normalized) return false;

  if (EXACT_LOWER_SET.has(normalized)) {
    return true;
  }

  return COMPACT_LOWER_SET.has(normalized.replace(/\s+/g, ''));
}
