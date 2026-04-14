import React, { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { AppButton } from '../../../shared/components/AppButton';
import { AppCard } from '../../../shared/components/AppCard';
import { AppInput } from '../../../shared/components/AppInput';
import { AppScreen } from '../../../shared/components/AppScreen';
import { AppText } from '../../../shared/components/AppText';
import { EmptyState } from '../../../shared/components/EmptyState';
import { useToast } from '../../../shared/components/ToastProvider';
import { useNotifications } from '../useNotifications';

export function NotificationsScreen() {
  const { items, loading, createAnnouncement } = useNotifications();
  const { showToast } = useToast();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [audience, setAudience] = useState<'all' | 'students' | 'teachers'>('all');

  const onSend = async () => {
    if (!title || !body) {
      showToast('Title and body required', 'error');
      return;
    }
    await createAnnouncement({ title, body, audience });
    setTitle('');
    setBody('');
    setAudience('all');
    showToast('Announcement published');
  };

  return (
    <AppScreen>
      <View style={styles.container}>
        <AppText variant="title">Notifications</AppText>
        <AppCard>
          <AppText variant="subtitle" style={styles.formTitle}>
            Send Announcement
          </AppText>
          <AppInput value={title} onChangeText={setTitle} placeholder="Title" />
          <AppInput value={body} onChangeText={setBody} placeholder="Message" />
          <AppInput
            value={audience}
            onChangeText={(value) => setAudience((value as 'all' | 'students' | 'teachers') || 'all')}
            placeholder="Audience: all / students / teachers"
          />
          <AppButton label="Publish" onPress={onSend} />
        </AppCard>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <AppCard>
              <AppText variant="subtitle">{item.title}</AppText>
              <AppText>{item.body}</AppText>
              <AppText>Audience: {item.audience}</AppText>
            </AppCard>
          )}
          ListEmptyComponent={
            loading ? (
              <AppText>Loading notifications...</AppText>
            ) : (
              <EmptyState title="No announcements yet" subtitle="Publish your first update" />
            )
          }
          contentContainerStyle={styles.list}
        />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  formTitle: {
    marginBottom: 8
  },
  list: {
    paddingBottom: 24
  }
});
