// screens/RecentlyDeletedScreen.js
// Nagpapakita ng mga na-delete na folder at expense, at nakakonekta sa restore/delete actions sa ExpenseContext.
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

const RecentlyDeletedScreen = () => {
  // Kumukuha ng deletedItems at restore/permanent delete functions mula sa ExpenseContext
  const { deletedItems, handleRestoreItem, handlePermanentDelete } = useExpenses();

  // Nagpapa-confirm bago ibalik ang na-delete na folder o expense
  const handleRestoreConfirm = (item) => {
    const itemName =
      item.type === 'CATEGORY' ? item.category.name : item.expense.title;

    Alert.alert('Restore Item', `Do you want to restore "${itemName}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Restore',
        onPress: () => handleRestoreItem(item.id),
      },
    ]);
  };

  // Nagpapa-confirm bago tuluyang burahin ang item sa Recently Deleted
  const handleDeletePermanentlyConfirm = (item) => {
    const itemName =
      item.type === 'CATEGORY' ? item.category.name : item.expense.title;

    Alert.alert(
      'Delete Permanently',
      `Are you sure you want to permanently delete "${itemName}"? This cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => handlePermanentDelete(item.id),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={deletedItems}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Recently deleted is empty.</Text>
          </View>
        }
        renderItem={({ item }) => {
          const isCategory = item.type === 'CATEGORY';
          const name = isCategory ? item.category.name : item.expense.title;

          return (
            <View style={styles.card}>
              <View style={styles.info}>
                <Text style={styles.typeBadge}>
                  {isCategory ? 'FOLDER' : 'EXPENSE'}
                </Text>
                <Text style={styles.title}>{name}</Text>

                {isCategory ? (
                  <View style={styles.expenseDetailsContainer}>
                    <Text style={styles.subHeader}>Expenses inside:</Text>
                    {item.expenses?.length > 0 ? (
                      item.expenses.map((exp) => (
                        <Text key={exp.id} style={styles.expenseDetailItem}>
                          • {exp.title} (₱{exp.amount.toFixed(2)})
                        </Text>
                      ))
                    ) : (
                      <Text style={styles.noExpensesText}>No expenses in this folder</Text>
                    )}
                  </View>
                ) : (
                  <Text style={styles.subtext}>
                    Category: {item.expense.category} • ₱{item.expense.amount.toFixed(2)}
                  </Text>
                )}
              </View>

              <View style={styles.actions}>
                <TouchableOpacity
                  style={styles.restoreBtn}
                  onPress={() => handleRestoreConfirm(item)}
                >
                  <Text style={styles.restoreBtnText}>Restore</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => handleDeletePermanentlyConfirm(item)}
                >
                  <Text style={styles.deleteBtnText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
};

export default RecentlyDeletedScreen;