
import React, { useState, useCallback } from 'react';
import { generatePlan } from './services/geminiService';
import { ProjectPlan } from './types';
import PlanOutput from './components/PlanOutput';
import Loader from './components/Loader';
import WandIcon from './components/icons/WandIcon';

const initialUserInput = `Итак, организация своего рабочего пространства, точнее своего жизненного цифрового пространства. Короче, суть вот в чём. Использует Notion как базу данных, свою личную базу знаний. для организации своих дел, вот, создать тематические, разделенные на категории чаты в Telegram, куда я буду присылать сообщения любые, например, фильмы в планах. И будет чат, который называется «Фильмы в планах», и будет страница в Notion, которая называется точно так же. Вот, суть вот в чём. В этом чате будет, кроме меня, сидеть бот. Телеграм-бот, которого я разработаю. И этот бот будет собирать новые сообщения из... этого чата и заполнять список фильмов на странице «фильмы в планах». Вот, это будет достаточно удобный интерфейс, потому что мне не нравится интерфейс Notion сам по себе, он какой-то сложный, а в Телеграме привычно писать, и это можно сделать в, ну, очень быстро и удобно. Вот, бот должен... связан каким-то образом с Notion через API. Надо посмотреть, какие условия пользования API. Просто получить, короче, нужен ключ. Нужно получить ключ Notion. Соединить, дать его телеграм-боту и настроить вот так, чтобы он заполнял список. И кроме фильмов можно записывать много чего другого, например Долгосрочные планы, например, на год. Планы на день, на завтра, на послезавтра. То есть календарь, по сути нужно синхронизировать календарь, календарь Notion или... Нет, я знаю, Google календарь, да. С Google календарём и создать отдельно чат бота, который будет собирать данные из Notion и... из Google календаря, например, и будет знать, получить, знать информацию о всём, что ты записываешь, какие-то свои мысли, планы на ближайшие дни, долгосрочные планы, список желаний, списки покупок, возможно, И отвечать на вопросы, используя эти знания. Таким образом, бот будет максимально персонализирован, потому что он будет знать о тебе всё. Такая идея. Нужно такое реализовать. Структурируй информацию в план. Преврати это в промпт для FireBase от Google.`;

const App: React.FC = () => {
  const [userInput, setUserInput] = useState<string>(initialUserInput);
  const [projectPlan, setProjectPlan] = useState<ProjectPlan | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (!userInput.trim()) {
      setError("Please enter your idea before analyzing.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setProjectPlan(null);

    try {
      const plan = await generatePlan(userInput);
      setProjectPlan(plan);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [userInput]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <main className="container mx-auto p-4 md:p-8">
        <header className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 pb-2">
            AI Project Planner
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Transform your raw ideas into structured, actionable project plans with the power of AI.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="flex flex-col space-y-4">
            <label htmlFor="idea-input" className="text-2xl font-semibold text-gray-200">
              1. Enter Your Idea
            </label>
            <textarea
              id="idea-input"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Describe your project idea here..."
              className="w-full h-96 p-4 bg-gray-800/50 border border-gray-700 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all duration-200 resize-none text-gray-200 text-base"
            />
            <button
              onClick={handleAnalyze}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 px-6 py-4 text-lg font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 shadow-lg shadow-indigo-600/30"
            >
              <WandIcon className="w-6 h-6" />
              {isLoading ? 'Analyzing...' : 'Analyze & Plan'}
            </button>
            {error && <p className="text-red-400 text-center mt-2">{error}</p>}
          </div>

          <div className="flex flex-col space-y-4">
             <h2 className="text-2xl font-semibold text-gray-200">
              2. Review Your Plan
            </h2>
            <div className="w-full h-[32rem] lg:h-full p-4 bg-gray-800/30 border border-gray-700 rounded-2xl overflow-y-auto">
                {isLoading ? <div className="flex items-center justify-center h-full"><Loader /></div> : <PlanOutput plan={projectPlan} />}
            </div>
          </div>
        </div>
        
        <footer className="text-center mt-12 text-gray-500">
          <p>Powered by Google Gemini & React</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
