import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppTheme } from '../theme/useAppTheme';
import { useAuth } from '../../features/auth/context/AuthContext';
import { LoginScreen } from '../../features/auth/screens/LoginScreen';
import { AdminDashboardScreen } from '../../features/dashboard/screens/AdminDashboardScreen';
import { TeacherDashboardScreen } from '../../features/dashboard/screens/TeacherDashboardScreen';
import { StudentDashboardScreen } from '../../features/dashboard/screens/StudentDashboardScreen';
import { StudentsScreen } from '../../features/students/screens/StudentsScreen';
import { FeesScreen } from '../../features/fees/screens/FeesScreen';
import { AttendanceScreen } from '../../features/attendance/screens/AttendanceScreen';
import { CoursesScreen } from '../../features/courses/screens/CoursesScreen';
import { BatchesScreen } from '../../features/batches/screens/BatchesScreen';
import { NotificationsScreen } from '../../features/notifications/screens/NotificationsScreen';
import { ProfileScreen } from '../../features/common/screens/ProfileScreen';
import { MaterialsScreen } from '../../features/materials/screens/MaterialsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function tabIcon(name: React.ComponentProps<typeof Ionicons>['name']) {
  return ({ color, size }: { color: string; size: number }) => <Ionicons name={name} color={color} size={size} />;
}

function AdminTabs() {
  const theme = useAppTheme();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        lazy: true,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarStyle: { backgroundColor: theme.colors.card }
      }}
    >
      <Tab.Screen name="Dashboard" component={AdminDashboardScreen} options={{ tabBarIcon: tabIcon('grid-outline') }} />
      <Tab.Screen name="Students" component={StudentsScreen} options={{ tabBarIcon: tabIcon('people-outline') }} />
      <Tab.Screen name="Fees" component={FeesScreen} options={{ tabBarIcon: tabIcon('cash-outline') }} />
      <Tab.Screen
        name="Attendance"
        component={AttendanceScreen}
        options={{ tabBarIcon: tabIcon('checkmark-done-outline') }}
      />
      <Tab.Screen name="Courses" component={CoursesScreen} options={{ tabBarIcon: tabIcon('book-outline') }} />
      <Tab.Screen name="Batches" component={BatchesScreen} options={{ tabBarIcon: tabIcon('layers-outline') }} />
      <Tab.Screen name="Notify" component={NotificationsScreen} options={{ tabBarIcon: tabIcon('megaphone-outline') }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: tabIcon('person-outline') }} />
    </Tab.Navigator>
  );
}

function TeacherTabs() {
  const theme = useAppTheme();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        lazy: true,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarStyle: { backgroundColor: theme.colors.card }
      }}
    >
      <Tab.Screen name="Dashboard" component={TeacherDashboardScreen} options={{ tabBarIcon: tabIcon('grid-outline') }} />
      <Tab.Screen name="Students" component={StudentsScreen} options={{ tabBarIcon: tabIcon('people-outline') }} />
      <Tab.Screen
        name="Attendance"
        component={AttendanceScreen}
        options={{ tabBarIcon: tabIcon('checkmark-done-outline') }}
      />
      <Tab.Screen name="Courses" component={CoursesScreen} options={{ tabBarIcon: tabIcon('book-outline') }} />
      <Tab.Screen name="Materials" component={MaterialsScreen} options={{ tabBarIcon: tabIcon('document-text-outline') }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: tabIcon('person-outline') }} />
    </Tab.Navigator>
  );
}

function StudentTabs() {
  const theme = useAppTheme();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        lazy: true,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarStyle: { backgroundColor: theme.colors.card }
      }}
    >
      <Tab.Screen name="Dashboard" component={StudentDashboardScreen} options={{ tabBarIcon: tabIcon('grid-outline') }} />
      <Tab.Screen name="Courses" component={CoursesScreen} options={{ tabBarIcon: tabIcon('book-outline') }} />
      <Tab.Screen name="Batches" component={BatchesScreen} options={{ tabBarIcon: tabIcon('layers-outline') }} />
      <Tab.Screen name="Fees" component={FeesScreen} options={{ tabBarIcon: tabIcon('cash-outline') }} />
      <Tab.Screen
        name="Attendance"
        component={AttendanceScreen}
        options={{ tabBarIcon: tabIcon('checkmark-done-outline') }}
      />
      <Tab.Screen name="Materials" component={MaterialsScreen} options={{ tabBarIcon: tabIcon('document-text-outline') }} />
      <Tab.Screen name="Notify" component={NotificationsScreen} options={{ tabBarIcon: tabIcon('notifications-outline') }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: tabIcon('person-outline') }} />
    </Tab.Navigator>
  );
}

function LoadingScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <ActivityIndicator size="large" />
    </View>
  );
}

export function AppNavigator() {
  const { user, loading } = useAuth();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {loading ? (
          <Stack.Screen name="Loading" component={LoadingScreen} />
        ) : !user ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : user.role === 'admin' ? (
          <Stack.Screen name="Admin" component={AdminTabs} />
        ) : user.role === 'teacher' ? (
          <Stack.Screen name="Teacher" component={TeacherTabs} />
        ) : (
          <Stack.Screen name="Student" component={StudentTabs} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
