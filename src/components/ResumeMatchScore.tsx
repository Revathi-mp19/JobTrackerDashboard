import { useState } from 'react';
import { FiTarget, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import Card from './Card';
import Button from './Button';

const ResumeMatchScore = () => {
  const [jobDescription, setJobDescription] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [matchScore, setMatchScore] = useState<number | null>(null);
  const [missingKeywords, setMissingKeywords] = useState<string[]>([]);
  const [matchedKeywords, setMatchedKeywords] = useState<string[]>([]);

  const calculateMatchScore = () => {
    if (!jobDescription.trim() || !resumeText.trim()) return;

    // Extract keywords from job description (simple approach)
    const jobKeywords = extractKeywords(jobDescription);
    const resumeKeywords = extractKeywords(resumeText);

    // Find matched and missing keywords
    const matched = jobKeywords.filter(keyword => 
      resumeKeywords.some(resumeKeyword => 
        resumeKeyword.toLowerCase().includes(keyword.toLowerCase())
      )
    );
    const missing = jobKeywords.filter(keyword => 
      !resumeKeywords.some(resumeKeyword => 
        resumeKeyword.toLowerCase().includes(keyword.toLowerCase())
      )
    );

    // Calculate match percentage
    const score = jobKeywords.length > 0 
      ? Math.round((matched.length / jobKeywords.length) * 100)
      : 0;

    setMatchScore(score);
    setMatchedKeywords(matched);
    setMissingKeywords(missing);
  };

  const extractKeywords = (text: string): string[] => {
    // Common technical skills and keywords to look for
    const commonKeywords = [
      'javascript', 'typescript', 'react', 'vue', 'angular', 'node', 'python',
      'java', 'c++', 'c#', 'go', 'rust', 'sql', 'mongodb', 'postgresql',
      'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'git', 'agile',
      'scrum', 'ci/cd', 'rest', 'graphql', 'html', 'css', 'tailwind',
      'redux', 'next.js', 'express', 'spring', 'django', 'flask',
      'machine learning', 'ai', 'data science', 'analytics', 'devops',
      'leadership', 'communication', 'problem solving', 'teamwork',
      'project management', 'agile', 'scrum', 'kanban', 'jira',
      'testing', 'jest', 'cypress', 'selenium', 'unit testing',
      'api', 'microservices', 'frontend', 'backend', 'fullstack',
      'mobile', 'ios', 'android', 'flutter', 'react native',
      'blockchain', 'web3', 'security', 'cloud', 'database',
      'linux', 'windows', 'macos', 'git', 'github', 'gitlab',
      'design', 'ui', 'ux', 'figma', 'sketch', 'adobe',
    ];

    const lowerText = text.toLowerCase();
    const foundKeywords = commonKeywords.filter(keyword =>
      lowerText.includes(keyword.toLowerCase())
    );

    // Also extract capitalized words (potential skills/tools)
    const capitalizedWords = text.match(/\b[A-Z][a-z]+\b/g) || [];
    foundKeywords.push(...capitalizedWords);

    return [...new Set(foundKeywords)]; // Remove duplicates
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 dark:text-green-400';
    if (score >= 60) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-100 dark:bg-green-900/30';
    if (score >= 60) return 'bg-yellow-100 dark:bg-yellow-900/30';
    return 'bg-red-100 dark:bg-red-900/30';
  };

  return (
    <Card>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
          <FiTarget className="h-6 w-6 text-primary-600 dark:text-primary-400" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          AI Resume Match Score
        </h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Job Description
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            rows={6}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="Paste the job description here..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Your Resume
          </label>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            rows={6}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="Paste your resume text here..."
          />
        </div>

        <Button onClick={calculateMatchScore} className="w-full">
          Calculate Match Score
        </Button>

        {matchScore !== null && (
          <div className={`p-6 rounded-lg ${getScoreBg(matchScore)}`}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Match Score
                </p>
                <p className={`text-4xl font-bold ${getScoreColor(matchScore)}`}>
                  {matchScore}%
                </p>
              </div>
              {matchScore >= 80 ? (
                <FiCheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
              ) : matchScore >= 60 ? (
                <FiTarget className="h-12 w-12 text-yellow-600 dark:text-yellow-400" />
              ) : (
                <FiAlertCircle className="h-12 w-12 text-red-600 dark:text-red-400" />
              )}
            </div>

            {matchedKeywords.length > 0 && (
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  ✅ Matched Keywords ({matchedKeywords.length}):
                </p>
                <div className="flex flex-wrap gap-2">
                  {matchedKeywords.map((keyword, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-green-200 dark:bg-green-900/50 text-green-800 dark:text-green-300 rounded text-xs"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {missingKeywords.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  ⚠️ Missing Keywords ({missingKeywords.length}):
                </p>
                <div className="flex flex-wrap gap-2">
                  {missingKeywords.map((keyword, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-red-200 dark:bg-red-900/50 text-red-800 dark:text-red-300 rounded text-xs"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};

export default ResumeMatchScore;
