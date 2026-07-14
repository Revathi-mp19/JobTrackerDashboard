import { JobStatus } from '../types';
import { FiCheck, FiCircle } from 'react-icons/fi';

interface StatusTimelineProps {
  currentStatus: JobStatus;
}

const StatusTimeline = ({ currentStatus }: StatusTimelineProps) => {
  const timelineSteps: { status: JobStatus; label: string }[] = [
    { status: 'Applied', label: 'Applied' },
    { status: 'Shortlisted', label: 'Shortlisted' },
    { status: 'Interview', label: 'Interview' },
    { status: 'Offer', label: 'Offer' },
    { status: 'Joined', label: 'Joined' },
  ];

  const statusOrder: Record<JobStatus, number> = {
    'Applied': 0,
    'Shortlisted': 1,
    'Assessment': 1,
    'Interview': 2,
    'Technical Round': 2,
    'HR Round': 2,
    'Offer': 3,
    'Accepted': 3,
    'Joined': 4,
    'Rejected': -1,
    'Withdrawn': -1,
  };

  const currentStepIndex = statusOrder[currentStatus];
  const isRejected = currentStatus === 'Rejected' || currentStatus === 'Withdrawn';

  return (
    <div className="flex items-center justify-between py-4">
      {timelineSteps.map((step, index) => {
        const isCompleted = index < currentStepIndex;
        const isCurrent = index === currentStepIndex;

        return (
          <div key={step.status} className="flex flex-col items-center flex-1">
            <div className="flex items-center w-full">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center
                    transition-all duration-300
                    ${isCompleted 
                      ? 'bg-green-500 text-white' 
                      : isCurrent 
                        ? 'bg-primary-500 text-white ring-4 ring-primary-100 dark:ring-primary-900/30' 
                        : isRejected && index <= currentStepIndex
                          ? 'bg-red-500 text-white'
                          : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
                    }
                  `}
                >
                  {isCompleted || (isRejected && index <= currentStepIndex) ? (
                    <FiCheck className="h-4 w-4" />
                  ) : (
                    <FiCircle className="h-4 w-4" />
                  )}
                </div>
                <p
                  className={`
                    text-xs mt-2 font-medium text-center
                    ${isCompleted 
                      ? 'text-green-600 dark:text-green-400' 
                      : isCurrent 
                        ? 'text-primary-600 dark:text-primary-400 font-bold' 
                        : isRejected && index <= currentStepIndex
                          ? 'text-red-600 dark:text-red-400'
                          : 'text-gray-400 dark:text-gray-500'
                    }
                  `}
                >
                  {step.label}
                </p>
              </div>
              {index < timelineSteps.length - 1 && (
                <div
                  className={`
                    flex-1 h-0.5 mx-2 transition-all duration-300
                    ${isCompleted 
                      ? 'bg-green-500' 
                      : isRejected && index < currentStepIndex
                        ? 'bg-red-500'
                        : 'bg-gray-200 dark:bg-gray-700'
                    }
                  `}
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatusTimeline;
