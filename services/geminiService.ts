import { ProjectPlan } from '../types';

export const generatePlan = async (userInput: string): Promise<ProjectPlan> => {
    try {
        const response = await fetch('/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ userInput }),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ error: 'An unknown error occurred' }));
            throw new Error(errorData.error || `Request failed with status ${response.status}`);
        }

        const plan: ProjectPlan = await response.json();
        return plan;

    } catch (error) {
        console.error("Error generating plan from API proxy:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to generate project plan: ${error.message}`);
        }
        throw new Error("An unknown error occurred while generating the project plan.");
    }
};
