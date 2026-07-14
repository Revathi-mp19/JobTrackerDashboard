import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useApplications } from '../hooks/useApplications';
import Card from '../components/Card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, AreaChart, Area } from 'recharts';
import { format, startOfMonth, endOfMonth, subMonths, isWithinInterval } from 'date-fns';

const Analytics = () => {
  const { applications } = useApplications();

  // Status Distribution (Pie Chart)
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

  // Priority Distribution (Pie Chart)
  const priorityData = useMemo(() => [
    { name: 'Low', value: applications.filter(app => app.priority === 'Low').length, color: '#9ca3af' },
    { name: 'Medium', value: applications.filter(app => app.priority === 'Medium').length, color: '#3b82f6' },
    { name: 'High', value: applications.filter(app => app.priority === 'High').length, color: '#f97316' },
    { name: 'Urgent', value: applications.filter(app => app.priority === 'Urgent').length, color: '#ef4444' },
  ].filter(item => item.value > 0), [applications]);

  // Job Type Distribution (Bar Chart)
  const jobTypeData = useMemo(() => [
    { name: 'Full-time', value: applications.filter(app => app.jobType === 'Full-time').length },
    { name: 'Part-time', value: applications.filter(app => app.jobType === 'Part-time').length },
    { name: 'Contract', value: applications.filter(app => app.jobType === 'Contract').length },
    { name: 'Internship', value: applications.filter(app => app.jobType === 'Internship').length },
    { name: 'Freelance', value: applications.filter(app => app.jobType === 'Freelance').length },
  ], [applications]);

  // Monthly Applications Trend (Line Chart)
  const monthlyTrendData = useMemo(() => {
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const date = subMonths(new Date(), i);
      const monthStart = startOfMonth(date);
      const monthEnd = endOfMonth(date);
      
      const count = applications.filter(app =>
        isWithinInterval(new Date(app.dateApplied), { start: monthStart, end: monthEnd })
      ).length;
      
      months.push({
        month: format(date, 'MMM yyyy'),
        count,
      });
    }
    return months;
  }, [applications]);

  // Weekly Activity (Area Chart)
  const weeklyData = useMemo(() => {
    const weeks = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - (i * 7));
      const weekStart = new Date(date);
      const weekEnd = new Date(date);
      weekEnd.setDate(weekEnd.getDate() + 6);
      
      const count = applications.filter(app => {
        const appDate = new Date(app.dateApplied);
        return appDate >= weekStart && appDate <= weekEnd;
      }).length;
      
      weeks.push({
        week: `Week ${7 - i}`,
        count,
      });
    }
    return weeks;
  }, [applications]);

  // Key Metrics
  const metrics = useMemo(() => ({
    totalApplications: applications.length,
    activeApplications: applications.filter(app => !app.isArchived).length,
    archivedApplications: applications.filter(app => app.isArchived).length,
    wishlistApplications: applications.filter(app => app.isWishlist).length,
    interviewRate: applications.length > 0 
      ? Math.round((applications.filter(app => ['Interview', 'Technical Round', 'HR Round'].includes(app.status)).length / applications.length) * 100)
      : 0,
    offerRate: applications.length > 0
      ? Math.round((applications.filter(app => ['Offer', 'Accepted'].includes(app.status)).length / applications.length) * 100)
      : 0,
    rejectionRate: applications.length > 0
      ? Math.round((applications.filter(app => app.status === 'Rejected').length / applications.length) * 100)
      : 0,
    averageApplicationsPerMonth: monthlyTrendData.length > 0
      ? Math.round(monthlyTrendData.reduce((sum, item) => sum + item.count, 0) / monthlyTrendData.length)
      : 0,
  }), [applications, monthlyTrendData]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        Analytics
      </h1>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Total Applications</h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{metrics.totalApplications}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{metrics.activeApplications} active</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Interview Rate</h3>
          <p className="text-3xl font-bold text-primary-600">{metrics.interviewRate}%</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Of total applications</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Offer Rate</h3>
          <p className="text-3xl font-bold text-green-600">{metrics.offerRate}%</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Success rate</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Avg. Applications/Month</h3>
          <p className="text-3xl font-bold text-purple-600">{metrics.averageApplicationsPerMonth}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Last 6 months</p>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Application Status Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name} (${entry.value})`}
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

        {/* Priority Distribution */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Priority Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={priorityData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name} (${entry.value})`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {priorityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Job Type Distribution */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Job Type Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={jobTypeData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-600" />
              <XAxis dataKey="name" className="text-gray-600 dark:text-gray-400" />
              <YAxis className="text-gray-600 dark:text-gray-400" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                }}
              />
              <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Monthly Trend */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Monthly Application Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrendData}>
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
              <Line type="monotone" dataKey="count" stroke="#0ea5e9" strokeWidth={2} dot={{ fill: '#0ea5e9' }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Weekly Activity */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Weekly Activity (Last 7 Weeks)
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-600" />
            <XAxis dataKey="week" className="text-gray-600 dark:text-gray-400" />
            <YAxis className="text-gray-600 dark:text-gray-400" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
              }}
            />
            <Area type="monotone" dataKey="count" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Wishlist</h3>
          <p className="text-2xl font-bold text-red-600">{metrics.wishlistApplications}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Saved applications</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Archived</h3>
          <p className="text-2xl font-bold text-gray-600">{metrics.archivedApplications}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Hidden applications</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Rejection Rate</h3>
          <p className="text-2xl font-bold text-orange-600">{metrics.rejectionRate}%</p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Of total applications</p>
        </Card>
      </div>
    </motion.div>
  );
};

export default Analytics;
