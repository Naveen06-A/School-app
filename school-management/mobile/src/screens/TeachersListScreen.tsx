import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Alert
} from 'react-native';
import { TeacherCard } from '../components/TeacherCard';
import { apiService } from '../services/api';
import { TeacherWithStudents } from '../../../shared/types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  TeachersList: undefined;
  StudentsList: { teacher: TeacherWithStudents };
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'TeachersList'>;
};

export const TeachersListScreen: React.FC<Props> = ({ navigation }) => {
  const [teachers, setTeachers] = useState<TeacherWithStudents[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = async () => {
    try {
      const data = await apiService.getTeachersWithStudents();
      setTeachers(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to load teachers');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleTeacherPress = (teacher: TeacherWithStudents) => {
    navigation.navigate('StudentsList', { teacher });
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Teachers</Text>
      <FlatList
        data={teachers}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TeacherCard
            teacher={item}
            studentCount={item.students.length}
            onPress={() => handleTeacherPress(item)}
          />
        )}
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
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
});