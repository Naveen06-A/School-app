import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Student } from '../../../shared/types';

interface StudentCardProps {
  student: Student;
}

export const StudentCard: React.FC<StudentCardProps> = ({ student }) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: student.avatar }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{student.name}</Text>
        <Text style={styles.email}>{student.email}</Text>
        <View style={styles.gradeContainer}>
          <Text style={styles.grade}>Grade: {student.grade}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 12,
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  email: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  gradeContainer: {
    marginTop: 4,
  },
  grade: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
});