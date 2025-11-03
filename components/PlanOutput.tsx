
import React, { useState } from 'react';
import { ProjectPlan } from '../types';
import ClipboardIcon from './icons/ClipboardIcon';

interface PlanOutputProps {
  plan: ProjectPlan | null;
}

const PlanOutput: React.FC<PlanOutputProps> = ({ plan }) => {
  const [copiedStates, setCopiedStates] = useState<{ [key: string]: boolean }>({});

  if (!plan) {
    return (
        <div className="flex items-center justify-center h-full rounded-2xl bg-gray-800/50 border border-dashed border-gray-600">
            <div className="text-center">
                <p className="text-gray-400 text-lg">Your generated plan will appear here.</p>
                <p className="text-gray-500">Enter your idea and click "Analyze & Plan".</p>
            </div>
        </div>
    );
  }

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStates({ ...copiedStates, [id]: true });
    setTimeout(() => {
        setCopiedStates(prev => ({ ...prev, [id]: false }));
    }, 2000);
  };
  
  const CopyButton: React.FC<{ textToCopy: string, id: string }> = ({ textToCopy, id }) => (
    <button
      onClick={() => handleCopy(textToCopy, id)}
      className="absolute top-3 right-3 p-2 rounded-lg bg-gray-700/50 hover:bg-gray-600/70 text-gray-400 hover:text-white transition-all duration-200"
      aria-label="Copy to clipboard"
    >
      {copiedStates[id] ? (
        <span className="text-xs font-semibold">Copied!</span>
      ) : (
        <ClipboardIcon className="w-5 h-5" />
      )}
    </button>
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">{plan.projectName}</h2>

      <div className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700">
        <h3 className="text-2xl font-semibold text-gray-100 mb-3">Executive Summary</h3>
        <p className="text-gray-300 leading-relaxed">{plan.summary}</p>
      </div>

      <div className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700">
        <h3 className="text-2xl font-semibold text-gray-100 mb-3">Core Problem</h3>
        <p className="text-gray-300 leading-relaxed">{plan.coreProblem}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700">
          <h3 className="text-2xl font-semibold text-gray-100 mb-4">Key Features</h3>
          <ul className="space-y-3 list-disc list-inside text-gray-300">
            {plan.keyFeatures.map((feature, index) => <li key={index}>{feature}</li>)}
          </ul>
        </div>
        <div className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700">
          <h3 className="text-2xl font-semibold text-gray-100 mb-4">Integrations</h3>
          <div className="space-y-4">
            {plan.integrations.map((integration, index) => (
              <div key={index}>
                <p className="font-semibold text-indigo-300">{integration.name}</p>
                <p className="text-gray-400 text-sm">{integration.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="p-6 bg-gray-800/50 rounded-2xl border border-gray-700">
        <h3 className="text-2xl font-semibold text-gray-100 mb-4">Proposed Tech Stack</h3>
        <div className="flex flex-wrap gap-x-12 gap-y-6">
          {plan.techStack.map((stackItem, index) => (
            <div key={index}>
              <p className="font-semibold text-indigo-300 mb-2">{stackItem.category}</p>
              <ul className="space-y-1">
                {stackItem.technologies.map((tech, i) => <li className="text-gray-300" key={i}>{tech}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="relative">
        <div className="p-6 bg-gray-900 rounded-2xl border border-gray-700">
          <h3 className="text-2xl font-semibold text-gray-100 mb-4">Technical Prompt for AI/Developer</h3>
          <pre className="text-gray-300 whitespace-pre-wrap bg-gray-800 p-4 rounded-lg font-mono text-sm leading-6">
            <code>{plan.technicalPrompt}</code>
          </pre>
        </div>
        <CopyButton textToCopy={plan.technicalPrompt} id="technicalPrompt" />
      </div>
    </div>
  );
};

export default PlanOutput;
