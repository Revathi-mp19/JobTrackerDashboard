import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiUpload, FiTrash2, FiUser, FiMail, FiShield, FiMoon, FiSun, FiFileText } from 'react-icons/fi';
import { useTheme } from '../contexts/ThemeContext';
import { useToast } from '../contexts/ToastContext';
import { useApplications } from '../hooks/useApplications';
import { useResumes } from '../hooks/useResumes';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import ConfirmDialog from '../components/ConfirmDialog';

const Settings = () => {
  const { theme, toggleTheme } = useTheme();
  const { addToast } = useToast();
  const { applications } = useApplications();
  const { resumes, addResume, deleteResume } = useResumes();

  const [isResetDialogOpen, setIsResetDialogOpen] = useState(false);
  const [newResumeName, setNewResumeName] = useState('');
  const [newResumeContent, setNewResumeContent] = useState('');
  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    portfolio: '',
  });

  const handleExportData = () => {
    const data = {
      applications,
      profile: profileData,
      exportDate: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `job-tracker-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    addToast({ type: 'success', message: 'Data exported successfully' });
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        
        if (data.applications && Array.isArray(data.applications)) {
          localStorage.setItem('jobApplications', JSON.stringify(data.applications));
        }
        
        if (data.profile) {
          setProfileData(data.profile);
          localStorage.setItem('userProfile', JSON.stringify(data.profile));
        }

        window.location.reload();
      } catch (error) {
        addToast({ type: 'error', message: 'Failed to import data. Invalid file format.' });
      }
    };
    reader.readAsText(file);
  };

  const handleResetData = () => {
    localStorage.removeItem('jobApplications');
    localStorage.removeItem('userProfile');
    localStorage.setItem('jobApplications', JSON.stringify([]));
    window.location.reload();
  };

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('userProfile', JSON.stringify(profileData));
    addToast({ type: 'success', message: 'Profile updated successfully' });
  };

  const handleAddResume = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResumeName.trim() || !newResumeContent.trim()) {
      addToast({ type: 'error', message: 'Resume name and content are required' });
      return;
    }
    addResume(newResumeName, newResumeContent);
    setNewResumeName('');
    setNewResumeContent('');
    addToast({ type: 'success', message: 'Resume added successfully' });
  };

  const handleDeleteResume = (id: string) => {
    deleteResume(id);
    addToast({ type: 'success', message: 'Resume deleted successfully' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        Settings
      </h1>

      {/* Profile Settings */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
            <FiUser className="h-6 w-6 text-primary-600 dark:text-primary-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Profile Settings
          </h2>
        </div>

        <form onSubmit={handleProfileUpdate} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                {profileData.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">{profileData.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{profileData.email}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              value={profileData.name}
              onChange={(value) => setProfileData({ ...profileData, name: value })}
              placeholder="John Doe"
            />
            <Input
              label="Email"
              type="email"
              value={profileData.email}
              onChange={(value) => setProfileData({ ...profileData, email: value })}
              placeholder="john.doe@example.com"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Phone"
              value={profileData.phone}
              onChange={(value) => setProfileData({ ...profileData, phone: value })}
              placeholder="+1 (555) 123-4567"
            />
            <Input
              label="Location"
              value={profileData.location}
              onChange={(value) => setProfileData({ ...profileData, location: value })}
              placeholder="San Francisco, CA"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="LinkedIn"
              value={profileData.linkedin}
              onChange={(value) => setProfileData({ ...profileData, linkedin: value })}
              placeholder="linkedin.com/in/johndoe"
            />
            <Input
              label="GitHub"
              value={profileData.github}
              onChange={(value) => setProfileData({ ...profileData, github: value })}
              placeholder="github.com/johndoe"
            />
            <Input
              label="Portfolio"
              value={profileData.portfolio}
              onChange={(value) => setProfileData({ ...profileData, portfolio: value })}
              placeholder="johndoe.dev"
            />
          </div>

          <div className="flex justify-end">
            <Button type="submit">
              Save Profile
            </Button>
          </div>
        </form>
      </Card>

      {/* Appearance Settings */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
            {theme === 'light' ? (
              <FiSun className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            ) : (
              <FiMoon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            )}
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Appearance
          </h2>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <div>
            <p className="font-medium text-gray-900 dark:text-white">Dark Mode</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Switch between light and dark theme
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className={`relative w-14 h-8 rounded-full transition-colors ${
              theme === 'dark' ? 'bg-primary-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform ${
                theme === 'dark' ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </Card>

      {/* Data Management */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <FiShield className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Data Management
          </h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Export Data</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Download all your applications and profile data as JSON
              </p>
            </div>
            <Button onClick={handleExportData} variant="secondary">
              <FiDownload className="h-5 w-5 mr-2" />
              Export
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Import Data</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Restore your data from a previously exported JSON file
              </p>
            </div>
            <div>
              <input
                type="file"
                accept=".json"
                onChange={handleImportData}
                className="hidden"
                id="import-file"
              />
              <label htmlFor="import-file" className="cursor-pointer">
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                  <FiUpload className="h-5 w-5" />
                  Import
                </button>
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
            <div>
              <p className="font-medium text-red-900 dark:text-red-300">Reset All Data</p>
              <p className="text-sm text-red-700 dark:text-red-400">
                Permanently delete all applications and profile data
              </p>
            </div>
            <Button
              variant="danger"
              onClick={() => setIsResetDialogOpen(true)}
            >
              <FiTrash2 className="h-5 w-5 mr-2" />
              Reset
            </Button>
          </div>
        </div>
      </Card>

      {/* Resume Management */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <FiFileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Resume Management
          </h2>
        </div>

        <form onSubmit={handleAddResume} className="space-y-4 mb-6">
          <div>
            <Input
              label="Resume Name"
              value={newResumeName}
              onChange={setNewResumeName}
              placeholder="e.g., Software Engineer Resume"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Resume Content
            </label>
            <textarea
              value={newResumeContent}
              onChange={(e) => setNewResumeContent(e.target.value)}
              rows={6}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Paste your resume content here..."
            />
          </div>
          <Button type="submit">
            Add Resume
          </Button>
        </form>

        <div className="space-y-3">
          {resumes.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-4">
              No resumes added yet
            </p>
          ) : (
            resumes.map(resume => (
              <div
                key={resume.id}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{resume.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Added: {new Date(resume.uploadedAt).toLocaleDateString()}
                  </p>
                </div>
                <button
                  onClick={() => handleDeleteResume(resume.id)}
                  className="p-2 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </Card>

      {/* Statistics */}
      <Card>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
            <FiMail className="h-6 w-6 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Storage Statistics
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Applications</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{applications.length}</p>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Active Applications</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {applications.filter(app => !app.isArchived).length}
            </p>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Archived Applications</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {applications.filter(app => app.isArchived).length}
            </p>
          </div>
        </div>
      </Card>

      {/* Reset Confirmation Dialog */}
      <ConfirmDialog
        isOpen={isResetDialogOpen}
        onClose={() => setIsResetDialogOpen(false)}
        onConfirm={handleResetData}
        title="Reset All Data"
        message="Are you sure you want to permanently delete all your applications and profile data? This action cannot be undone."
        confirmText="Reset Data"
        cancelText="Cancel"
        variant="danger"
      />
    </motion.div>
  );
};

export default Settings;
