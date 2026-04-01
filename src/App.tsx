import { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Upper-intermediate'; 
const TEST_UNIT = '2'; 
const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycby7aRY2YeN4SG1xKe7E3qaoW591y08we-iGrJ3TVWr3-ZUOlCeRY1nVtwLu-AScj5uq/exec'; 
// ==========================================

// Icons with explicit types to satisfy Vercel's strict build rules
const IconBookOpen = ({ className }: any) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const IconCheckCircle = ({ className }: any) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
const IconXCircle = ({ className }: any) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;
const IconRotateCcw = ({ className }: any) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

const testData: any = {
  sections: [
    {
      id: "grammar",
      title: "GRAMMAR",
      instructions: "Tick (✓) A, B, or C to complete the sentences.",
      questions: [
        { id: "g1", text: "1. How long ________ this toothache?", options: ["do you have", "have you been having", "have you had"], correct: 2, explanation: "We use Present Perfect Simple with 'how long' for state verbs like 'have'." },
        { id: "g2", text: "2. My grandparents have a(n) ________ cottage in the country.", options: ["old lovely little", "lovely little old", "little old lovely"], correct: 1, explanation: "The correct adjective order is Opinion (lovely) > Size (little) > Age (old)." },
        { id: "g3", text: "3. How many miles ________ per week?", options: ["have you been running", "you're running", "you've been running"], correct: 0, explanation: "Use Present Perfect Continuous for repeated actions continuing up to now." },
        { id: "g4", text: "4. I think the government needs to do more to help ________.", options: ["poor", "the poor", "the poverty"], correct: 1, explanation: "We use 'the + adjective' to refer to a specific group of people in society." },
        { id: "g5", text: "5. ________ joined my English class this week.", options: ["A Taiwanese", "Taiwanese girl", "A Taiwanese girl"], correct: 2, explanation: "Singular nationalities ending in -ese require a noun (girl/man) and an article." },
        { id: "g6", text: "6. Oh no! There's blood on that player's shirt! He has ________ himself!", options: ["cutted", "cut", "been cutting"], correct: 1, explanation: "'Cut' is an irregular verb (cut-cut-cut). Use Present Perfect for recent events with a result." },
        { id: "g7", text: "7. Harry's got a ________ sports car.", options: ["blue new fantastic", "fantastic new blue", "new blue fantastic"], correct: 1, explanation: "Order: Opinion (fantastic) > Age (new) > Color (blue)." },
        { id: "g8", text: "8. How long ________ in this hospital?", options: ["do you work", "you have been working", "have you been working"], correct: 2, explanation: "Use Present Perfect Continuous for actions that started in the past and continue now." },
        { id: "g9", text: "9. How many times ________ to the coast this year?", options: ["have you been", "did you go", "have you been going"], correct: 0, explanation: "Use Present Perfect Simple for 'how many times' (completed actions in a time period)." },
        { id: "g10", text: "10. All ________ in my class were really friendly.", options: ["the Mexicans", "the Mexican", "Mexicans"], correct: 0, explanation: "Use 'the' + plural noun for specific nationality groups." },
        { id: "g11", text: "11. We've lived in this area ________ I was six years old.", options: ["for", "since", "from"], correct: 1, explanation: "'Since' is used for a specific point in time in the past." },
        { id: "g12", text: "12. ________ have a reputation for being hard-working people.", options: ["A Pole", "The Poles", "Polish"], correct: 1, explanation: "Use 'The + plural noun' to talk about a whole nation." },
        { id: "g13", text: "13. A: You look exhausted! B: That's because I ________ all day.", options: ["vomit", "'ve vomit", "'ve been vomiting"], correct: 2, explanation: "Present Perfect Continuous emphasizes the duration of a recent activity." },
        { id: "g14", text: "14. I think the ________ dress suits you best.", options: ["green long cotton", "long green cotton", "cotton long green"], correct: 1, explanation: "Order: Size (long) > Color (green) > Material (cotton)." },
        { id: "g15", text: "15. A: Do you need some painkillers? B: No thanks. ________ some.", options: ["I've already taken", "I've already been taking", "I've been already taking"], correct: 0, explanation: "Use 'already' with Present Perfect Simple for a finished action." },
        { id: "g16", text: "16. ________ the cut yet?", options: ["Have you been cleaning", "Have you cleaned", "Did you clean"], correct: 1, explanation: "Use 'yet' with Present Perfect Simple to ask about a finished task." },
        { id: "g17", text: "17. Could I have ________ please?", options: ["the ones green", "the green", "the green ones"], correct: 2, explanation: "Adjectives go before the pronoun 'ones'." },
        { id: "g18", text: "18. Breaking my legs is the worst injury ________.", options: ["I've ever had", "I ever had", "I've ever been having"], correct: 0, explanation: "Use Present Perfect Simple with superlatives and 'ever'." },
        { id: "g19", text: "19. ________ are going to become an increasingly large section of society.", options: ["Elderly", "The old peoples", "The elderly"], correct: 2, explanation: "Use 'The + adjective' (the elderly) to refer to a group." },
        { id: "g20", text: "20. I'd love to learn more about ________ people - their culture seems so interesting.", options: ["the Japanese", "Japanese", "the Japan's"], correct: 0, explanation: "Nationalities ending in -ese/sh/ch use 'the' + adjective for the whole group." }
      ]
    },
    {
      id: "vocabulary",
      title: "VOCABULARY",
      instructions: "Tick (✓) A, B, or C to complete the sentences.",
      questions: [
        { id: "v1", text: "21. Alex gets seriously ill if she eats peanuts because she has an allergic ________ to them.", options: ["attack", "condition", "reaction"], correct: 2, explanation: "An allergic 'reaction' is the standard medical term." },
        { id: "v2", text: "22. My youngest son keeps having to go to the toilet. He's got ________.", options: ["a rash", "diarrhoea", "a blister"], correct: 1, explanation: "Diarrhoea involves frequent trips to the toilet." },
        { id: "v3", text: "23. You should cover your mouth when you ________ to stop any illnesses spreading.", options: ["sneeze", "swallow", "vomit"], correct: 0, explanation: "You sneeze out of your mouth/nose, spreading germs." },
        { id: "v4", text: "24. Jack cut his foot badly on some broken glass and had to have five ________.", options: ["injections", "stitches", "wounds"], correct: 1, explanation: "Stitches are used to close a deep cut." },
        { id: "v5", text: "25. I suddenly ________ and then I fainted.", options: ["felt dizzy", "was unconscious", "had a blister"], correct: 0, explanation: "Feeling dizzy often happens right before fainting." },
        { id: "v6", text: "26. I hate ________ but I need to have some before I go travelling in Asia.", options: ["bandages", "injections", "syringes"], correct: 1, explanation: "Injections (vaccinations) are required for travel." },
        { id: "v7", text: "27. I've got a(n) ________. It really hurts when I speak.", options: ["earache", "headache", "sore throat"], correct: 2, explanation: "A sore throat makes it painful to speak." },
        { id: "v8", text: "28. A woman in the restaurant's ________ on a fish bone! Can you help?", options: ["swallowing", "choking", "vomiting"], correct: 1, explanation: "Choking occurs when something is stuck in your throat." },
        { id: "v9", text: "29. My head ________ if I spend too long staring at a computer screen.", options: ["aches", "vomits", "bleeds"], correct: 0, explanation: "Headaches are described as 'aching'." },
        { id: "v10", text: "30. It was difficult to walk when I ________ my ankle, but luckily it got better quickly.", options: ["bandaged", "swollen", "sprained"], correct: 2, explanation: "To 'sprain' an ankle is a common walking injury." },
        { id: "v11", text: "31. I was feeling so sick that I had to lie ________.", options: ["up", "down", "over"], correct: 1, explanation: "To 'lie down' means to rest horizontally." },
        { id: "v12", text: "32. I was very ill with flu and it took a couple of weeks to get ________ it.", options: ["across", "through", "over"], correct: 2, explanation: "To 'get over' an illness means to recover." },
        { id: "v13", text: "33. The footballer was unconscious for a few minutes and then he slowly came ________.", options: ["up", "through", "round"], correct: 2, explanation: "To 'come round' means to regain consciousness." },
        { id: "v14", text: "34. I felt very odd and light-headed and then I passed ________.", options: ["over", "out", "down"], correct: 1, explanation: "To 'pass out' means to faint." },
        { id: "v15", text: "35. The seafood Emma ate wasn't cooked properly so she threw ________ during the night.", options: ["up", "out", "down"], correct: 0, explanation: "To 'throw up' is a phrasal verb meaning to vomit." },
        { id: "v16", text: "36. These boots aren't made of real ________. That's why they're so cheap.", options: ["leather", "velvet", "cotton"], correct: 0, explanation: "Leather is a common, expensive material for boots." },
        { id: "v17", text: "37. These jeans are falling jeans down. They're much too ________.", options: ["loose", "plain", "smart"], correct: 0, explanation: "Loose clothing is too big and may fall down." },
        { id: "v18", text: "38. Are you going to ________ for the dinner tonight?", options: ["wear up", "dress up", "dress over"], correct: 1, explanation: "To 'dress up' means to wear formal clothes." },
        { id: "v19", text: "39. You should definitely buy that red dress. It really ________ you!", options: ["matches", "goes with", "suits"], correct: 2, explanation: "'Suits' means the color or style looks good on you." },
        { id: "v20", text: "40. Rory's so ________. He always dresses really well.", options: ["old-fashioned", "stylish", "scruffy"], correct: 1, explanation: "A 'stylish' person dresses well and follows fashion." }
      ]
    },
    {
      id: "pronunciation",
      title: "PRONUNCIATION",
      instructions: "Tick (✓) A, B, or C.",
      questions: [
        { id: "p1", text: "41. Which word has a different sound?", options: ["lOOse", "flU", "cUt"], correct: 2, explanation: "'Cut' has the /ʌ/ sound; others have /uː/." },
        { id: "p2", text: "42. Which word has a different sound?", options: ["preSS", "injecTION", "preSSure"], correct: 0, explanation: "'Press' has the /s/ sound; others have /ʃ/." },
        { id: "p3", text: "43. Which word has a different sound?", options: ["lAce", "lEAther", "sUEde"], correct: 1, explanation: "'Leather' has the /e/ sound; others have /ei/." },
        { id: "p4", text: "44. Which word has a different sound?", options: ["injUry", "cOUgh", "allERgic"], correct: 1, explanation: "'Cough' has the /ɒ/ sound; others have /ɜː/ or /ɪ/." },
        { id: "p5", text: "45. Which word has a different sound?", options: ["pinCH", "headaCHE", "CHoking"], correct: 1, explanation: "'Headache' has the /k/ sound; others have /tʃ/." },
        { id: "p6", text: "46. Which stressed syllable is correct?", options: ["old-FASHioned", "OLD-fashioned", "old-fashIONED"], correct: 1, explanation: "Stress is on the first syllable: OLD-fashioned." },
        { id: "p7", text: "47. Which stressed syllable is correct?", options: ["UNconscious", "unCONscious", "unconSCIOUS"], correct: 1, explanation: "Stress is on the second syllable: unCONscious." },
        { id: "p8", text: "48. Which stressed syllable is correct?", options: ["INjuries", "inJURies", "injurIES"], correct: 0, explanation: "Stress is on the first syllable: INjuries." },
        { id: "p9", text: "49. Which stressed syllable is correct?", options: ["CARdigan", "carDIgan", "cardigAN"], correct: 0, explanation: "Stress is on the first syllable: CARdigan." },
        { id: "p10", text: "50. Which stressed syllable is correct?", options: ["E-mergency", "e-MER-gency", "e-mer-GEN-cy"], correct: 1, explanation: "Stress is on the second syllable: e-MER-gency." }
      ]
    }
  ]
};

const totalQuestions = testData.sections.reduce((acc: number, s: any) => acc + s.questions.length, 0);

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<any>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<any>(null);

  const handleStart = (e: any) => {
    e.preventDefault();
    if (student.name.trim()) setView('test');
    window.scrollTo(0, 0);
  };

  const handleAnswerSelect = (qId: string, optIndex: number) => {
    setAnswers((prev: any) => ({ ...prev, [qId]: optIndex }));
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach((s: any) => s.questions.forEach((q: any) => {
      if (answers[q.id] === q.correct) score++;
    }));
    return score;
  };

  const handleFinishTest = async () => {
    const score = calculateScore();
    const detailsArray = testData.sections.flatMap((section: any) => 
      section.questions.map((q: any) => {
        const studentAns = answers[q.id];
        const isCorrect = studentAns === q.correct;
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return isCorrect ? '✓' : `X(${choice})`;
      })
    );

    // Using a simpler check to avoid Vercel comparison errors
    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(score));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((score / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray)); 
      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) {
        setSubmitStatus('error');
      }
      setIsSubmitting(false);
    } else {
      setSubmitStatus('success');
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && (
            <div className="w-full sm:w-auto flex items-center gap-4 bg-indigo-800/50 py-2 px-4 rounded-full text-white text-sm justify-center">
              Progress: {Object.keys(answers).length} / {totalQuestions}
            </div>
          )}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-black mb-8 text-slate-800 uppercase tracking-tight">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 bg-slate-50 focus:bg-white outline-none transition-all shadow-inner font-medium" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 bg-slate-50 focus:bg-white outline-none transition-all shadow-inner font-medium" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 active:scale-[0.98] transition-all uppercase tracking-widest shadow-lg shadow-indigo-200">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section: any) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 text-center">
                  <h3 className="text-xl font-bold text-indigo-900 uppercase tracking-wide">{section.title}</h3>
                  <p className="text-sm text-slate-500 mt-1 font-medium italic">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-100">
                  {section.questions.map((q: any) => (
                    <div key={q.id} className="p-6 transition-all hover:bg-slate-50/50">
                      <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left">{q.text}</p>
                      <div className="space-y-3">
                        {q.options.map((option: string, optIndex: number) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 shadow-sm font-bold' : 'border-slate-100 hover:bg-slate-50 font-medium'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => handleAnswerSelect(q.id, optIndex)} className="mr-4 w-5 h-5 accent-indigo-600" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span> 
                            <span className="text-slate-700 text-left">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-5 rounded-2xl shadow-lg hover:bg-emerald-700 hover:scale-[1.01] active:scale-[0.99] transition-all uppercase tracking-widest flex justify-center items-center gap-3">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20">
            <div className="bg-white p-12 rounded-[3rem] shadow-xl border-4 border-indigo-100 relative text-center">
              <div className="absolute top-0 left-0 w-full h-2 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tabular-nums">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase">{student.name}</p>
              {submitStatus === 'success' && GOOGLE_WEBHOOK_URL && (
                <div className="mt-8 flex justify-center">
                  <div className="bg-emerald-100 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 shadow-sm border border-emerald-200 uppercase tracking-widest text-sm">
                    <IconCheckCircle className="w-5 h-5" /> Saved to Gradebook
                  </div>
                </div>
              )}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline py-2 uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200">
              <h3 className="text-2xl font-black text-slate-800 border-b-2 border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left">TEST REVIEW</h3>
              <div className="space-y-12">
                {testData.sections.map((section: any) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-900 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q: any) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-200 bg-emerald-50/30' : 'border-red-200 bg-red-50/30'}`}>
                            <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left">{q.text}</p>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt: string, i: number) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = "border-slate-200 text-slate-500 opacity-60";
                                if (isThisCorrect) style = "bg-emerald-100 border-emerald-500 text-emerald-900 font-bold shadow-sm scale-[1.02]";
                                else if (isThisSelected) style = "bg-red-100 border-red-500 text-red-900 font-bold";
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span><span className="mr-2 font-bold uppercase">{['A','B','C'][i]}.</span> {opt}</span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm text-sm text-slate-700 font-medium">
                              <span className="font-black text-indigo-900 uppercase text-xs tracking-wider">Explanation:</span> 
                              <p className="mt-1 text-slate-600 text-left italic">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}