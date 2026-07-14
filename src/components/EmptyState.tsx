import { motion } from 'framer-motion';
import { FiInbox, FiBriefcase, FiCalendar, FiBarChart2 } from 'react-icons/fi';

interface EmptyStateProps {
  icon?: 'inbox' | 'briefcase' | 'calendar' | 'chart';
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

const icons = {
  inbox: FiInbox,
  briefcase: FiBriefcase,
  calendar: FiCalendar,
  chart: FiBarChart2,
};

const EmptyState = ({ icon = 'inbox', title, description, action }: EmptyStateProps) => {
  const Icon = icons[icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      <div className="w-24 h-24 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-6">
        <Icon className="h-12 w-12 text-gray-400" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
        {description}
      </p>
      {action && (
        <button
          onClick={action.onClick}
          className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          {action.label}
        </button>
      )}
    </motion.div>
  );
};

export default EmptyState;
