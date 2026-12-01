// screens/AddExpenseScreen.js
// Screen para magdagdag o mag-edit ng expense, at nakakonekta sa ExpenseContext.
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import styles from '../styles/globalStyles';
import { useExpenses } from '../context/ExpenseContext';

const AddExpenseScreen = ({ route, navigation }) => {
  // Kumukuha ng expenses, overallBudget, at add/edit functions mula sa ExpenseContext
  const { expenses, overallBudget, handleAddExpense, handleEditExpense } = useExpenses();
  // Kinukuha ang defaultCategory o expenseToEdit mula sa CategoryExpensesScreen
  const { defaultCategory, expenseToEdit } = route.params || {};

  const isEditing = Boolean(expenseToEdit);

  const [title, setTitle] = useState(expenseToEdit ? expenseToEdit.title : '');
  const [amount, setAmount] = useState(
    expenseToEdit ? expenseToEdit.amount.toString() : ''
  );
  const [category] = useState(
    expenseToEdit
      ? expenseToEdit.category
      : defaultCategory || 'Others'
  );

  // Chine-check ang input at budget limit, tapos tumatawag ng handleAddExpense o handleEditExpense
  const handleSubmit = () => {
    const resolvedCategory = (category || defaultCategory || 'Others').trim();
    if (!resolvedCategory) {
      Alert.alert('Error', 'Category is required.');
      return;
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      Alert.alert('Error', 'Please enter a valid amount.');
      return;
    }

    const existingOtherTotal = expenses
      .filter((item) => (!isEditing ? true : item.id !== expenseToEdit.id))
      .reduce((sum, item) => sum + item.amount, 0);

    const projectedTotal = existingOtherTotal + parsedAmount;

    // Hinaharangan ang pag-save kapag lalampas sa overallBudget
    if (overallBudget > 0 && projectedTotal > overallBudget) {
      const availableBudget = Math.max(0, overallBudget - existingOtherTotal);
      Alert.alert(
        'Exceeds Budget',
        `This amount exceeds your budget of ₱${overallBudget.toFixed(2)}. Maximum allowed for this expense is ₱${availableBudget.toFixed(2)}. Please enter a valid budget amount.`,
        [{ text: 'OK' }]
      );
      return;
    }

    // Kapag walang nilagay na title, pangalan ng category ang magiging title
    const finalTitle = title.trim() || resolvedCategory;

    if (isEditing) {
      handleEditExpense({
        ...expenseToEdit,
        title: finalTitle,
        amount: parsedAmount,
        category: resolvedCategory,
      });
    } else {
      handleAddExpense({
        id: Date.now().toString(),
        title: finalTitle,
        amount: parsedAmount,
        category: resolvedCategory,
      });
    }

    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.formCard}>
        <Text style={styles.header}>
          {isEditing ? 'Edit Expense Details' : 'Add New Expense'}
        </Text>

        <Text style={styles.label}>Title / Item Name (Optional)</Text>
        <TextInput
          style={styles.input}
          placeholder={`Optional (defaults to ${category})`}
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Amount (₱)</Text>
        <TextInput
          style={styles.input}
          placeholder="0.00"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
        />

        <View style={styles.btnRow}>
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveBtn} onPress={handleSubmit}>
            <Text style={styles.saveBtnText}>
              {isEditing ? 'Save Changes' : 'Add Expense'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default AddExpenseScreen;