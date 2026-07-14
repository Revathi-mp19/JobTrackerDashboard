import { JobStatus } from '../types';

interface StatusBadgeProps {
  status: JobStatus;
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const statusStyles: Record<JobStatus, string> = {
    'Applied': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    'Shortlisted': 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300',
    'Assessment': 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300',
    'Interview': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
    'Technical Round': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
    'HR Round': 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300',
    'Offer': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    'Joined': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300',
    'Accepted': 'bg-lime-100 text-lime-800 dark:bg-lime-900/30 dark:text-lime-300',
    'Rejected': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    'Withdrawn': 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusStyles[status]}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
