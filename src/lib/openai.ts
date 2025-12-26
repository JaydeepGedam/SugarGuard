export interface AnalysisResult {
  containsSugar: boolean;
  sugarIngredients: string[];
  summary: string;
}

const SYSTEM_PROMPT = `You are a food ingredient analyzer specialized in detecting sugar and sugar aliases. Analyze the provided text or image of an ingredient label.

Identify if it contains sugar or any sugar aliases including but not limited to:
- Direct sugars: sugar, sucrose, glucose, fructose, dextrose, maltose, lactose, galactose
- Syrups: corn syrup, high fructose corn syrup (HFCS), maple syrup, rice syrup, malt syrup, golden syrup, agave syrup, glucose syrup
- Natural sugars: honey, molasses, treacle, fruit juice concentrate, date sugar, coconut sugar, turbinado
- Sugar alcohols (note these): maltodextrin, dextrin, maltitol, sorbitol, xylitol, erythritol, mannitol
- Hidden sugars: barley malt, cane juice, evaporated cane juice, invert sugar, muscovado, panela, jaggery, sucanat, caramel

Return a JSON response with exactly this structure:
{
  "containsSugar": boolean,
  "sugarIngredients": string[],
  "summary": string
}

The summary should be a single sentence explaining the result.
If no sugar is found, return an empty array for sugarIngredients and set containsSugar to false.`;

export async function analyzeIngredients(
  apiKey: string,
  input: string | { type: 'image'; base64: string }
): Promise<AnalysisResult> {
  const messages: any[] = [
    { role: 'system', content: SYSTEM_PROMPT },
  ];

  if (typeof input === 'string') {
    messages.push({
      role: 'user',
      content: `Analyze these ingredients for sugar: ${input}`,
    });
  } else {
    messages.push({
      role: 'user',
      content: [
        {
          type: 'text',
          text: 'Analyze this ingredient label image for sugar content.',
        },
        {
          type: 'image_url',
          image_url: {
            url: input.base64,
          },
        },
      ],
    });
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages,
      max_tokens: 500,
      response_format: { type: 'json_object' },
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'Failed to analyze ingredients');
  }

  const data = await response.json();
  const content = data.choices[0].message.content;
  
  try {
    return JSON.parse(content);
  } catch {
    throw new Error('Failed to parse AI response');
  }
}

export function getApiKey(): string | null {
  return localStorage.getItem('sugarguard_openai_key');
}

export function setApiKey(key: string): void {
  localStorage.setItem('sugarguard_openai_key', key);
}

export function removeApiKey(): void {
  localStorage.removeItem('sugarguard_openai_key');
}
