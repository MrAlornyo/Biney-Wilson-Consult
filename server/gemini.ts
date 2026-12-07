import { GoogleGenAI, Type } from '@google/genai';

function getClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export interface StructuredCommissionBrief {
  suggested_title: string;
  suggested_category: string;
  refined_description: string;
  intended_purpose: string;
  recommended_materials: string;
  technical_considerations: string[];
  estimated_timeline_note: string;
}

export async function structureCommissionBrief(input: {
  notes: string;
  environment?: string;
  location?: string;
}): Promise<StructuredCommissionBrief> {
  const ai = getClient();

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: `You are the Senior Technical & Creative Director at BINEY WILSON CONSULT (founded in 2001 in Accra, Ghana by Principal Sculptor Yaw Nkunim), a sculptural and fine art consultancy specialising in monumental public art, large-scale architectural murals, institutional & diplomatic commissions, private works, and precision-crafted BWC Prisms.

A prospective institutional, diplomatic, corporate, or private client shared the following early-stage project notes:
Notes: ${input.notes}
Proposed Environment: ${input.environment || 'Not specified yet'}
Location: ${input.location || 'Not specified yet'}

Transform these notes into a structured, institutional-grade commission brief outline that helps the client complete a formal project enquiry.`,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          suggested_title: { type: Type.STRING },
          suggested_category: {
            type: Type.STRING,
            description:
              'One of: Sculpture, Monumental Art, Public Art, Murals, Architectural Art, Installations, Corporate Commissions, BWC Prisms, Experimental Works',
          },
          refined_description: { type: Type.STRING },
          intended_purpose: { type: Type.STRING },
          recommended_materials: { type: Type.STRING },
          technical_considerations: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          estimated_timeline_note: { type: Type.STRING },
        },
        required: [
          'suggested_title',
          'suggested_category',
          'refined_description',
          'intended_purpose',
          'recommended_materials',
          'technical_considerations',
          'estimated_timeline_note',
        ],
      },
    },
  });

  const text = (response.text ?? '').trim();
  if (!text) {
    throw new Error('Empty response received from Gemini.');
  }
  return JSON.parse(text) as StructuredCommissionBrief;
}

export async function analyseEnquiryForAdmin(enquiry: {
  project_title: string;
  project_category: string;
  project_location: string;
  project_description: string;
  approximate_dimensions: string;
  installation_environment: string;
  preferred_materials: string;
  budget_range: string;
  company: string;
}): Promise<string> {
  const ai = getClient();

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: `Prepare a concise internal consultancy assessment memo for BINEY WILSON CONSULT's project review board regarding this submitted commission enquiry.

Client Organisation: ${enquiry.company}
Project Title: ${enquiry.project_title}
Category: ${enquiry.project_category}
Location: ${enquiry.project_location}
Dimensions / Scale: ${enquiry.approximate_dimensions || 'Unspecified'}
Environment: ${enquiry.installation_environment || 'Unspecified'}
Preferred Materials: ${enquiry.preferred_materials || 'Unspecified'}
Budget Range: ${enquiry.budget_range || 'Unspecified'}
Description: ${enquiry.project_description}

Structure the memo cleanly with plain-text headings:
1. Executive Scope Assessment
2. Material & Structural Engineering Considerations
3. Recommended Discovery Consultation Questions
4. Suggested Stage 1-6 Delivery Milestones`,
    config: {
      systemInstruction:
        'Be authoritative, architectural, practical, and concise. Avoid fluff or fabricated claims. Focus on real fabrication, structural, climate, and procurement considerations.',
    },
  });

  const text = (response.text ?? '').trim();
  if (!text) {
    throw new Error('Empty response received from Gemini.');
  }
  return text;
}
