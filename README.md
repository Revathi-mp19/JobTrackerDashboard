# Job Tracker Dashboard

A production-quality, full-featured Job Application Tracker built with React 19, Vite, TypeScript, and Tailwind CSS. Track your job applications, manage interviews, visualize your progress with analytics, and stay organized with a modern, responsive dashboard.

![Job Tracker Dashboard](https://img.shields.io/badge/React-19-blue) ![Vite](https://img.shields.io/badge/Vite-Latest-purple) ![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-cyan)

## ✨ Features

### 📊 Dashboard
- **Overview Statistics**: Total applications, interviews, offers, rejections, and wishlist count
- **Quick Actions**: Fast access to add applications, view wishlist, calendar, and analytics
- **Upcoming Interviews**: View scheduled interviews for the next 2 weeks
- **Upcoming Deadlines**: Track application deadlines in the next 7 days
- **Wishlist Section**: Quick access to saved dream companies
- **Recent Applications**: Latest job applications at a glance
- **Interactive Charts**: Status distribution pie chart and monthly application bar chart

### 💼 Applications Management
- **Full CRUD Operations**: Create, read, update, and delete job applications
- **Advanced Filtering**: Filter by status, priority, job type, and archived status
- **Smart Sorting**: Sort by company, role, date applied, salary, and priority
- **Comprehensive Fields**:
  - Company, Role, Status
  - Job Type (Full-time, Part-time, Contract, Internship, Freelance)
  - Priority (Low, Medium, High, Urgent)
  - Date Applied, Deadline, Interview Date
  - Location, Salary, Job URL
  - Recruiter Name and Email
  - Description and Notes
- **Wishlist Toggle**: Save dream companies for quick access
- **Archive/Unarchive**: Hide old applications without deleting them
- **Duplicate Application**: Quickly copy application details
- **Form Validation**: Required fields and email/URL validation
- **Toast Notifications**: Real-time feedback on actions

### 📈 Analytics
- **Key Metrics**: Interview rate, offer rate, rejection rate, and monthly averages
- **Status Distribution**: Visual pie chart of application statuses
- **Priority Distribution**: Breakdown by priority levels
- **Job Type Distribution**: Bar chart showing employment types
- **Monthly Trend**: Line chart tracking application activity over 6 months
- **Weekly Activity**: Area chart showing weekly application patterns
- **Additional Stats**: Wishlist count, archived applications, and more

### 📅 Calendar
- **Interactive Calendar Grid**: Monthly view with navigation
- **Event Display**: Interviews and deadlines shown on calendar days
- **Upcoming Events Sidebar**: Next 30 days of scheduled events
- **Event Details**: Company, role, date, and status for each event
- **Color-Coded Events**: Purple for interviews, red for deadlines
- **Today Button**: Quick navigation to current month

### ⚙️ Settings
- **Profile Management**: Update personal information, contact details, and social links
- **Dark Mode Toggle**: Switch between light and dark themes
- **Data Export**: Download all applications and profile as JSON
- **Data Import**: Restore data from previously exported files
- **Reset Data**: Clear all data with confirmation dialog
- **Storage Statistics**: View total, active, and archived application counts

### 🎨 UI/UX Features
- **Modern Design**: Clean, professional SaaS dashboard aesthetic
- **Dark Mode**: Full dark mode support with smooth transitions
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Glassmorphism**: Subtle glass effects for depth and modern feel
- **Framer Motion Animations**: Smooth fade, slide, and hover effects
- **Toast Notifications**: Non-intrusive success/error messages
- **Confirmation Dialogs**: Safe deletion with confirmation prompts
- **Loading Skeletons**: Smooth loading states for better UX
- **Empty States**: Helpful messages when no data exists
- **404 Page**: Custom not found page with navigation

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/job-tracker-dashboard.git
cd job-tracker-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🛠️ Tech Stack

- **React 19**: Latest React with hooks and concurrent features
- **Vite**: Fast build tool and development server
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **React Router DOM**: Client-side routing
- **Framer Motion**: Smooth animations
- **React Icons**: Beautiful icon library
- **Recharts**: Chart library for analytics
- **date-fns**: Date manipulation and formatting
- **Local Storage**: Client-side data persistence

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   ├── Select.tsx
│   ├── Modal.tsx
│   ├── Toast.tsx
│   ├── ConfirmDialog.tsx
│   ├── Skeleton.tsx
│   ├── EmptyState.tsx
│   ├── StatusBadge.tsx
│   ├── StatCard.tsx
│   ├── Layout.tsx
│   ├── Sidebar.tsx
│   ├── Header.tsx
│   └── MobileMenu.tsx
├── pages/              # Page components
│   ├── Dashboard.tsx
│   ├── JobApplications.tsx
│   ├── Analytics.tsx
│   ├── Calendar.tsx
│   ├── Settings.tsx
│   └── NotFound.tsx
├── hooks/              # Custom React hooks
│   ├── useApplications.ts
│   └── useLocalStorage.ts
├── contexts/           # React contexts
│   ├── ThemeContext.tsx
│   └── ToastContext.tsx
├── types/              # TypeScript type definitions
│   └── index.ts
├── data/               # Initial seed data
│   └── initialData.ts
├── utils/              # Utility functions
├── App.tsx             # Main app component
└── index.css           # Global styles
```

## 🎯 Usage

### Adding a Job Application

1. Navigate to the **Applications** page
2. Click the **Add Application** button
3. Fill in the required fields (Company, Role, Status, Date Applied)
4. Optionally add additional details (priority, job type, salary, recruiter info, etc.)
5. Click **Add Application** to save

### Managing Applications

- **Edit**: Click the edit icon to modify application details
- **Delete**: Click the trash icon to remove (with confirmation)
- **Duplicate**: Click the copy icon to create a copy
- **Archive**: Click the archive icon to hide from main view
- **Wishlist**: Click the heart icon to add/remove from wishlist
- **Filter**: Use the filter dropdowns to narrow down applications
- **Sort**: Click column headers or use the sort dropdown
- **Search**: Use the search bar to find specific applications

### Viewing Analytics

1. Navigate to the **Analytics** page
2. View key metrics at the top
3. Explore different chart types for insights
4. Analyze trends over time

### Using the Calendar

1. Navigate to the **Calendar** page
2. View the monthly calendar grid
3. See interviews (purple) and deadlines (red)
4. Use arrow buttons to navigate months
5. Click **Today** to return to current month
6. View upcoming events in the sidebar

### Settings

1. Navigate to the **Settings** page
2. Update your profile information
3. Toggle dark mode on/off
4. Export your data as JSON backup
5. Import data from a previous export
6. Reset all data (with confirmation)

## 💾 Data Persistence

All data is stored locally in your browser's Local Storage:
- **Job Applications**: Stored under `jobApplications` key
- **User Profile**: Stored under `userProfile` key
- **Theme Preference**: Stored under `theme` key

Data persists across browser sessions. Use the Export feature to create backups.

## 🎨 Customization

### Theme Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          // ... more shades
        }
      }
    }
  }
}
```

### Initial Data

Modify `src/data/initialData.ts` to change the seed data.

## 🐛 Troubleshooting

### Data Not Saving
- Check that Local Storage is enabled in your browser
- Clear browser cache and try again
- Check browser console for errors

### Charts Not Displaying
- Ensure Recharts is properly installed
- Check that data is being loaded correctly
- Verify browser compatibility

### Styling Issues
- Ensure Tailwind CSS is properly configured
- Check that `index.css` includes Tailwind directives
- Clear browser cache

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
