import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { Colors, Theme } from '@/constants';

const NewPostScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>새 글</Text>
        <Text style={styles.subtitle}>새로운 활동을 공유해보세요</Text>
        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>
            새 글 작성 화면이 여기에 표시됩니다
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    padding: Theme.spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: Theme.fontSize.xxxl,
    fontWeight: Theme.fontWeight.bold,
    color: Colors.primary,
    marginBottom: Theme.spacing.sm,
  },
  subtitle: {
    fontSize: Theme.fontSize.lg,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Theme.spacing.xl,
  },
  placeholder: {
    padding: Theme.spacing.xl,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Theme.borderRadius.lg,
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
  placeholderText: {
    fontSize: Theme.fontSize.md,
    color: Colors.textTertiary,
    textAlign: 'center',
  },
});

export default NewPostScreen;
