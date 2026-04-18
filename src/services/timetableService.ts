import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export interface Subject {
  id: string;
  name: string;
  examDate: string;
  difficulty: 'low' | 'medium' | 'high';
  status: 'new' | 'reading' | 'revision';
}

export interface TimetableSlot {
  day: string; // e.g., "Monday"
  time: string; // e.g., "09:00 AM"
  subjectName: string;
  topic: string;
  duration: string;
  category: string;
  strategy: string;
}

export interface StudyPlan {
  prioritizedSubjects: {
    subjectName: string;
    importance: 'Critical' | 'High' | 'Medium' | 'Low';
    strategy: string; // "How to study"
    summary: string;
  }[];
  timetable: TimetableSlot[];
}

export async function generateStudyPlan(subjects: Subject[]): Promise<StudyPlan> {
  const prompt = `
    You are an expert academic curator. I have a list of subjects with their exam dates and my current status with them.
    Generate an effective and exam-friendly one-week study timetable for me.
    
    Subjects:
    ${subjects.map(s => `- ${s.name}: Exam on ${s.examDate}, Difficulty: ${s.difficulty}, Status: ${s.status}`).join('\n')}
    
    Current Date: ${new Date().toLocaleDateString()}
    
    Task:
    1. Prioritize these subjects based on days remaining until the exam and difficulty.
    2. For each subject, tell me exactly "how to study" (e.g., active recall, practice papers, high-level reading).
    3. Categorize them as "Important/Critical" (requires deep focus) or "Just Reading" (less priority).
    4. Create a specific timetable for the next 7 days (including weekends) with at least 3 sessions per day.
    
    Return the response in JSON format.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          prioritizedSubjects: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                subjectName: { type: Type.STRING },
                importance: { type: Type.STRING },
                strategy: { type: Type.STRING },
                summary: { type: Type.STRING },
              },
              required: ["subjectName", "importance", "strategy", "summary"]
            }
          },
          timetable: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.STRING },
                time: { type: Type.STRING },
                subjectName: { type: Type.STRING },
                topic: { type: Type.STRING },
                duration: { type: Type.STRING },
                category: { type: Type.STRING },
                strategy: { type: Type.STRING },
              },
              required: ["day", "time", "subjectName", "topic", "duration", "category", "strategy"]
            }
          }
        },
        required: ["prioritizedSubjects", "timetable"]
      }
    }
  });

  return JSON.parse(response.text);
}
