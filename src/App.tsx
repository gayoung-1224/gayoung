import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Send, 
  RefreshCw, 
  Copy, 
  Check, 
  BookOpen, 
  Compass, 
  Gift, 
  Smile, 
  Star,
  ChevronRight
} from "lucide-react";
import { RECOMMENDED_BOOKS, Book } from "./books";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

type Stage = "intro" | "genre" | "atmosphere" | "protagonist" | "recommendation";

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>( [
    {
      id: "init",
      role: "assistant",
      content: "안녕! 오늘 읽을 재미있는 책을 함께 찾아볼까? 어떤 책을 좋아해?"
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [stage, setStage] = useState<Stage>("intro");
  const [loading, setLoading] = useState(false);
  const [recommendedBook, setRecommendedBook] = useState<{ title: string; reason: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const [particles, setParticles] = useState<{ id: number; x: number; y: number; color: string; size: number }[]>([]);

  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest chat node
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // Clean trigger for success particles
  const triggerParticles = () => {
    const colors = ["#F59E0B", "#10B981", "#3B82F6", "#EC4899", "#8B5CF6", "#EF4444"];
    const newParticles = Array.from({ length: 45 }).map((_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100, // percentage x
      y: Math.random() * 100, // percentage y
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 8 + 6
    }));
    setParticles(newParticles);
    setTimeout(() => {
      setParticles([]);
    }, 4000);
  };

  // Stage step number helper
  const getStageStepNum = () => {
    switch (stage) {
      case "intro": return 0;
      case "genre": return 1;
      case "atmosphere": return 2;
      case "protagonist": return 3;
      case "recommendation": return 3;
      default: return 0;
    }
  };

  // Stage details for the timeline
  const STAGES_TIMELINE = [
    { key: "intro", label: "반가운 인사", num: 1 },
    { key: "genre", label: "장르 찾기", num: 2 },
    { key: "atmosphere", label: "책의 분위기", num: 3 },
    { key: "protagonist", label: "주인공 성격", num: 4 }
  ];

  // Tag helper choices based on the current stage
  const getHelperTags = () => {
    switch (stage) {
      case "intro":
        return [
          "재미있는 이야기 읽고 싶어! 📖", 
          "오늘 마음이 따뜻해지는 책 있을까? 🌸", 
          "신나는 모험을 떠나볼래! 🦁"
        ];
      case "genre":
        return ["모험 🦁", "판타지 ⏳", "동화 🐔", "문학 ✏️", "역사 🏡", "과학 🧠", "사회 🎒", "수학 ♾️"];
      case "atmosphere":
        return ["감동적인 ✨", "신비로운 🌌", "긴장감 넘치는 🕵️", "따뜻한 🧺", "유쾌하고 공감되는 💥", "재미있는 🤖"];
      case "protagonist":
        return ["용감한 친구 🦁", "성장을 꿈꾸는 아이 🌱", "호기심 가득한 탐험가 🗺️", "비밀을 간직한 인물 👥", "이야기를 만드는 아이 ✍️"];
      default:
        return [];
    }
  };

  // Submit conversation message to Full-stack Node.js server
  const handleSendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setErrorText(null);
    setInputVal("");

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed
    };
    
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({ role: m.role, content: m.content })),
          currentStage: stage
        })
      });

      if (!response.ok) {
        throw new Error("서버와의 연결이 고르지 못해요. 다시 한번 시도해볼까요?");
      }

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      const assistantMsg: ChatMessage = {
        id: `curator-${Date.now()}`,
        role: "assistant",
        content: data.reply
      };
      
      setMessages(prev => [...prev, assistantMsg]);
      
      if (data.nextStage) {
        setStage(data.nextStage);
        if (data.nextStage === "recommendation" && data.recommendedBook) {
          setRecommendedBook(data.recommendedBook);
          triggerParticles();
        }
      }
    } catch (error: any) {
      console.error(error);
      setErrorText(error.message || "오류가 발생했어요. 다시 한번 말씀해주세요.");
    } finally {
      setLoading(false);
    }
  };

  // On clicking quick tag
  const handleTagClick = (tag: string) => {
    const processedText = tag.replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD10-\uDDFF]/g, "").trim();
    handleSendMessage(processedText);
  };

  // Reset dialogue session
  const handleReset = () => {
    setMessages([
      {
        id: "init",
        role: "assistant",
        content: "안녕! 오늘 읽을 재미있는 책을 함께 찾아볼까? 어떤 책을 좋아해?"
      }
    ]);
    setInputVal("");
    setStage("intro");
    setRecommendedBook(null);
    setCopied(false);
    setErrorText(null);
  };

  const matchedBookDetail = recommendedBook 
    ? (RECOMMENDED_BOOKS.find(b => b.title.replace(/\s+/g, "") === recommendedBook.title.replace(/\s+/g, "")) || RECOMMENDED_BOOKS[0])
    : null;

  const rawRecommendationBlock = recommendedBook ? `[추천 도서] 
제목: ${recommendedBook.title}
이유: ${recommendedBook.reason}` : "";

  const handleCopyToClipboard = () => {
    if (!rawRecommendationBlock) return;
    navigator.clipboard.writeText(rawRecommendationBlock);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between max-w-5xl mx-auto bg-[#FFF9F2] text-[#2D2D2D] relative overflow-hidden" id="app-container">
      
      {/* Background Particles Decoration */}
      <AnimatePresence>
        {particles.map(p => (
          <motion.div
            key={p.id}
            initial={{ y: "110vh", x: `${p.x}vw`, scale: 0, opacity: 1 }}
            animate={{ y: "-10vh", x: `${p.x + (Math.random() * 20 - 10)}vw`, scale: [0, 1.2, 0.8, 0], opacity: [0, 1, 0.8, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: Math.random() * 2.5 + 1.5, ease: "easeOut" }}
            className="absolute rounded-full pointer-events-none z-50 shadow-sm"
            style={{ backgroundColor: p.color, width: p.size, height: p.size }}
          />
        ))}
      </AnimatePresence>

      {/* HEADER SECTION - Beautiful vibrant orange banner */}
      <header className="h-20 bg-white border-b-2 border-orange-100 flex items-center justify-between px-6 md:px-10 shadow-sm shrink-0" id="header-nav">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center text-white shadow-md select-none transform hover:rotate-6 transition-all">
            <span className="text-2xl">📚</span>
          </div>
          <h1 className="text-xl md:text-2xl font-black tracking-tight text-orange-600 transition-colors" id="app-title">
            다정한 북 큐레이터
          </h1>
        </div>
        
        <div className="flex gap-2 md:gap-4 items-center">
          <div className="hidden sm:inline-block px-4 py-2 bg-orange-50 rounded-full text-orange-600 font-bold text-xs md:text-sm border border-orange-100">
            5학년 권장도서
          </div>
          <div className="px-4 py-2 bg-blue-50 rounded-full text-blue-600 font-bold text-xs md:text-sm border border-blue-100 shadow-xs">
            진행 단계: {getStageStepNum()}/3
          </div>
        </div>
      </header>

      {/* CORE WORKSPACE CONTENT AREA */}
      <main className="flex-1 flex flex-col p-4 md:p-10 gap-6 justify-center overflow-y-auto" id="core-playground">
        
        {/* Dynamic Stepper indicators rendered beautifully */}
        {stage !== "recommendation" && (
          <div className="w-full max-w-xl mx-auto bg-white/70 backdrop-blur-md rounded-2xl p-4 border border-orange-100/50 shadow-sm flex flex-col items-center gap-2 mb-2" id="vibrant-stepper">
            <div className="flex items-center justify-between w-full relative pl-2 pr-2">
              <div className="absolute left-4 right-4 top-4 h-[3px] bg-orange-100 -z-10 rounded-full" />
              <div 
                className="absolute left-4 top-4 h-[3px] bg-orange-400 transition-all duration-500 ease-out -z-10 rounded-full"
                style={{
                  width: `${stage === "intro" ? 0 : stage === "genre" ? 33 : stage === "atmosphere" ? 66 : 100}%`
                }}
              />

              {STAGES_TIMELINE.map((item, index) => {
                const stagesKeys = STAGES_TIMELINE.map(s => s.key);
                const currentIdx = stagesKeys.indexOf(stage);
                const isComp = index < currentIdx;
                const isAct = index === currentIdx;

                return (
                  <div key={item.key} className="flex flex-col items-center relative z-10 transition-all">
                    <div 
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all duration-300 ${
                        isComp ? "bg-orange-500 text-white shadow-md scale-105" :
                        isAct ? "bg-blue-500 text-white ring-4 ring-blue-100 shadow-md scale-110" :
                        "bg-[#FFFaf5] text-orange-300 border border-orange-100"
                      }`}
                    >
                      {isComp ? <Check size={14} strokeWidth={3} /> : item.num}
                    </div>
                    <span className={`text-[10px] md:text-xs mt-1.5 font-bold transition-colors ${isAct ? "text-blue-600 font-extrabold" : "text-orange-400"}`}>
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="w-full max-w-4xl mx-auto flex-1 flex flex-col justify-start relative" id="chat-and-reveal-board">
          <AnimatePresence mode="wait">
            
            {stage !== "recommendation" ? (
              
              /* ACTIVE CONVERSATION FLOW */
              <motion.div 
                key="interactive-chat-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="w-full flex-1 flex flex-col justify-between overflow-hidden gap-4"
              >
                {/* Scrollable Dialogue Feed */}
                <div 
                  ref={chatContainerRef}
                  className="flex-1 overflow-y-auto min-h-[280px] max-h-[380px] pr-2 space-y-6"
                  id="chat-elements-box"
                >
                  {messages.map((m) => {
                    const isAsst = m.role === "assistant";
                    return (
                      <div 
                        key={m.id}
                        className={`flex items-start gap-4 max-w-full md:max-w-2xl ${isAsst ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                      >
                        {/* Custom visual avatar node */}
                        {isAsst ? (
                          <div className="w-12 h-12 bg-white rounded-2xl border-2 border-orange-200 flex items-center justify-center text-2xl shadow-sm hover:scale-105 transition-all flex-shrink-0 select-none">
                            🦒
                          </div>
                        ) : (
                          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-2xl shadow-sm border-2 border-blue-200 flex-shrink-0 select-none">
                            👤
                          </div>
                        )}

                        {/* Interactive message container body */}
                        <div className="flex flex-col">
                          <span className={`text-[10px] text-orange-400/80 font-black tracking-wider mb-1 pl-1 ${!isAsst && "text-right pr-1 text-blue-400"}`}>
                            {isAsst ? "다정이 큐레이터" : "귀여운 학생"}
                          </span>
                          
                          <div 
                            className={`p-5 rounded-2xl shadow-sm border text-sm md:text-base leading-relaxed transition-all duration-300 ${
                              isAsst 
                                ? "bg-white text-gray-700 rounded-tl-none border-orange-100/80 font-medium" 
                                : "bg-blue-500 text-white rounded-tr-none border-blue-600 font-bold shadow-md shadow-blue-100"
                            }`}
                          >
                            {m.content}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Typing/Thinking loading line */}
                  {loading && (
                    <div className="flex items-start gap-4 mr-auto">
                      <div className="w-12 h-12 bg-white rounded-2xl border-2 border-orange-200 flex items-center justify-center text-2xl shadow-sm animate-spin text-orange-400">
                        🌀
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-orange-400/80 font-black mb-1 pl-1">생각하고 있어요...</span>
                        <div className="bg-white p-5 rounded-2xl rounded-tl-none border border-orange-100/80 flex items-center gap-1.5 shadow-sm">
                          <span className="w-2.5 h-2.5 rounded-full bg-orange-400 animate-bounce" />
                          <span className="w-2.5 h-2.5 rounded-full bg-orange-400 animate-bounce [animation-delay:0.2s]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-orange-400 animate-bounce [animation-delay:0.4s]" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Local error notice banner */}
                  {errorText && (
                    <div className="p-4 bg-red-50 border-2 border-red-200 text-red-700 rounded-2xl text-xs md:text-sm font-bold flex items-center gap-2">
                      <span className="p-1.5 rounded-full bg-red-200 text-red-800">⚠️</span>
                      <p>{errorText}</p>
                    </div>
                  )}
                </div>

                {/* Suggestions Pills Board */}
                <div className="bg-white/80 backdrop-blur-md border-2 border-orange-100 rounded-3xl p-4 shadow-sm" id="suggestions-tab">
                  <p className="text-[10px] md:text-xs text-orange-600 font-black tracking-wider uppercase mb-2.5 flex items-center gap-1.5 pl-1 select-none">
                    <Compass size={14} className="text-orange-500" />
                    다정하게 건네받은 대답 버튼 (클릭하면 바로 입력돼요!)
                  </p>
                  <div className="flex flex-wrap gap-2 max-h-24 overflow-y-auto">
                    {getHelperTags().map(tag => (
                      <button
                        key={tag}
                        onClick={() => handleTagClick(tag)}
                        disabled={loading}
                        className="text-xs md:text-sm font-bold py-2 px-4 rounded-full bg-orange-50 hover:bg-orange-100 border border-orange-100 hover:border-orange-200 text-orange-700 hover:text-orange-800 transition-all active:scale-95 shadow-xs disabled:opacity-50 disabled:pointer-events-none"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message input space */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage(inputVal);
                  }}
                  className="bg-white border-2 border-orange-100 rounded-full h-16 p-2 flex items-center gap-3 shadow-md focus-within:border-orange-300 transition-all shrink-0"
                  id="typed-input-form"
                >
                  <input
                    type="text"
                    value={inputVal}
                    placeholder="다른 재미있는 책 조건이나 생각도 직접 자유롭게 적어 보세요!"
                    maxLength={100}
                    onChange={(e) => setInputVal(e.target.value)}
                    disabled={loading}
                    id="user-typed-input"
                    className="flex-1 bg-transparent focus:outline-none text-gray-700 font-bold text-sm md:text-base pl-6 pr-2 placeholder:text-gray-400"
                  />
                  <button
                    type="submit"
                    disabled={!inputVal.trim() || loading}
                    id="submit-message-btn"
                    className="h-12 w-12 bg-orange-500 hover:bg-orange-600 disabled:bg-stone-200 disabled:opacity-50 hover:scale-105 active:scale-95 hover:shadow transition-all rounded-full flex items-center justify-center shrink-0 cursor-pointer text-white shadow-md"
                  >
                    <Send size={18} />
                  </button>
                </form>

              </motion.div>
            ) : (
              
              /* STAGING REVEAL: PERFECT VIBRANT PALETTE CARD FOR THE SELECTED BOOK */
              <motion.div
                key="book-recommendation-view"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full"
                id="recommendation-gift-box"
              >
                {/* Result Card styled with exact rounded-[40px] shadow-xl border-4 border-orange-400 */}
                <div className="bg-white rounded-[40px] shadow-xl border-4 border-orange-400 p-6 md:p-10 flex flex-col md:flex-row items-center gap-6 md:gap-10 mt-2 w-full">
                  
                  {/* Book cover visual block */}
                  <div className="w-48 h-64 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl flex items-center justify-center shadow-inner relative group flex-shrink-0" id="book-skin-wrapper">
                    <div className="absolute inset-4 border-2 border-dashed border-orange-300 rounded-xl" />
                    <span className="text-7xl filter drop-shadow-md select-none transform group-hover:scale-110 transition-transform duration-300">
                      {matchedBookDetail?.emoji || "🦁"}
                    </span>

                    {/* Cute visual tag overlay */}
                    <div className="absolute bottom-2 font-bold text-[9px] bg-white/75 backdrop-blur-xs text-orange-850 px-2.5 py-0.5 rounded-full shadow-xs">
                      5학년 단짝도서 🎁
                    </div>
                  </div>

                  {/* Main descriptions block */}
                  <div className="flex-1 text-center md:text-left">
                    <div className="mb-2.5">
                      <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-bold">
                        [추천 도서]
                      </span>
                    </div>

                    <h2 className="text-2xl md:text-4xl font-extrabold text-gray-800 mb-3 tracking-tighter">
                      {matchedBookDetail?.title || recommendedBook?.title}
                    </h2>

                    <p className="text-sm md:text-lg text-gray-650 leading-relaxed mb-5 font-bold">
                      {recommendedBook?.reason}
                    </p>

                    {/* Dynamic parameter tags */}
                    <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-6">
                      <span className="px-4 py-1.5 bg-gray-100 rounded-lg text-xs md:text-sm text-gray-600 font-bold border border-gray-200/50">
                        #장르: {matchedBookDetail?.genre || "문학"}
                      </span>
                      <span className="px-4 py-1.5 bg-gray-100 rounded-lg text-xs md:text-sm text-gray-600 font-bold border border-gray-200/50">
                        #분위기: {matchedBookDetail?.atmosphere || "따뜻한"}
                      </span>
                      <span className="px-4 py-1.5 bg-gray-100 rounded-lg text-xs md:text-sm text-gray-600 font-bold border border-gray-200/50">
                        #주인공: {matchedBookDetail?.protagonist || "성장형 주인공"}
                      </span>
                    </div>

                    {/* EXACT KOREAN DESIGN FORMAT SHOWN BLOCK for neat text clipboard preservation */}
                    <div className="bg-[#FFFaf4] border-2 border-dashed border-orange-150 p-4 rounded-2xl relative mb-6" id="exact-format-block">
                      <span className="absolute -top-3.5 left-4 px-2 py-0.5 bg-[#4c3f35] text-[#FFE8D6] text-[10px] font-black rounded-md">
                        수첩 보관 포맷
                      </span>
                      <pre className="whitespace-pre-wrap font-sans text-xs md:text-sm text-gray-700 font-extrabold leading-relaxed text-left">
                        {rawRecommendationBlock}
                      </pre>
                    </div>

                    {/* Action buttons (Copy & Reset) inside dynamic row to support full capability flow */}
                    <div className="flex flex-col sm:flex-row gap-3" id="gift-control-row">
                      <button
                        onClick={handleCopyToClipboard}
                        className={`flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl text-xs md:text-sm font-black shadow transition-all active:scale-95 cursor-pointer ${
                          copied 
                            ? "bg-emerald-600 text-white" 
                            : "bg-orange-500 hover:bg-orange-600 text-white shadow-orange-100"
                        }`}
                      >
                        {copied ? (
                          <>
                            <Check size={16} strokeWidth={3} />
                            <span>추천 도서 내용 복사 완료!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={16} />
                            <span>추천 내용 복사하기</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={handleReset}
                        className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl text-xs md:text-sm font-black bg-orange-50 hover:bg-orange-100 border-2 border-orange-200 transition-all text-orange-700 active:scale-95 cursor-pointer shadow-xs"
                      >
                        <RefreshCw size={16} />
                        <span>처음부터 새로운 책 찾기</span>
                      </button>
                    </div>

                  </div>

                </div>
              </motion.div>

            )}

          </AnimatePresence>
        </div>

      </main>

      {/* FOOTER NOTES SECTION */}
      <footer className="w-full text-center py-4 border-t border-orange-100/50 mt-6 shrink-0" id="footer-notes">
        <p className="text-[10px] md:text-xs text-orange-400 font-bold tracking-tight">
          본 도서 추천은 <span className="text-orange-600">다정한 5학년 권장도서 가이드라인</span> 및 AI 큐레이션 검증에 부합하도록 안전하게 설계되었습니다.
        </p>
      </footer>

    </div>
  );
}
