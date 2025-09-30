import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { Teacher } from '../../../shared/types';

interface TeacherCardProps {
  teacher: Teacher;
  studentCount: number;
  onPress: () => void;
}

export const TeacherCard: React.FC<TeacherCardProps> = ({
  teacher,
  studentCount,
  onPress
}) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: teacher.avatar }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{teacher.name}</Text>
        <Text style={styles.subject}>{teacher.subject}</Text>
        <Text style={styles.experience}>{teacher.experience}</Text>
        <Text style={styles.studentCount}>
          {studentCount} student{studentCount !== 1 ? 's' : ''}
        </Text>
      </View>
      <View style={styles.arrow}>
        <Text>›</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 16,
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  subject: {
    fontSize: 16,
    color: '#666',
    marginTop: 2,
  },
  experience: {
    fontSize: 14,
    color: '#888',
    marginTop: 2,
  },
  studentCount: {
    fontSize: 14,
    color: '#007AFF',
    marginTop: 4,
    fontWeight: '500',
  },
  arrow: {
    fontSize: 20,
    color: '#999',
  },
});