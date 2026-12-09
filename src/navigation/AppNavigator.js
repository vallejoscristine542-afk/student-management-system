import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import DashboardScreen from '../screens/DashboardScreen';
import StudentsScreen from '../screens/StudentsScreen';
import AddStudentScreen from '../screens/AddStudentScreen';
import StudentDetailsScreen from '../screens/StudentDetailsScreen';
import EditStudentScreen from '../screens/EditStudentScreen';
import colors from '../theme/colors';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function Tabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: colors.muted, tabBarStyle: { height: 62, paddingBottom: 8, paddingTop: 6 } }}>
      <Tab.Screen name="Dashboard" component={DashboardScreen} options={{ tabBarLabel: 'Home', tabBarIcon: () => <Text>⌂</Text> }} />
      <Tab.Screen name="Students" component={StudentsScreen} options={{ tabBarIcon: () => <Text>▤</Text> }} />
    </Tab.Navigator>
  );
}
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="MainTabs" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="AddStudent" component={AddStudentScreen} options={{ title: 'Add student' }} />
        <Stack.Screen name="StudentDetails" component={StudentDetailsScreen} options={{ title: 'Student details' }} />
        <Stack.Screen name="EditStudent" component={EditStudentScreen} options={{ title: 'Edit student' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}