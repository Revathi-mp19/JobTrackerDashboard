import { useState, useEffect } from 'react';
import { Resume } from '../types';

const RESUMES_STORAGE_KEY = 'jobTrackerResumes';

export const useResumes = () => {
  const [resumes, setResumes] = useState<Resume[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(RESUMES_STORAGE_KEY);
    if (stored) {
      try {
        setResumes(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse resumes:', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(RESUMES_STORAGE_KEY, JSON.stringify(resumes));
  }, [resumes]);

  const addResume = (name: string, content: string) => {
    const newResume: Resume = {
      id: Date.now().toString(),
      name,
      content,
      uploadedAt: new Date().toISOString(),
    };
    setResumes([...resumes, newResume]);
    return newResume;
  };

  const deleteResume = (id: string) => {
    setResumes(resumes.filter(resume => resume.id !== id));
  };

  const getResumeById = (id: string) => {
    return resumes.find(resume => resume.id === id);
  };

  return {
    resumes,
    addResume,
    deleteResume,
    getResumeById,
  };
};
