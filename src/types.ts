export interface SimilarPattern {
  questionId: string;
  description: string;
}

export interface QuestionComplexity {
  time: string;
  space: string;
}

export interface QuestionSections {
  recognition: string;
  brainFlow: string;
  coreLogic: string;
  memoryTrick: string;
  interviewExplanation: string;
  edgeCases: string[];
  similarPatterns: SimilarPattern[];
  complexity: QuestionComplexity;
}

export interface Question {
  id: string;                    // e.g., "Q53"
  leetcodeNumber: number;        // e.g., 53
  title: string;                 // e.g., "Maximum Subarray"
  subtitle: string;              // e.g., "Kadane's Algorithm"
  topic: string;                 // e.g., "Arrays & Matrix"
  topicId: string;               // e.g., "arrays_matrix"
  sections: QuestionSections;
}

export interface Topic {
  id: string;
  name: string;
  icon: string;                  // Lucide icon name, e.g., "Layers"
  questionCount: number;
}
