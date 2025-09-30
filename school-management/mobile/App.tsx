import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TeachersListScreen } from './src/screens/TeachersListScreen';
import { StudentsListScreen } from './src/screens/StudentsListScreen';
import { TeacherWithStudents } from '../shared/types';

export type RootStackParamList = {
  TeachersList: undefined;
  StudentsList: { teacher: TeacherWithStudents };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="TeachersList" 
          component={TeachersListScreen}
          options={{ title: 'Teachers' }}
        />
        <Stack.Screen 
          name="StudentsList" 
          component={StudentsListScreen}
          options={{ title: 'Students' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}