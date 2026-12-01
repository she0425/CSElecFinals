// screens/CategoryExpensesScreen.js
// Nagpapakita ng expenses sa loob ng isang folder at nakakonekta sa AddExpenseScreen at ExpenseContext.
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import styles from '../styles/globalStyles';
import { useExpenses } from '../context/ExpenseContext';

const CategoryExpensesScreen = ({ route, navigation }) => {
  // Kumukuha ng expenses at delete functions mula sa ExpenseContext
  const { expenses, handleDeleteExpense, handleDeleteCategory } = useExpenses();
  // Kinukuha ang categoryObj na pinasa ng HomeScreen sa navigation.navigate
  const { categoryObj } = route.params || {};

  if (!categoryObj) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Category not found.</Text>
      </View>
    );
  }

  // Sinasala ang expenses para ang lalabas lang ay sa piniling category folder
  const filteredExpenses = expenses.filter(
    (item) => item.category.toLowerCase() === categoryObj.name.toLowerCase()
  );

  const categoryTotal = filteredExpenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  // Nagpapakita ng confirmation bago ilipat sa Recently Deleted ang expense
  const handleDeleteExpenseConfirm = (expense) => {
    Alert.alert(
      'Delete Expense',
      `Are you sure you want to delete "${expense.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => handleDeleteExpense(expense.id),
        },
      ]
    );
  };

  // Nagpapakita ng confirmation bago burahin ang folder at bumalik sa HomeScreen
  const handleDeleteCategoryConfirm = () => {
    Alert.alert(
      'Delete Category Folder',
      `Are you sure you want to delete "${categoryObj.name}"? All associated expenses will also be removed.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete Folder',
          style: 'destructive',
          onPress: () => {
            handleDeleteCategory(categoryObj.id, categoryObj.name);
            navigation.goBack();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Category Summary Header */}
      <View style={[styles.headerCard, { backgroundColor: categoryObj.color }]}>
        <Text style={styles.headerTitle}>{categoryObj.name}</Text>
        <Text style={styles.headerTotal}>₱{categoryTotal.toFixed(2)}</Text>
        <Text style={styles.headerSubtext}>Total Spent</Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          style={styles.addExpenseBtn}
          // Binubuksan ang AddExpenseScreen na naka-set na ang defaultCategory
          onPress={() =>
            navigation.navigate('AddExpense', {
              defaultCategory: categoryObj.name,
            })
          }
        >
          <Text style={styles.addExpenseBtnText}>+ Add Expense</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteFolderBtn}
          onPress={handleDeleteCategoryConfirm}
        >
          <Text style={styles.deleteFolderBtnText}>Delete Folder</Text>
        </TouchableOpacity>
      </View>

      {/* Expense List */}
      <FlatList
        data={filteredExpenses}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No expenses recorded under {categoryObj.name} yet.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.expenseCard}>
            <View style={styles.expenseInfo}>
              <Text style={styles.expenseTitle}>{item.title}</Text>
            </View>

            {/* Nakalagay sa kaliwa ng Edit at Delete buttons ang inilagay na amount */}
            <View style={styles.expenseRightRow}>
              <Text style={styles.besideAmountText}>
                ₱{item.amount.toFixed(2)}
              </Text>

              <View style={styles.actions}>
                <TouchableOpacity
                  // Binubuksan ang AddExpenseScreen para i-edit ang item (expenseToEdit)
                  onPress={() =>
                    navigation.navigate('AddExpense', {
                      expenseToEdit: item,
                    })
                  }
                  style={styles.restoreBtn}
                >
                  <Text style={styles.restoreBtnText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => handleDeleteExpenseConfirm(item)}
                  style={styles.deleteBtn}
                >
                  <Text style={styles.deleteBtnText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default CategoryExpensesScreen;