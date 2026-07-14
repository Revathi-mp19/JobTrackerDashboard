import { FiBriefcase, FiUsers, FiAward, FiXCircle, FiHeart, FiCalendar, FiPlus, FiTrendingUp, FiClock, FiTarget } from 'react-icons/fi';
import { useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import StatCard from '../components/StatCard';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';
import ResumeMatchScore from '../components/ResumeMatchScore';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { useApplications } from '../hooks/useApplications';
import { useGoals } from '../hooks/useGoals';
import { format, isAfter, isBefore, addDays, differenceInDays } from 'date-fns';

const Dashboard = () => {
  const navigate = useNavigate();
  const { applications } = useApplications();
  const { getCurrentWeekGoal, updateWeeklyProgress } = useGoals();

  // Update weekly goal progress when applications change
  useEffect(() => {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const weeklyCount = applications.filter(app => {
      const appDate = new Date(app.dateApplied);
      return appDate >= startOfWeek && !app.isArchived;
    }).length;

    updateWeeklyProgress(weeklyCount);
  }, [applications, updateWeeklyProgress]);

  const stats = useMemo(() => ({
    total: applications.length,
    interviews: applications.filter(app => app.status === 'Interview' || app.status === 'Technical Round' || app.status === 'HR Round' || app.status === 'Assessment').length,
    offers: applications.filter(app => app.status === 'Offer' || app.status === 'Accepted').length,
    rejections: applications.filter(app => app.status === 'Rejected').length,
    wishlist: applications.filter(app => app.isWishlist).length,
    successRate: applications.length > 0 ? Math.round((applications.filter(app => app.status === 'Offer' || app.status === 'Accepted').length / applications.length) * 100) : 0,
    interviewRate: applications.length > 0 ? Math.round((applications.filter(app => app.status === 'Interview' || app.status === 'Technical Round' || app.status === 'HR Round').length / applications.length) * 100) : 0,
  }), [applications]);

  const statusData = useMemo(() => [
    { name: 'Applied', value: applications.filter(app => app.status === 'Applied').length, color: '#3b82f6' },
    { name: 'Assessment', value: applications.filter(app => app.status === 'Assessment').length, color: '#06b6d4' },
    { name: 'Interview', value: applications.filter(app => app.status === 'Interview').length, color: '#8b5cf6' },
    { name: 'Technical Round', value: applications.filter(app => app.status === 'Technical Round').length, color: '#6366f1' },
    { name: 'HR Round', value: applications.filter(app => app.status === 'HR Round').length, color: '#ec4899' },
    { name: 'Offer', value: applications.filter(app => app.status === 'Offer').length, color: '#22c55e' },
    { name: 'Accepted', value: applications.filter(app => app.status === 'Accepted').length, color: '#10b981' },
    { name: 'Rejected', value: applications.filter(app => app.status === 'Rejected').length, color: '#ef4444' },
    { name: 'Withdrawn', value: applications.filter(app => app.status === 'Withdrawn').length, color: '#6b7280' },
  ].filter(item => item.value > 0), [applications]);

  const monthlyData = useMemo(() => {
    const monthCounts: Record<string, number> = {};
    
    applications.forEach(app => {
      const date = new Date(app.dateApplied);
      const monthKey = format(date, 'MMM');
      monthCounts[monthKey] = (monthCounts[monthKey] || 0) + 1;
    });

    return Object.entries(monthCounts)
      .map(([month, count]) => ({ month, count }))
      .sort((a, b) => {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return months.indexOf(a.month) - months.indexOf(b.month);
      });
  }, [applications]);

  const recentApplications = useMemo(() => {
    return [...applications]
      .filter(app => !app.isArchived)
      .sort((a, b) => new Date(b.dateApplied).getTime() - new Date(a.dateApplied).getTime())
      .slice(0, 5);
  }, [applications]);

  const upcomingInterviews = useMemo(() => {
    const now = new Date();
    const twoWeeksFromNow = addDays(now, 14);

    return applications
      .filter(app =>
        app.interviewDate &&
        !app.isArchived &&
        isAfter(new Date(app.interviewDate), now) &&
        isBefore(new Date(app.interviewDate), twoWeeksFromNow)
      )
      .map(app => ({
        ...app,
        daysUntil: differenceInDays(new Date(app.interviewDate!), now),
      }))
      .sort((a, b) => a.daysUntil - b.daysUntil)
      .slice(0, 5);
  }, [applications]);

  const upcomingDeadlines = useMemo(() => {
    const now = new Date();
    const sevenDaysFromNow = addDays(now, 7);
    
    return applications
      .filter(app => 
        app.deadline && 
        !app.isArchived &&
        isAfter(new Date(app.deadline), now) &&
        isBefore(new Date(app.deadline), sevenDaysFromNow)
      )
      .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime())
      .slice(0, 5);
  }, [applications]);

  const wishlistApplications = useMemo(() => {
    return applications
      .filter(app => app.isWishlist && !app.isArchived)
      .slice(0, 5);
  }, [applications]);

  const weeklyApplications = useMemo(() => {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    return applications.filter(app => {
      const appDate = new Date(app.dateApplied);
      return appDate >= startOfWeek && !app.isArchived;
    });
  }, [applications]);

  const quickActions = [
    { icon: FiPlus, label: 'Add Application', color: 'primary', action: () => navigate('/applications') },
    { icon: FiHeart, label: 'View Wishlist', color: 'red', action: () => navigate('/applications?filter=wishlist') },
    { icon: FiCalendar, label: 'View Calendar', color: 'purple', action: () => navigate('/calendar') },
    { icon: FiTrendingUp, label: 'View Analytics', color: 'green', action: () => navigate('/analytics') },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/applications')}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg hover:from-primary-700 hover:to-purple-700 transition-all shadow-lg"
        >
          <FiPlus className="h-5 w-5" />
          Add Application
        </motion.button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard
          title="Total Applications"
          value={stats.total}
          icon={<FiBriefcase className="h-6 w-6" />}
          color="primary"
        />
        <StatCard
          title="Interviews"
          value={stats.interviews}
          icon={<FiUsers className="h-6 w-6" />}
          color="purple"
        />
        <StatCard
          title="Offers"
          value={stats.offers}
          icon={<FiAward className="h-6 w-6" />}
          color="green"
        />
        <StatCard
          title="Rejections"
          value={stats.rejections}
          icon={<FiXCircle className="h-6 w-6" />}
          color="red"
        />
        <StatCard
          title="Wishlist"
          value={stats.wishlist}
          icon={<FiHeart className="h-6 w-6" />}
          color="red"
        />
      </div>

      {/* Quick Actions */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={action.action}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 hover:shadow-lg transition-all"
              >
                <div className={`p-3 rounded-full bg-${action.color}-500 text-white`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {action.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </Card>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Application Status
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => entry.name}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Bar Chart */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Monthly Applications
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-600" />
              <XAxis dataKey="month" className="text-gray-600 dark:text-gray-400" />
              <YAxis className="text-gray-600 dark:text-gray-400" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                }}
              />
              <Bar dataKey="count" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Upcoming Interviews & Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Interviews */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Upcoming Interviews
            </h3>
            <FiCalendar className="h-5 w-5 text-primary-600" />
          </div>
          {upcomingInterviews.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">
              No upcoming interviews scheduled
            </p>
          ) : (
            <div className="space-y-3">
              {upcomingInterviews.map((app) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                    app.daysUntil <= 2
                      ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                      : 'bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">{app.company}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{app.role}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${
                      app.daysUntil <= 2 ? 'text-red-600 dark:text-red-400' : 'text-primary-600'
                    }`}>
                      {app.daysUntil === 0 ? 'Today' : app.daysUntil === 1 ? 'Tomorrow' : `In ${app.daysUntil} days`}
                    </p>
                    <p className="text-xs text-gray-500">
                      {format(new Date(app.interviewDate!), 'MMM d, yyyy')}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </Card>

        {/* Upcoming Deadlines */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Upcoming Deadlines
            </h3>
            <FiClock className="h-5 w-5 text-red-500" />
          </div>
          {upcomingDeadlines.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">
              No upcoming deadlines
            </p>
          ) : (
            <div className="space-y-3">
              {upcomingDeadlines.map((app) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">{app.company}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{app.role}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-red-600">
                      {format(new Date(app.deadline!), 'MMM d, yyyy')}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Wishlist */}
      {wishlistApplications.length > 0 && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Wishlist
            </h3>
            <FiHeart className="h-5 w-5 text-red-500" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                    Company
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                    Role
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                    Location
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                    Salary
                  </th>
                </tr>
              </thead>
              <tbody>
                {wishlistApplications.map((app) => (
                  <tr
                    key={app.id}
                    className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  >
                    <td className="py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">
                      {app.company}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {app.role}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {app.location || '-'}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {app.salary || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Weekly Application Tracker */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Weekly Goal Progress
          </h3>
          <FiTarget className="h-5 w-5 text-primary-600" />
        </div>
        {(() => {
          const currentGoal = getCurrentWeekGoal();
          const target = currentGoal?.target || 10;
          const current = currentGoal?.current || weeklyApplications.length;
          const progress = Math.min((current / target) * 100, 100);
          const isGoalMet = current >= target;

          return (
            <div className="flex items-center gap-6">
              <div>
                <p className="text-4xl font-bold text-gray-900 dark:text-white">
                  {current}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  of {target} applications
                </p>
              </div>
              <div className="flex-1">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      isGoalMet
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                        : 'bg-gradient-to-r from-primary-500 to-purple-500'
                    }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className={`text-xs mt-1 ${isGoalMet ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`}>
                  {isGoalMet ? '🎉 Goal achieved!' : `${Math.round(progress)}% complete`}
                </p>
              </div>
            </div>
          );
        })()}
      </Card>

      {/* Recent Applications */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Recent Applications
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Company
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Role
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Date Applied
                </th>
              </tr>
            </thead>
            <tbody>
              {recentApplications.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-gray-500 dark:text-gray-400">
                    No applications yet. Add your first application!
                  </td>
                </tr>
              ) : (
                recentApplications.map((app) => (
                  <tr
                    key={app.id}
                    className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  >
                    <td className="py-3 px-4 text-sm font-medium text-gray-900 dark:text-white">
                      {app.company}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {app.role}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {format(new Date(app.dateApplied), 'MMM d, yyyy')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* AI Resume Match Score */}
      <ResumeMatchScore />
    </motion.div>
  );
};

export default Dashboard;
