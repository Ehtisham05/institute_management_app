import React, { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { AppButton } from '../../../shared/components/AppButton';
import { AppCard } from '../../../shared/components/AppCard';
import { AppInput } from '../../../shared/components/AppInput';
import { AppScreen } from '../../../shared/components/AppScreen';
import { AppText } from '../../../shared/components/AppText';
import { EmptyState } from '../../../shared/components/EmptyState';
import { SkeletonRow } from '../../../shared/components/SkeletonRow';
import { useToast } from '../../../shared/components/ToastProvider';
import { formatCurrency } from '../../../shared/utils/formatters';
import { useFees } from '../useFees';

export function FeesScreen() {
  const { fees, loading, summary, createFeeRecord } = useFees();
  const { showToast } = useToast();
  const [studentId, setStudentId] = useState('');
  const [month, setMonth] = useState('');
  const [amountDue, setAmountDue] = useState('');
  const [amountPaid, setAmountPaid] = useState('');

  const onCreate = async () => {
    if (!studentId || !month || !amountDue || !amountPaid) {
      showToast('Please fill all fields', 'error');
      return;
    }
    const due = Number(amountDue);
    const paid = Number(amountPaid);
    const status = paid >= due ? 'paid' : paid > 0 ? 'partial' : 'unpaid';
    await createFeeRecord({
      studentId,
      month,
      amountDue: due,
      amountPaid: paid,
      status
    });
    showToast('Fee record saved');
    setStudentId('');
    setMonth('');
    setAmountDue('');
    setAmountPaid('');
  };

  return (
    <AppScreen>
      <View style={styles.container}>
        <AppText variant="title">Fee Management</AppText>
        <AppText style={styles.summary}>Total Balance: {formatCurrency(summary.totalBalance)}</AppText>
        <AppCard>
          <AppText variant="subtitle" style={styles.formTitle}>
            Add Fee Record
          </AppText>
          <AppInput value={studentId} onChangeText={setStudentId} placeholder="Student ID" />
          <AppInput value={month} onChangeText={setMonth} placeholder="Month (YYYY-MM)" />
          <AppInput value={amountDue} onChangeText={setAmountDue} placeholder="Amount Due" keyboardType="number-pad" />
          <AppInput
            value={amountPaid}
            onChangeText={setAmountPaid}
            placeholder="Amount Paid"
            keyboardType="number-pad"
          />
          <AppButton label="Save Fee" onPress={onCreate} />
        </AppCard>
        {loading ? (
          <>
            <SkeletonRow />
            <SkeletonRow />
          </>
        ) : (
          <FlatList
            data={fees}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <AppCard>
                <AppText variant="subtitle">
                  {item.month} - {item.studentId}
                </AppText>
                <AppText>Due: {formatCurrency(item.amountDue)}</AppText>
                <AppText>Paid: {formatCurrency(item.amountPaid)}</AppText>
                <AppText>Status: {item.status.toUpperCase()}</AppText>
              </AppCard>
            )}
            ListEmptyComponent={<EmptyState title="No fees found" subtitle="Create monthly fee records" />}
            contentContainerStyle={styles.list}
          />
        )}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  summary: {
    marginTop: 4,
    marginBottom: 12
  },
  formTitle: {
    marginBottom: 8
  },
  list: {
    paddingBottom: 24
  }
});
