import { useLocalStorage } from './useLocalStorage';
import { JobApplication } from '../types';
import { initialApplications } from '../data/initialData';

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useApplications = () => {
  const [applications, setApplications] = useLocalStorage<JobApplication[]>('job-applications', initialApplications);

  const addApplication = (application: Omit<JobApplication, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newApplication: JobApplication = {
      ...application,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setApplications([...applications, newApplication]);
  };

  const updateApplication = (id: string, updates: Partial<JobApplication>) => {
    setApplications(
      applications.map((app) =>
        app.id === id
          ? { ...app, ...updates, updatedAt: new Date().toISOString() }
          : app
      )
    );
  };

  const deleteApplication = (id: string) => {
    setApplications(applications.filter((app) => app.id !== id));
  };

  const duplicateApplication = (id: string) => {
    const app = applications.find((a) => a.id === id);
    if (app) {
      const duplicated: JobApplication = {
        ...app,
        id: generateId(),
        company: `${app.company} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setApplications([...applications, duplicated]);
    }
  };

  const archiveApplication = (id: string) => {
    updateApplication(id, { isArchived: true });
  };

  const unarchiveApplication = (id: string) => {
    updateApplication(id, { isArchived: false });
  };

  const toggleWishlist = (id: string) => {
    const app = applications.find((a) => a.id === id);
    if (app) {
      updateApplication(id, { isWishlist: !app.isWishlist });
    }
  };

  return {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
    duplicateApplication,
    archiveApplication,
    unarchiveApplication,
    toggleWishlist,
  };
};
