import { useState, useMemo } from 'react';
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiArrowUp, FiArrowDown, FiCopy, FiArchive, FiHeart, FiExternalLink } from 'react-icons/fi';
import { useApplications } from '../hooks/useApplications';
import { useResumes } from '../hooks/useResumes';
import { useToast } from '../contexts/ToastContext';
import { JobApplication, JobStatus, JobType, Priority } from '../types';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import StatusBadge from '../components/StatusBadge';
import { format } from 'date-fns';

type SortField = 'company' | 'role' | 'dateApplied' | 'salary' | 'priority';
type SortOrder = 'asc' | 'desc';

const JobApplications = () => {
  const {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
    duplicateApplication,
    archiveApplication,
    unarchiveApplication,
    toggleWishlist
  } = useApplications();
  const { resumes } = useResumes();
  const { addToast } = useToast();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [applicationToDelete, setApplicationToDelete] = useState<string | null>(null);
  const [editingApplication, setEditingApplication] = useState<JobApplication | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [jobTypeFilter, setJobTypeFilter] = useState<string>('all');
  const [showArchived, setShowArchived] = useState(false);
  const [sortField, setSortField] = useState<SortField>('dateApplied');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const [formData, setFormData] = useState({
    company: '',
    role: '',
    status: 'Applied' as JobStatus,
    jobType: 'Full-time' as JobType,
    priority: 'Medium' as Priority,
    dateApplied: new Date().toISOString().split('T')[0],
    deadline: '',
    location: '',
    salary: '',
    jobUrl: '',
    description: '',
    notes: '',
    interviewDate: '',
    recruiterName: '',
    recruiterEmail: '',
    isArchived: false,
    isWishlist: false,
    whatILearned: '',
    questionsAsked: '',
    companyWebsite: '',
    companyNotes: '',
    resumeId: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'Applied', label: 'Applied' },
    { value: 'Shortlisted', label: 'Shortlisted' },
    { value: 'Assessment', label: 'Assessment' },
    { value: 'Interview', label: 'Interview' },
    { value: 'Technical Round', label: 'Technical Round' },
    { value: 'HR Round', label: 'HR Round' },
    { value: 'Offer', label: 'Offer' },
    { value: 'Joined', label: 'Joined' },
    { value: 'Accepted', label: 'Accepted' },
    { value: 'Rejected', label: 'Rejected' },
    { value: 'Withdrawn', label: 'Withdrawn' },
  ];

  const priorityOptions = [
    { value: 'all', label: 'All Priorities' },
    { value: 'Low', label: 'Low' },
    { value: 'Medium', label: 'Medium' },
    { value: 'High', label: 'High' },
    { value: 'Urgent', label: 'Urgent' },
  ];

  const jobTypeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'Full-time', label: 'Full-time' },
    { value: 'Part-time', label: 'Part-time' },
    { value: 'Contract', label: 'Contract' },
    { value: 'Internship', label: 'Internship' },
    { value: 'Freelance', label: 'Freelance' },
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.company.trim()) newErrors.company = 'Company is required';
    if (!formData.role.trim()) newErrors.role = 'Role is required';
    if (!formData.dateApplied) newErrors.dateApplied = 'Date applied is required';
    if (formData.recruiterEmail && !/\S+@\S+\.\S+/.test(formData.recruiterEmail)) {
      newErrors.recruiterEmail = 'Invalid email address';
    }
    if (formData.jobUrl && !/^https?:\/\/.+\..+/.test(formData.jobUrl)) {
      newErrors.jobUrl = 'Invalid URL';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const filteredAndSortedApplications = useMemo(() => {
    let filtered = applications;

    // Filter by archived
    if (!showArchived) {
      filtered = filtered.filter(app => !app.isArchived);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (app) =>
          app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
          app.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
          app.location?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter((app) => app.status === statusFilter);
    }

    // Filter by priority
    if (priorityFilter !== 'all') {
      filtered = filtered.filter((app) => app.priority === priorityFilter);
    }

    // Filter by job type
    if (jobTypeFilter !== 'all') {
      filtered = filtered.filter((app) => app.jobType === jobTypeFilter);
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      let comparison = 0;
      if (sortField === 'company') {
        comparison = a.company.localeCompare(b.company);
      } else if (sortField === 'role') {
        comparison = a.role.localeCompare(b.role);
      } else if (sortField === 'dateApplied') {
        comparison = new Date(a.dateApplied).getTime() - new Date(b.dateApplied).getTime();
      } else if (sortField === 'salary') {
        const salaryA = parseInt(a.salary?.replace(/\D/g, '') || '0');
        const salaryB = parseInt(b.salary?.replace(/\D/g, '') || '0');
        comparison = salaryA - salaryB;
      } else if (sortField === 'priority') {
        const priorityOrder = { 'Urgent': 4, 'High': 3, 'Medium': 2, 'Low': 1 };
        comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [applications, searchTerm, statusFilter, priorityFilter, jobTypeFilter, showArchived, sortField, sortOrder]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleOpenModal = (application?: JobApplication) => {
    if (application) {
      setEditingApplication(application);
      setFormData({
        company: application.company,
        role: application.role,
        status: application.status,
        jobType: application.jobType,
        priority: application.priority,
        dateApplied: application.dateApplied,
        deadline: application.deadline || '',
        location: application.location || '',
        salary: application.salary || '',
        jobUrl: application.jobUrl || '',
        description: application.description || '',
        notes: application.notes || '',
        interviewDate: application.interviewDate || '',
        recruiterName: application.recruiterName || '',
        recruiterEmail: application.recruiterEmail || '',
        isArchived: application.isArchived,
        isWishlist: application.isWishlist,
        whatILearned: application.whatILearned || '',
        questionsAsked: application.questionsAsked || '',
        companyWebsite: application.companyInfo?.website || '',
        companyNotes: application.companyInfo?.notes || '',
        resumeId: application.resumeId || '',
      });
    } else {
      setEditingApplication(null);
      setFormData({
        company: '',
        role: '',
        status: 'Applied',
        jobType: 'Full-time',
        priority: 'Medium',
        dateApplied: new Date().toISOString().split('T')[0],
        deadline: '',
        location: '',
        salary: '',
        jobUrl: '',
        description: '',
        notes: '',
        interviewDate: '',
        recruiterName: '',
        recruiterEmail: '',
        isArchived: false,
        isWishlist: false,
        whatILearned: '',
        questionsAsked: '',
        companyWebsite: '',
        companyNotes: '',
        resumeId: '',
      });
    }
    setErrors({});
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingApplication(null);
    setFormData({
      company: '',
      role: '',
      status: 'Applied',
      jobType: 'Full-time',
      priority: 'Medium',
      dateApplied: new Date().toISOString().split('T')[0],
      deadline: '',
      location: '',
      salary: '',
      jobUrl: '',
      description: '',
      notes: '',
      interviewDate: '',
      recruiterName: '',
      recruiterEmail: '',
      isArchived: false,
      isWishlist: false,
      whatILearned: '',
      questionsAsked: '',
      companyWebsite: '',
      companyNotes: '',
      resumeId: '',
    });
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const applicationData = {
      company: formData.company,
      role: formData.role,
      status: formData.status,
      jobType: formData.jobType,
      priority: formData.priority,
      dateApplied: formData.dateApplied,
      deadline: formData.deadline || undefined,
      location: formData.location || undefined,
      salary: formData.salary || undefined,
      jobUrl: formData.jobUrl || undefined,
      description: formData.description || undefined,
      notes: formData.notes || undefined,
      interviewDate: formData.interviewDate || undefined,
      recruiterName: formData.recruiterName || undefined,
      recruiterEmail: formData.recruiterEmail || undefined,
      isArchived: formData.isArchived,
      isWishlist: formData.isWishlist,
      whatILearned: formData.whatILearned || undefined,
      questionsAsked: formData.questionsAsked || undefined,
      companyInfo: {
        website: formData.companyWebsite || undefined,
        notes: formData.companyNotes || undefined,
      },
      resumeId: formData.resumeId || undefined,
    };

    if (editingApplication) {
      updateApplication(editingApplication.id, applicationData);
      addToast({ type: 'success', message: 'Application updated successfully' });
    } else {
      addApplication(applicationData);
      addToast({ type: 'success', message: 'Application added successfully' });
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    setApplicationToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (applicationToDelete) {
      deleteApplication(applicationToDelete);
      addToast({ type: 'success', message: 'Application deleted successfully' });
      setIsDeleteDialogOpen(false);
      setApplicationToDelete(null);
    }
  };

  const handleDuplicate = (id: string) => {
    duplicateApplication(id);
    addToast({ type: 'success', message: 'Application duplicated successfully' });
  };

  const handleArchive = (id: string) => {
    const app = applications.find(a => a.id === id);
    if (app) {
      if (app.isArchived) {
        unarchiveApplication(id);
        addToast({ type: 'success', message: 'Application unarchived' });
      } else {
        archiveApplication(id);
        addToast({ type: 'success', message: 'Application archived' });
      }
    }
  };

  const handleToggleWishlist = (id: string) => {
    toggleWishlist(id);
    const app = applications.find(a => a.id === id);
    if (app) {
      addToast({ 
        type: 'success', 
        message: app.isWishlist ? 'Removed from wishlist' : 'Added to wishlist' 
      });
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortOrder === 'asc' ? <FiArrowUp className="h-4 w-4 inline ml-1" /> : <FiArrowDown className="h-4 w-4 inline ml-1" />;
  };

  const getPriorityColor = (priority: Priority) => {
    const colors = {
      'Low': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
      'Medium': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
      'High': 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
      'Urgent': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    };
    return colors[priority];
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Job Applications
        </h1>
        <Button onClick={() => handleOpenModal()}>
          <FiPlus className="h-5 w-5 mr-2" />
          Add Application
        </Button>
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search..."
              className="pl-10"
            />
          </div>
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            options={statusOptions}
          />
          <Select
            value={priorityFilter}
            onChange={setPriorityFilter}
            options={priorityOptions}
          />
          <Select
            value={jobTypeFilter}
            onChange={setJobTypeFilter}
            options={jobTypeOptions}
          />
          <button
            onClick={() => setShowArchived(!showArchived)}
            className={`px-4 py-2 rounded-lg border transition-colors ${
              showArchived
                ? 'bg-primary-50 border-primary-500 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
                : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            {showArchived ? 'Hide Archived' : 'Show Archived'}
          </button>
        </div>
      </Card>

      {/* Applications Table */}
      <Card>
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
                  Priority
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Type
                </th>
                <th
                  className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400 cursor-pointer hover:text-gray-900 dark:hover:text-white"
                  onClick={() => handleSort('dateApplied')}
                >
                  Date <SortIcon field="dateApplied" />
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedApplications.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-gray-500 dark:text-gray-400">
                    No applications found
                  </td>
                </tr>
              ) : (
                filteredAndSortedApplications.map((app) => (
                  <tr
                    key={app.id}
                    className={`border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${app.isArchived ? 'opacity-60' : ''}`}
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        {app.isWishlist && <FiHeart className="h-4 w-4 text-red-500 fill-current" />}
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {app.company}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {app.role}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={app.status} />
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(app.priority)}`}>
                        {app.priority}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {app.jobType}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {format(new Date(app.dateApplied), 'MMM d, yyyy')}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {app.jobUrl && (
                          <a
                            href={app.jobUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-500 dark:text-gray-400"
                            title="Open job URL"
                          >
                            <FiExternalLink className="h-4 w-4" />
                          </a>
                        )}
                        <button
                          onClick={() => handleToggleWishlist(app.id)}
                          className={`p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg ${app.isWishlist ? 'text-red-500' : 'text-gray-500 dark:text-gray-400'}`}
                          title={app.isWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                        >
                          <FiHeart className={`h-4 w-4 ${app.isWishlist ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          onClick={() => handleDuplicate(app.id)}
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-500 dark:text-gray-400"
                          title="Duplicate"
                        >
                          <FiCopy className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleArchive(app.id)}
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-500 dark:text-gray-400"
                          title={app.isArchived ? 'Unarchive' : 'Archive'}
                        >
                          <FiArchive className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleOpenModal(app)}
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-gray-500 dark:text-gray-400"
                          title="Edit"
                        >
                          <FiEdit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(app.id)}
                          className="p-2 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400"
                          title="Delete"
                        >
                          <FiTrash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingApplication ? 'Edit Application' : 'Add Application'}
      >
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Input
                label="Company *"
                value={formData.company}
                onChange={(value) => setFormData({ ...formData, company: value })}
                error={errors.company}
              />
            </div>
            <div>
              <Input
                label="Role *"
                value={formData.role}
                onChange={(value) => setFormData({ ...formData, role: value })}
                error={errors.role}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              label="Status *"
              value={formData.status}
              onChange={(value) => setFormData({ ...formData, status: value as JobStatus })}
              options={statusOptions.filter(opt => opt.value !== 'all')}
            />
            <Select
              label="Job Type"
              value={formData.jobType}
              onChange={(value) => setFormData({ ...formData, jobType: value as JobType })}
              options={jobTypeOptions.filter(opt => opt.value !== 'all')}
            />
            <Select
              label="Priority"
              value={formData.priority}
              onChange={(value) => setFormData({ ...formData, priority: value as Priority })}
              options={priorityOptions.filter(opt => opt.value !== 'all')}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Input
                label="Date Applied *"
                type="date"
                value={formData.dateApplied}
                onChange={(value) => setFormData({ ...formData, dateApplied: value })}
                error={errors.dateApplied}
              />
            </div>
            <div>
              <Input
                label="Deadline"
                type="date"
                value={formData.deadline}
                onChange={(value) => setFormData({ ...formData, deadline: value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Input
                label="Interview Date"
                type="date"
                value={formData.interviewDate}
                onChange={(value) => setFormData({ ...formData, interviewDate: value })}
              />
            </div>
            <div>
              <Input
                label="Location"
                value={formData.location}
                onChange={(value) => setFormData({ ...formData, location: value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Input
                label="Salary"
                value={formData.salary}
                onChange={(value) => setFormData({ ...formData, salary: value })}
                placeholder="$100,000 - $150,000"
              />
            </div>
            <div>
              <Input
                label="Job URL"
                value={formData.jobUrl}
                onChange={(value) => setFormData({ ...formData, jobUrl: value })}
                error={errors.jobUrl}
                placeholder="https://company.com/careers/role"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Input
                label="Recruiter Name"
                value={formData.recruiterName}
                onChange={(value) => setFormData({ ...formData, recruiterName: value })}
              />
            </div>
            <div>
              <Input
                label="Recruiter Email"
                type="email"
                value={formData.recruiterEmail}
                onChange={(value) => setFormData({ ...formData, recruiterEmail: value })}
                error={errors.recruiterEmail}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Job description and requirements..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Interview notes, follow-up tasks, etc..."
            />
          </div>

          {/* Resume Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Linked Resume
            </label>
            <select
              value={formData.resumeId}
              onChange={(e) => setFormData({ ...formData, resumeId: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">No resume selected</option>
              {resumes.map(resume => (
                <option key={resume.id} value={resume.id}>
                  {resume.name}
                </option>
              ))}
            </select>
          </div>

          {/* Learning Tracker Section */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Learning Tracker</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                What I Learned
              </label>
              <textarea
                value={formData.whatILearned}
                onChange={(e) => setFormData({ ...formData, whatILearned: e.target.value })}
                rows={2}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Key takeaways from this application..."
              />
            </div>
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Questions Asked
              </label>
              <textarea
                value={formData.questionsAsked}
                onChange={(e) => setFormData({ ...formData, questionsAsked: e.target.value })}
                rows={2}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Questions asked during interviews..."
              />
            </div>
          </div>

          {/* Company Research Section */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Company Research</h3>
            <div>
              <Input
                label="Company Website"
                value={formData.companyWebsite}
                onChange={(value) => setFormData({ ...formData, companyWebsite: value })}
                placeholder="https://company.com"
              />
            </div>
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Company Notes
              </label>
              <textarea
                value={formData.companyNotes}
                onChange={(e) => setFormData({ ...formData, companyNotes: e.target.value })}
                rows={2}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Company culture, values, research notes..."
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isWishlist}
                onChange={(e) => setFormData({ ...formData, isWishlist: e.target.checked })}
                className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">Add to wishlist</span>
            </label>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button type="submit">
              {editingApplication ? 'Update' : 'Add'} Application
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={confirmDelete}
        title="Delete Application"
        message="Are you sure you want to delete this application? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};

export default JobApplications;
