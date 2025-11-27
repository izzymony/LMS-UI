# Getting Started with EduPortal LMS

## Quick Start

Your LMS application is now ready! The development server is running at:

**http://localhost:3000**

## What You'll See

### Default View (Admin Role)
When you open the application, you'll see:

1. **Dashboard** - Overview with statistics and recent activity
2. **Analytics** - Financial analytics (admin only) with charts
3. **Attendance** - Mark and manage student attendance
4. **Study Materials** - Browse and manage learning resources
5. **Students** - Student directory with details
6. **Fees** - Fee management with receipt generation
7. **Report Card** - Detailed student performance with graphs

## Switching User Roles

To test different user experiences, edit `lib/mock-data.ts`:

```typescript
export const currentUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@school.edu',
  role: 'admin', // Change to 'teacher' or 'student'
};
```

### Role Permissions:

**Admin:**
- Full access to all features
- Analytics dashboard with financial data
- Fee management
- Student management

**Teacher:**
- Dashboard overview
- Attendance management
- Study materials
- Student reports

**Student:**
- View study materials
- View attendance
- View report card
- View fee receipts

## Key Features to Explore

### 1. Attendance Management
- Navigate to **Attendance**
- Select date, class, and section
- Mark students as Present/Absent/Late
- Click "Save Attendance"

### 2. Study Materials
- Navigate to **Study Materials**
- Search or filter by subject
- Click on a material to preview
- Download materials

### 3. Admin Analytics (Admin Only)
- Navigate to **Analytics**
- View financial metrics:
  - Total Collected: $10,000
  - Pending: $5,000
  - Overdue: $5,000
- Explore interactive charts

### 4. Report Card & Analysis
- Navigate to **Report Card**
- Select a student
- View performance charts:
  - Line chart: Performance trend
  - Bar chart: Subject comparison
  - Radar chart: Overall analysis
- Click "Download PDF" to generate report

### 5. Fee Receipt Generator
- Navigate to **Fees**
- Filter by status (Paid/Pending/Overdue)
- For paid fees:
  - Click download icon for PDF receipt
  - Click email icon for HTML template
- Copy HTML template to clipboard

### 6. Students Directory
- Navigate to **Students**
- Search by name or roll number
- Click on a student card for details
- View academic performance stats

## Testing PDF Generation

1. Go to **Report Card**
2. Select any student
3. Click "Download PDF"
4. A professional report card PDF will be downloaded

## Testing Email Templates

1. Go to **Fees**
2. Find a paid fee (green status)
3. Click the email icon
4. View the HTML code and preview
5. Click "Copy HTML to Clipboard"
6. Paste in any email client that supports HTML

## Customizing Data

All sample data is in `lib/mock-data.ts`. You can:

- Add more students
- Add attendance records
- Add study materials
- Add fee records
- Add marks for different exams

## Design Features

The application includes:
- Clean, modern UI with Tailwind CSS
- Responsive design (mobile-friendly)
- Interactive charts (Recharts)
- Professional color scheme
- Smooth transitions and hover effects
- Modal dialogs for detailed views
- Role-based access control

## Next Steps for Production

To make this production-ready:

1. **Authentication:**
   - Add NextAuth.js or Clerk
   - Implement login/logout
   - Session management

2. **Database:**
   - Connect to PostgreSQL/MongoDB
   - Replace mock data with real queries
   - Add data validation

3. **API Routes:**
   - Create API endpoints in `app/api/`
   - Handle CRUD operations
   - Add error handling

4. **Real-time Features:**
   - Add WebSocket support
   - Live attendance updates
   - Notifications

5. **File Upload:**
   - Implement file upload for materials
   - Use cloud storage (S3, Cloudinary)
   - Handle different file types

6. **Email Integration:**
   - Add SMTP service
   - Send automated receipts
   - Parent notifications

## Project Structure

```
teachers-lms/
├── app/
│   ├── dashboard/       # Main dashboard
│   ├── attendance/      # Attendance management
│   ├── materials/       # Study materials
│   ├── analytics/       # Admin analytics
│   ├── report-card/     # Report cards with charts
│   ├── fees/           # Fee management
│   └── students/       # Student directory
├── components/
│   ├── Sidebar.tsx     # Navigation
│   └── Header.tsx      # Top bar
├── lib/
│   ├── types.ts        # TypeScript types
│   ├── mock-data.ts    # Sample data
│   └── pdf-utils.ts    # PDF generators
└── public/             # Static assets
```

## Tips

- Use the search bars for quick navigation
- Charts are interactive - hover for details
- All modals can be closed by clicking outside
- The sidebar shows role-specific navigation
- Green badges = success, Yellow = pending, Red = issues

## Support

For issues or questions:
- Check the main README.md
- Review the code comments
- Explore the mock data structure

Enjoy building with EduPortal LMS!
