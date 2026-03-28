/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Book as BookIcon, 
  Search, 
  X, 
  ChevronRight, 
  History, 
  Globe, 
  Shield, 
  Map, 
  Church, 
  Brain, 
  Lightbulb, 
  Target, 
  Library, 
  User,
  Languages,
  MessageSquare,
  Volume2,
  Loader2,
  Send
} from 'lucide-react';
import { GoogleGenAI, Modality } from "@google/genai";
import { books, Book } from './data/books';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function App() {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  
  // AI Chat State
  const [chatMessages, setChatMessages] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const categories = [
    'Todos', 
    'História do Brasil', 
    'História Mundial', 
    'História Militar',
    'Geopolítica',
    'Religião',
    'Psicologia',
    'Filosofia',
    'Ciência Militar',
    'Literatura Americana',
    'Literatura Portuguesa',
    'Literatura Inglesa',
    'Literatura Brasileira',
    'Biografia'
  ];

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesCategory = activeCategory === 'Todos' || book.category === activeCategory;
      const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'História do Brasil': return <History className="w-4 h-4" />;
      case 'História Mundial': return <Globe className="w-4 h-4" />;
      case 'História Militar': return <Shield className="w-4 h-4" />;
      case 'Geopolítica': return <Map className="w-4 h-4" />;
      case 'Religião': return <Church className="w-4 h-4" />;
      case 'Psicologia': return <Brain className="w-4 h-4" />;
      case 'Filosofia': return <Lightbulb className="w-4 h-4" />;
      case 'Ciência Militar': return <Target className="w-4 h-4" />;
      case 'Literatura Americana': 
      case 'Literatura Portuguesa': 
      case 'Literatura Inglesa': 
      case 'Literatura Brasileira': return <Library className="w-4 h-4" />;
      case 'Biografia': return <User className="w-4 h-4" />;
      default: return <BookIcon className="w-4 h-4" />;
    }
  };

  const handleBookSelect = (book: Book) => {
    setSelectedBook(book);
    setChatMessages([]);
    setAudioUrl(null);
    setIsAiLoading(false);
    setIsAudioLoading(false);
  };

  const handleSendMessage = async () => {
    if (!userInput.trim() || !selectedBook) return;

    const userMsg = userInput.trim();
    setUserInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsAiLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            parts: [
              { text: `Você é um assistente de leitura especializado em história e literatura. Você está ajudando um aluno da Escola de Sargentos das Armas (ESA) a entender o livro: "${selectedBook.title}".` },
              { text: `Resumo do livro: ${selectedBook.summary}` },
              { text: `Pergunta do aluno: ${userMsg}` }
            ]
          }
        ],
        config: {
          systemInstruction: "Seja conciso, didático e encorajador. Use uma linguagem adequada para um ambiente militar de ensino, mas acessível.",
        }
      });

      const aiText = response.text || "Desculpe, não consegui processar sua pergunta agora.";
      setChatMessages(prev => [...prev, { role: 'ai', text: aiText }]);
    } catch (error) {
      console.error("AI Error:", error);
      setChatMessages(prev => [...prev, { role: 'ai', text: "Houve um erro ao conectar com o assistente de IA." }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handlePlayAudio = async () => {
    if (!selectedBook || isAudioLoading) return;
    
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play();
      return;
    }

    setIsAudioLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ 
          parts: [{ 
            text: `Leia o seguinte resumo do livro "${selectedBook.title}": ${selectedBook.summary}` 
          }] 
        }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const binary = atob(base64Audio);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: 'audio/pcm;rate=24000' });
        
        // Convert PCM to WAV for browser playback
        const wavBlob = createWavBlob(bytes, 24000);
        const url = URL.createObjectURL(wavBlob);
        setAudioUrl(url);
        const audio = new Audio(url);
        audio.play();
      }
    } catch (error) {
      console.error("Audio Error:", error);
    } finally {
      setIsAudioLoading(false);
    }
  };

  // Helper to create a simple WAV header for PCM data
  const createWavBlob = (pcmData: Uint8Array, sampleRate: number) => {
    const buffer = new ArrayBuffer(44 + pcmData.length);
    const view = new DataView(buffer);

    const writeString = (offset: number, string: string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };

    writeString(0, 'RIFF');
    view.setUint32(4, 36 + pcmData.length, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, 'data');
    view.setUint32(40, pcmData.length, true);

    const wavData = new Uint8Array(buffer);
    wavData.set(pcmData, 44);
    return new Blob([wavData], { type: 'audio/wav' });
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans selection:bg-[#E5D5C5]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#1A1A1A] rounded-lg flex items-center justify-center text-white">
                <BookIcon className="w-6 h-6" />
              </div>
              <h1 className="text-2xl font-serif font-bold tracking-tight">Projeto de Leitura ESA</h1>
            </div>

            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar livros..."
                className="w-full pl-10 pr-4 py-2 bg-[#F5F5F5] border-none rounded-full text-sm focus:ring-2 focus:ring-[#1A1A1A] transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                activeCategory === category
                  ? 'bg-[#1A1A1A] text-white shadow-lg'
                  : 'bg-white border border-[#E5E5E5] text-gray-600 hover:border-gray-400'
              }`}
            >
              {getCategoryIcon(category)}
              {category}
            </button>
          ))}
        </div>

        {/* Book Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredBooks.map((book) => (
              <motion.div
                key={book.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -8 }}
                onClick={() => handleBookSelect(book)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-md group-hover:shadow-2xl transition-all duration-500 bg-gray-100">
                  <img
                    src={book.coverUrl}
                    alt={book.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <span className="text-white text-xs font-medium flex items-center gap-1">
                      Ver resumo <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
                <div className="mt-4 space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">
                    {book.category}
                  </p>
                  <h3 className="text-sm font-serif font-semibold leading-tight line-clamp-2 group-hover:text-gray-600 transition-colors">
                    {book.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredBooks.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-gray-400 italic">Nenhum livro encontrado para sua busca.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E5E5E5] py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-gray-400 uppercase tracking-[0.2em]">
            &copy; 2026 Biblioteca de História &bull; Conhecimento é Poder
          </p>
        </div>
      </footer>

      {/* Modal / Summary Overlay */}
      <AnimatePresence>
        {selectedBook && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBook(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            >
              <button
                onClick={() => setSelectedBook(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-black/10 rounded-full transition-colors md:bg-transparent"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="w-full md:w-2/5 aspect-[2/3] md:aspect-auto bg-gray-100">
                <img
                  src={selectedBook.coverUrl}
                  alt={selectedBook.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="w-full md:w-3/5 p-6 sm:p-10 overflow-y-auto flex flex-col">
                <div className="space-y-6 flex-grow">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="inline-block px-3 py-1 bg-[#F5F5F5] text-[10px] font-bold uppercase tracking-widest rounded-full mb-4">
                        {selectedBook.category}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-serif font-bold leading-tight">
                        {selectedBook.title}
                      </h2>
                    </div>
                    <button 
                      onClick={handlePlayAudio}
                      disabled={isAudioLoading}
                      className="p-3 bg-[#F5F5F5] hover:bg-[#E5E5E5] rounded-full transition-colors disabled:opacity-50"
                      title="Ouvir resumo com IA"
                    >
                      {isAudioLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Volume2 className="w-5 h-5" />}
                    </button>
                  </div>

                  <div className="h-px bg-gray-100 w-20" />

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">
                        Resumo da Obra
                      </h4>
                      <p className="text-base text-gray-600 leading-relaxed font-serif italic">
                        "{selectedBook.summary}"
                      </p>
                    </div>

                    <div className="bg-[#F9F8F7] rounded-2xl p-5 flex flex-col h-[400px] border border-[#E5E5E5]">
                      <div className="flex items-center gap-2 mb-4 border-b border-[#E5E5E5] pb-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <h4 className="text-xs font-bold uppercase tracking-widest text-gray-800 flex items-center gap-2">
                          <MessageSquare className="w-3 h-3" /> Assistente de Leitura IA
                        </h4>
                      </div>

                      <div className="flex-grow overflow-y-auto space-y-4 mb-4 pr-2 custom-scrollbar">
                        {chatMessages.length === 0 && (
                          <div className="h-full flex flex-col items-center justify-center text-center p-4">
                            <Brain className="w-8 h-8 text-gray-300 mb-2" />
                            <p className="text-xs text-gray-400 italic">
                              Olá! Sou seu assistente de leitura. Pergunte-me qualquer coisa sobre este livro.
                            </p>
                          </div>
                        )}
                        {chatMessages.map((msg, i) => (
                          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm ${
                              msg.role === 'user' 
                                ? 'bg-[#1A1A1A] text-white rounded-tr-none' 
                                : 'bg-white border border-[#E5E5E5] text-gray-800 rounded-tl-none shadow-sm'
                            }`}>
                              {msg.text}
                            </div>
                          </div>
                        ))}
                        {isAiLoading && (
                          <div className="flex justify-start">
                            <div className="bg-white border border-[#E5E5E5] px-4 py-2 rounded-2xl rounded-tl-none shadow-sm">
                              <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Tire suas dúvidas..."
                          className="w-full pl-4 pr-12 py-3 bg-white border border-[#E5E5E5] rounded-xl text-sm focus:ring-2 focus:ring-[#1A1A1A] outline-none transition-all"
                          value={userInput}
                          onChange={(e) => setUserInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                        />
                        <button 
                          onClick={handleSendMessage}
                          disabled={isAiLoading || !userInput.trim()}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#1A1A1A] hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-30"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => setSelectedBook(null)}
                      className="w-full sm:w-auto px-8 py-3 bg-[#1A1A1A] text-white rounded-xl font-medium hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl active:scale-95"
                    >
                      Fechar Detalhes
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
