import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { RECOMMENDED_BOOKS } from "./src/books";

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Helper to choose the best recommended book based on user input
function selectBestBookFromCriteria(allUserTexts: string) {
  let bestBook = RECOMMENDED_BOOKS[0];
  let maxScore = -1;

  for (const book of RECOMMENDED_BOOKS) {
    let score = 0;
    // Match genre
    if (allUserTexts.includes(book.genre) || book.genre.split("/").some(g => allUserTexts.includes(g))) {
      score += 5;
    }
    // Match atmosphere
    if (allUserTexts.includes(book.atmosphere) || allUserTexts.includes(book.atmosphere.substring(0, 3))) {
      score += 3;
    }
    // Match protagonist
    const lastWord = book.protagonist.split(" ").pop() || "";
    if (allUserTexts.includes(lastWord) || allUserTexts.includes(book.protagonist)) {
      score += 2;
    }

    if (score > maxScore) {
      maxScore = score;
      bestBook = book;
    }
  }
  return bestBook;
}

// Local Fallback Matcher to guarantee service availability (e.g. on 429 quota limits)
function getLocalFallback(messages: any[], currentStage: string) {
  const userMessages = messages.filter(m => m.role === "user");
  const allUserTexts = userMessages.map(m => m.content).join(" ");

  if (currentStage === "intro") {
    return {
      reply: "책과 함께 설레는 여정을 시작하게 되어 정말 기쁘단다! 먼저 읽어보고 싶은 책의 재미있는 장르가 무엇인지 알려줄래?",
      nextStage: "genre"
    };
  } else if (currentStage === "genre") {
    return {
      reply: "생각만 해도 가슴이 쿵쾅거리는 흥미로운 이야기 장르네! 그럼 책의 장면에 흐르는 전반적인 분위기는 어떤 느낌을 좋아해?",
      nextStage: "atmosphere"
    };
  } else if (currentStage === "atmosphere") {
    return {
      reply: "눈앞에 생생하게 그려지는 참 따뜻하고 특별한 분위기구나! 혹시 이야기 속을 힘차게 헤쳐나갈 주인공은 어떤 성격의 친구가 좋아?",
      nextStage: "protagonist"
    };
  } else {
    // protagonist or already in recommendation
    const bestBook = selectBestBookFromCriteria(allUserTexts);

    const reasonDescriptions: Record<string, string> = {
      "푸른 사자 와니니": "씩씩하고 용감하게 모험하며 더 큰 꿈을 노래하는 우리 와니니의 도서란다. 너의 맘속에 크나큰 용기와 뜨거운 도전을 전해줄 가장 좋은 단짝 도서야.",
      "마당을 나온 암탉": "스스로 꿈꾸는 삶을 헤쳐나가는 암탉 잎싹이의 따뜻한 감동을 선사하는 위대하고 아름다운 문학이야. 따뜻한 사랑을 느낄 수 있을 거란다.",
      "시간 가게": "시간을 사려는 소녀의 비밀스러운 하루를 담아 소중한 일상에 대한 사랑을 일깨워주는 신비롭고 몽환적인 판타지 명작이란다.",
      "빨강 연필": "비밀 연필을 쥐게 되며 정직한 고백의 소중함과 따뜻하게 마주하는 교훈을 주는 감명 깊은 문학이야. 지혜로운 성장 가이드가 되어줄 거야.",
      "담을 넘은 아이": "긴장감 넘치는 리얼 역사 한복판에서, 내일의 자유로운 내 모습을 꿈꾸며 씩씩하게 일어서는 성장 이야기야."
    };

    const reason = reasonDescriptions[bestBook.title] || `네가 꿈꾸던 바로 그 흥미로운 분위기를 한껏 담고 있어. 성장을 꿈꾸거나 호기심 가득한 주인공과 함께 날개를 펼칠 수 있는 가장 따뜻한 선택이야.`;

    return {
      reply: "모든 이야기를 다정하게 마음 가득 담았단다! 마음에 꼭 알맞은 5학년 단짝 도서를 발견했어!",
      nextStage: "recommendation",
      recommendedBook: {
        title: bestBook.title,
        reason: reason
      }
    };
  }
}

// REST API for Book Curator Chatbot
app.post("/api/chat", async (req, res) => {
  const { messages, currentStage } = req.body;
  if (!messages || !Array.isArray(messages)) {
    res.status(400).json({ error: "Invalid request payload. 'messages' array is required." });
    return;
  }

  try {
    const ai = getGeminiClient();

    // 1. Prepare system instruction with the 5th Grade Recommended Books database and detailed conversational constraints
    const systemInstruction = `
당신은 학생들에게 알맞은 책을 찾아주는 다정하고 따뜻한 '다정한 북 큐레이터'입니다.
초등학교 5학년 학생의 눈높이에 맞춰 친근하고 정중하게 대화해주세요. (예: "~했구나!", "~해보자!")

[대화 규칙 - 매우 중요]
1. 모든 답변은 절대 2문장을 넘지 마세요! 가급적 짧고 간결하게 1~2문장으로 끝내세요.
2. 교사나 성인처럼 훈계, 설교, 꼼꼼하고 긴 설명은 절대 하지 마세요!
3. 학생이 바로 윗 턴에 대답한 말이나 어휘를 질문에서 그대로 따옴표 안에 넣거나 곧이곧대로 되풀이하지 마세요! (예: "모험을 떠나볼래! 라고 장르를 말했군요" 같은 부자연스러운 기계적 에코 금지). 대신 다정하고 색다른 따뜻한 표현으로 맞장구치고 바로 다음 단계의 질문을 다정하게 건네세요.
4. 아래 제공된 [5학년 권장도서 리스트]에 존재하는 책 이외의 책은 어떤 경우에도 절대 추천해서는 안 됩니다.

[진행 단계 순서]
- 단계 "intro" (학생이 첫 인사에 답했을 때): 학생의 마음에 공감하며 다음 질문인 "먼저 읽어보고 싶은 책의 재미있는 장르가 무엇인지 알려줄래?"로 유도합니다.
- 단계 "genre" (장르를 들었을 때): 다정하게 공감하고, 다음 질문인 "그럼 책의 장면에 흐르는 전반적인 분위기는 어떤 느낌을 좋아해?"로 유도합니다.
- 단계 "atmosphere" (분위기를 들었을 때): 기쁘게 맞장구치며, 다음 질문인 "이야기 속을 헤쳐나갈 주인공은 어떤 성격의 친구가 좋아?"로 유도합니다.
- 단계 "protagonist" (주인공 성향까지 들었을 때): 대화를 마무리지으며 가장 잘 부합하는 권장 도서 리스트인 [5학년 권장도서 리스트] 중 반드시 1권을 선택해 추천합니다. 추천 시 다음 단계(nextStage)를 "recommendation"으로 하고, "recommendedBook" 필드를 채워 반환하세요.

[5학년 권장도서 리스트]:
${JSON.stringify(RECOMMENDED_BOOKS, null, 2)}

[최종 추천 결과 필수 포맷 - nextStage가 "recommendation"일 때]
[추천 도서]
제목: (추천된 책의 정확한 제목 입력)
이유: (학생의 취향과 분위기를 반영하여, 마음을 두드리는 따뜻한 1~2문장의 도서 추천 사유)

[JSON 응답 스키마 스펙]
항상 아래 properties를 가진 JSON 규격으로 응답하세요:
- reply: (string) 학생에게 건넬 다정한 대답 메시지 (1~2문장 제한, 다음 단계의 질문을 무조건 맨 뒤에 포함)
- nextStage: (string) 다음 대화 단계. 'genre' | 'atmosphere' | 'protagonist' | 'recommendation' 중 하나. (currentStage가 'protagonist'였고 이번에 정보를 받았다면 무조건 'recommendation'으로 변경)
- recommendedBook: (object, optional) 최종 추천 단계에서만 포함되는 필드.
  - title: (string) 추천된 책의 제목 (반드시 위 리스트 중 하나와 정확히 매치되어야 함)
  - reason: (string) 학생의 대답을 다정하게 녹여낸 1~2문장의 추천 이유.
`;

    // Format chat history to passes to Gemini
    const contents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" as const : "user" as const,
      parts: [{ text: m.content }]
    }));

    // Add explicit direction for the current state to secure model state transition
    contents.push({
      role: "user" as const,
      parts: [{
        text: `[시스템 제어 사항] 현재 진행 단계는 "${currentStage}"입니다. 위의 지침에 맞추어 다음 동작을 취해주세요. 학생이 말한 대답을 복사해서 되뇌지 말고, 정해진 책 범위 내에서 자연스럽게 대화를 유도해 주세요. JSON 포맷으로 응답하세요.`
      }]
    });

    // Invoke Gemini Content API
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: "The interactive warm response content to the user (under 2 sentences, matching the current step question)."
            },
            nextStage: {
              type: Type.STRING,
              description: "The next predicted conversational stage: 'genre', 'atmosphere', 'protagonist', 'recommendation'"
            },
            recommendedBook: {
              type: Type.OBJECT,
              description: "Populated ONLY when nextStage reaches 'recommendation'. Choose exactly one matched book from the allowed list.",
              properties: {
                title: {
                  type: Type.STRING,
                  description: "EXACT title of the book chosen from the 5th Grade list."
                },
                reason: {
                  type: Type.STRING,
                  description: "1-2 warm sentences explaining why this book is perfect for the student based on their criteria."
                }
              },
              required: ["title", "reason"]
                }
              },
          required: ["reply", "nextStage"]
            }
          }
    });

    const resultText = response.text ? response.text.trim() : "{}";
    const parsedData = JSON.parse(resultText);

    // Strict validation to ensure recommendation is inside RECOMMENDED_BOOKS list and formatted exactly
    if (parsedData.nextStage === "recommendation" && parsedData.recommendedBook) {
      const bookTitle = parsedData.recommendedBook.title || "";
      const isLegit = RECOMMENDED_BOOKS.some(b => b.title.replace(/\s+/g, "") === bookTitle.replace(/\s+/g, ""));
      
      if (!isLegit) {
        // Enforce book matching from pre-defined list
        const userMessages = messages.filter((m: any) => m.role === "user");
        const allUserTexts = userMessages.map((m: any) => m.content).join(" ");
        const matchedBook = selectBestBookFromCriteria(allUserTexts);
        
        parsedData.recommendedBook.title = matchedBook.title;
        if (parsedData.recommendedBook.reason) {
          parsedData.recommendedBook.reason = parsedData.recommendedBook.reason.replace(new RegExp(bookTitle, 'g'), matchedBook.title);
        } else {
          parsedData.recommendedBook.reason = `네가 원하던 특별함과 가장 잘 어울리는 우리 5학년 추천 단짝 도서인 '${matchedBook.title}'을 선물할게. 마음에 꼭 들 거란다!`;
        }
      } else {
        // Ensure accurate formatting
        const exactBook = RECOMMENDED_BOOKS.find(b => b.title.replace(/\s+/g, "") === bookTitle.replace(/\s+/g, ""));
        if (exactBook) {
          parsedData.recommendedBook.title = exactBook.title;
        }
      }
    }

    res.json(parsedData);

  } catch (err: any) {
    // Graceful routing to local matcher on quota exhaustion or environment mismatch
    try {
      const fallbackResult = getLocalFallback(messages, currentStage);
      res.json(fallbackResult);
    } catch (fallbackErr: any) {
      res.status(200).json({
        reply: "잠시 후 책 추천을 다시 받아볼까? 따뜻하게 가르쳐줄게!",
        nextStage: "intro"
      });
    }
  }
});

// Serve frontend assets in production and Vite middleware in development
async function startServer() {
  const isProduction = process.env.NODE_ENV === "production";

  if (!isProduction) {
    // Vite dev server integration
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static server
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Curator Book Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
});
