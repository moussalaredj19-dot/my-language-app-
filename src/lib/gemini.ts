import {
  ExercisePack,
  InteractiveSprintStep,
  LanguageAlphabet,
} from '../types';

async function postGeminiApi<T>(endpoint: string, payload: Record<string, unknown>, fallbackMsg: string): Promise<T> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const rawText = await response.text();
  let parsed: unknown = null;
  if (rawText) {
    try {
      parsed = JSON.parse(rawText);
    } catch {
      throw new Error(fallbackMsg);
    }
  }

  if (!response.ok) {
    const errMessage =
      parsed &&
      typeof parsed === 'object' &&
      'error' in parsed &&
      typeof (parsed as { error?: unknown }).error === 'string'
        ? (parsed as { error: string }).error
        : fallbackMsg;
    throw new Error(errMessage || fallbackMsg);
  }

  if (!parsed || typeof parsed !== 'object') {
    throw new Error(fallbackMsg);
  }

  return parsed as T;
}

export async function generateExercisesPack(params: {
  nativeLanguage?: string;
  targetLanguage?: string;
  level?: number;
  purpose?: string;
}): Promise<ExercisePack> {
  return postGeminiApi<ExercisePack>(
    '/api/gemini/exercises',
    params,
    'تعذر توليد التمارين حالياً. يرجى المحاولة مجدداً.'
  );
}

export async function evaluateWritingAnswer(params: {
  nativeLanguage?: string;
  targetLanguage?: string;
  level?: number;
  promptText: string;
  expectedAnswer: string;
  userAnswer: string;
}): Promise<{
  score: number;
  isCorrect: boolean;
  correctedText: string;
  feedback: string;
  tip: string;
}> {
  if (!params.userAnswer.trim()) {
    throw new Error('يرجى كتابة إجابتك أولاً.');
  }
  return postGeminiApi(
    '/api/gemini/evaluate-writing',
    params,
    'تعذر تقييم الإجابة حالياً.'
  );
}

export async function sendCoachChatTurn(params: {
  nativeLanguage?: string;
  targetLanguage?: string;
  level?: number;
  purpose?: string;
  scenario?: string;
  history?: { role?: string; text?: string }[];
  message: string;
}): Promise<{
  replyTarget: string;
  replyTransliteration: string;
  replyTranslation: string;
  userCorrection: string;
  suggestedReplies: string[];
}> {
  if (!params.message.trim()) {
    throw new Error('الرسالة مطلوبة.');
  }
  return postGeminiApi(
    '/api/gemini/chat',
    params,
    'تعذر الاتصال بالمدرب الذكي حالياً.'
  );
}

export async function translateQuickPhrase(params: {
  text: string;
  sourceLanguage?: string;
  targetLanguage?: string;
}): Promise<{
  translation: string;
  pronunciation: string;
  example: string;
  exampleTranslation: string;
}> {
  if (!params.text.trim()) {
    throw new Error('يرجى إدخال النص للترجمة.');
  }
  return postGeminiApi(
    '/api/gemini/translate',
    params,
    'تعذر الترجمة حالياً. يرجى المحاولة بعد قليل.'
  );
}

export async function generateInteractiveSprint(params: {
  nativeLanguage?: string;
  targetLanguage?: string;
  level?: number;
  purpose?: string;
}): Promise<{ steps: InteractiveSprintStep[] }> {
  return postGeminiApi<{ steps: InteractiveSprintStep[] }>(
    '/api/gemini/sprint',
    params,
    'تعذر توليد الجولة التفاعلية حالياً.'
  );
}

export async function generateLanguageAlphabet(params: {
  nativeLanguage?: string;
  targetLanguage?: string;
}): Promise<LanguageAlphabet> {
  return postGeminiApi<LanguageAlphabet>(
    '/api/gemini/alphabet',
    params,
    'تعذر تحميل حروف اللغة حالياً.'
  );
}
