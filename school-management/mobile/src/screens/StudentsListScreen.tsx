import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image
} from 'react-native';
import { StudentCard } from '../components/StudentCard';
import { TeacherWithStudents } from '../../../shared/types';
import { RouteProp } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  TeachersList: undefined;
  StudentsList: { teacher: TeacherWithStudents };
};

type Props = {
  route: RouteProp<RootStackParamList, 'StudentsList'>;
};

export const StudentsListScreen: React.FC<Props> = ({ route }) => {
  const { teacher } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.teacherHeader}>
        <Image source={{ uri: teacher.avatar }} style={styles.teacherAvatar} />
        <View style={styles.teacherInfo}>
          <Text style={styles.teacherName}>{teacher.name}</Text>
          <Text style={styles.teacherSubject}>{teacher.subject}</Text>
          <Text style={styles.studentCount}>
            {teacher.students.length} Students
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Students</Text>
      
      <FlatList
        data={teacher.students}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <StudentCard student={item} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 60,
  },
  teacherHeader: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  teacherAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  teacherInfo: {
    flex: 1,
    marginLeft: 16,
  },
  teacherName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  teacherSubject: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  studentCount: {
    fontSize: 14,
    color: '#007AFF',
    marginTop: 4,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginLeft: 16,
    marginBottom: 12,
    color: '#333',
  },
});