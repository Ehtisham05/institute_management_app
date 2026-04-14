# The YES IT Institute - Production App Foundation

React Native (Expo + Firebase Firestore) institute management app with modular feature architecture and role-based experience for Admin, Teacher, and Student.

## Folder Structure

```txt
src/
  core/
    api/
      collections.ts
      models.ts
    firebase/
      config.ts
    navigation/
      AppNavigator.tsx
    providers/
      AppProviders.tsx
    theme/
      tokens.ts
      useAppTheme.ts
  features/
    auth/
      context/AuthContext.tsx
      screens/LoginScreen.tsx
    dashboard/
      screens/
        AdminDashboardScreen.tsx
        TeacherDashboardScreen.tsx
        StudentDashboardScreen.tsx
    courses/
      courses.service.ts
      useCourses.ts
      screens/CoursesScreen.tsx
    batches/
      batches.service.ts
      useBatches.ts
      screens/BatchesScreen.tsx
    students/
      students.service.ts
      useStudents.ts
      components/StudentRow.tsx
      screens/StudentsScreen.tsx
    fees/
      fees.service.ts
      useFees.ts
      screens/FeesScreen.tsx
    attendance/
      attendance.service.ts
      useAttendance.ts
      screens/AttendanceScreen.tsx
    notifications/
      notifications.service.ts
      useNotifications.ts
      screens/NotificationsScreen.tsx
    materials/
      screens/MaterialsScreen.tsx
    common/
      screens/ProfileScreen.tsx
  shared/
    components/
      AppScreen.tsx
      AppCard.tsx
      AppButton.tsx
      AppInput.tsx
      AppText.tsx
      SearchBar.tsx
      FloatingActionButton.tsx
      ConfirmDialog.tsx
      EmptyState.tsx
      SkeletonRow.tsx
      StatCard.tsx
      ToastProvider.tsx
    hooks/
      useDebouncedValue.ts
    utils/
      formatters.ts
      formatters.test.ts
```

## Implemented Product Features

- Role-based navigation and permissions (`admin`, `teacher`, `student`)
- Modern SaaS-style UI (card system, spacing scale, reusable controls)
- Student management with search/filter, swipe actions, add/delete flow
- Batch and course management modules
- Fee management module with due/paid/remaining summary
- Attendance management with daily marking and percentage insights
- Analytics dashboard (charts + KPIs) for admin
- Notifications module with local announcement trigger
- Course materials module (PDF/video links)
- Toast messages, empty states, skeleton loaders, confirmation dialog, FAB
- Dark mode aware theming through central token system

## Firestore Schema

### users
```json
{
  "name": "Admin User",
  "email": "admin@theyes.edu",
  "role": "admin",
  "batchIds": ["batchId1"],
  "pushToken": "ExponentPushToken[...]"
}
```

### students
```json
{
  "fullName": "Ali Khan",
  "phone": "03001234567",
  "guardianName": "Ahmed Khan",
  "guardianPhone": "03007654321",
  "courseId": "courseDocId",
  "batchId": "batchDocId",
  "progress": 45,
  "active": true
}
```

### courses
```json
{
  "title": "Web Development",
  "duration": "4 months",
  "fee": 18000,
  "description": "MERN full stack",
  "materialLinks": ["https://example.com/note.pdf"]
}
```

### batches
```json
{
  "courseId": "courseDocId",
  "batchName": "Evening A",
  "startDate": "2026-04-20",
  "timing": "6:00 PM - 8:00 PM",
  "seats": 25,
  "teacherId": "teacherUid",
  "active": true
}
```

### attendance
```json
{
  "studentId": "studentDocId",
  "batchId": "batchDocId",
  "date": "2026-04-13",
  "status": "present",
  "markedBy": "teacherUid"
}
```

### fees
```json
{
  "studentId": "studentDocId",
  "month": "2026-04",
  "amountDue": 5000,
  "amountPaid": 3000,
  "status": "partial"
}
```

### notifications
```json
{
  "title": "Fee Reminder",
  "body": "Pay monthly fee before 10th",
  "audience": "students"
}
```

## Quality Setup

- ESLint config: `.eslintrc.cjs`
- Prettier config: `.prettierrc`
- Jest config: `jest.config.cjs`
- Starter utility tests: `src/shared/utils/formatters.test.ts`

## Run

```bash
npm install
npm run typecheck
npm run lint
npm run test
npx expo start --dev-client --host lan --clear
```

## Production Notes

- Use `firestore.rules` and `firestore.indexes.json` from project root.
- Generate PDF receipts using server-side function (recommended) before app store release.
- Add Cloud Functions for:
  - fee reminders
  - batch announcements
  - certificate QR verification
- For large collections, add cursor-based pagination in service layer (`startAfter` + `limit`).
