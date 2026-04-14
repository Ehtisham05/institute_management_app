import React from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { AdminDashboardScreen } from '../screens/AdminDashboardScreen';
import { BatchesScreen } from '../screens/BatchesScreen';
import { CoursesScreen } from '../screens/CoursesScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { ManageBatchesScreen } from '../screens/ManageBatchesScreen';
import { ManageCoursesScreen } from '../screens/ManageCoursesScreen';
import { ManageNewsScreen } from '../screens/ManageNewsScreen';
import { NewsEventsScreen } from '../screens/NewsEventsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function LimitedTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Courses" component={CoursesScreen} />
      <Tab.Screen name="Batches" component={BatchesScreen} />
      <Tab.Screen name="News" component={NewsEventsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function AdminTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Dashboard" component={AdminDashboardScreen} />
      <Tab.Screen name="Courses Admin" component={ManageCoursesScreen} />
      <Tab.Screen name="Batches Admin" component={ManageBatchesScreen} />
      <Tab.Screen name="News Admin" component={ManageNewsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function LoadingScreen() {
  return (
    <View style={styles.loadingWrap}>
      <ActivityIndicator size="large" color="#1d4ed8" />
    </View>
  );
}

export function RootNavigator() {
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
        ) : (
          <Stack.Screen name="User" component={LimitedTabs} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc'
  }
});
