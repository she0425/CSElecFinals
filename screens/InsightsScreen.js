// screens/InsightsScreen.js
// Nagpapakita ng budget summary at kumukuha ng daily budgeting tips mula sa ExpenseContext.
import React from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import styles from '../styles/globalStyles';
import { useExpenses } from '../context/ExpenseContext';

const InsightsScreen = () => {
  // Kumukuha ng totals, budget, at REST API tip state/function mula sa ExpenseContext
  const {
    grandTotal,
    overallBudget,
    isLoadingTip,
    tipError,
    financialTip,
    fetchFinancialTip,
  } = useExpenses();

  const remainingBudget = Math.max(0, overallBudget - grandTotal);

  return (
    <View style={styles.container}>
      {/* Financial Overview Card */}
      <View style={styles.feedbackBox}>
        <Text style={styles.modalTitle}>Financial Overview</Text>
        <Text style={styles.subtext}>Total Spent: ₱{grandTotal.toFixed(2)}</Text>
        <Text style={styles.subtext}>
          Overall Budget:{' '}
          {overallBudget > 0 ? `₱${overallBudget.toFixed(2)}` : 'Not set'}
        </Text>
        {overallBudget > 0 && (
          <Text style={styles.subtext}>
            Remaining Budget: ₱{remainingBudget.toFixed(2)}
          </Text>
        )}
      </View>

      {/* REST API Tip Card na may Loading, Error, at Data states */}
      <View style={styles.feedbackBox}>
        <Text style={styles.modalTitle}>Daily Budgeting Wisdom</Text>

        {isLoadingTip ? (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="small" color="#4A90E2" />
            <Text style={styles.subtext}>Fetching tip from server...</Text>
          </View>
        ) : tipError ? (
          <Text style={styles.feedbackErrorText}>Error: {tipError}</Text>
        ) : financialTip ? (
          <View style={{ marginVertical: 6 }}>
            <Text style={{ fontSize: 14, fontStyle: 'italic', color: '#333' }}>
              "{financialTip.quote}"
            </Text>
            <Text
              style={{
                fontSize: 12,
                fontWeight: 'bold',
                color: '#666',
                marginTop: 6,
                textAlign: 'right',
              }}
            >
              — {financialTip.author}
            </Text>
          </View>
        ) : (
          <Text style={styles.subtext}>No tip available.</Text>
        )}

        {/* Tumatawag sa fetchFinancialTip() sa ExpenseContext para kumuha ng bagong tip */}
        <TouchableOpacity style={styles.refreshBtn} onPress={fetchFinancialTip}>
          <Text style={styles.refreshBtnText}>Get New Tip</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default InsightsScreen;