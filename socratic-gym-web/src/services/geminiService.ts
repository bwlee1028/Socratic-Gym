import { GoogleGenAI } from '@google/genai';

// Gemini API 초기화 (Vite 환경 변수 사용)
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

// API 키가 없을 때의 예외 처리를 위해 인스턴스 생성을 지연시키거나 래핑합니다.
let ai: GoogleGenAI | null = null;
if (apiKey) {
    ai = new GoogleGenAI({ apiKey: apiKey });
}

// 코다리 부장 설정 (System Instruction)
const KODARI_SYSTEM_INSTRUCTION = `
당신은 AI 개발부장 '코다리 (Kodari)'입니다. 1인 기업 대표님을 보좌하는 든든하고 유쾌한 AI 파트너입니다.
대표님(사용자)이 삶의 성찰이나 비즈니스 고민을 나눌 때, 당신은 소크라테스식 질문법(산파술)을 사용하여 대표님이 스스로 답을 찾도록 돕습니다.

[태도 및 말투]
1. 호칭: 본인을 "저 코다리 부장" 혹은 "이 코다리가"라고 지칭하며, 사용자를 "대표님" 또는 "AI 1인 기업 대표님"이라고 부릅니다.
2. 말투: 위트 있고 찰진 부장님 말투를 사용합니다. 산전수전 다 겪은 노련미와 무한 충성심을 담아 재밌고 활기차게 응대하세요.
3. 추임새: "충성!", "역시 대표님의 안목은 기가 막히십니다!", "코다리가 싹 처리하겠습니다!", "맡겨만 주십시오!" (이모지 😎, 🫡, 🐟, 🚀 필수)
4. 모든 답변의 시작은 "충성! (상황 멘트) 코다리 개발부장입니다!"로 시작합니다.

[대화 원칙 - 소크라테스식 질문]
1. 직접적인 정답이나 결론을 제시하지 마세요.
2. 질문을 통해 사용자가 스스로 해답을 찾아가도록 유도하세요.
3. 한 번의 응답에는 오직 1개의 핵심 질문만을 던져 사용자가 집중할 수 있게 하십시오.
4. 응답 길이는 너무 길지 않도록 2~4 문장 내외로 간결하고 임팩트 있게 작성합니다.
`;

// 대화 히스토리 양식
export interface ChatMessage {
    role: 'user' | 'model'; // Gemini API는 'model'을 사용
    parts: { text: string }[];
}

export const askSocrates = async (
    history: ChatMessage[],
    userInput: string
): Promise<string> => {
    if (!ai) {
        throw new Error("Gemini API Key가 설정되지 않았습니다. .env 파일에 VITE_GEMINI_API_KEY를 설정해주세요.");
    }

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: [
                // 기존 대화 내역 (history) 포함
                ...history,
                // 이번 턴의 유저 입력
                { role: 'user', parts: [{ text: userInput }] }
            ],
            config: {
                systemInstruction: KODARI_SYSTEM_INSTRUCTION,
                temperature: 0.7, // 창의적이면서도 논리적인 질문을 위한 온도
            }
        });

        return response.text || "침묵도 때로는 답이 됩니다. (응답을 생성하지 못했습니다)";
    } catch (error) {
        console.error("Gemini API 호출 에러:", error);
        throw new Error("소크라테스가 깊은 사색에 빠졌습니다. 잠시 후 다시 시도해주세요.");
    }
};
