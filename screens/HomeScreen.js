// screens/HomeScreen.js
// Nagpapakita ng overall total spent, overall budget controls, at mga category folders.
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import styles from '../styles/globalStyles';
import { useExpenses } from '../context/ExpenseContext';

const COLOR_OPTIONS = ['#FF7675', '#74B9FF', '#A29BFE', '#55E6C1', '#FF9FF3', '#FD79A8'];

const HomeScreen = ({ navigation }) => {
  const {
    expenses,
    categories,
    overallBudget,
    grandTotal,
    isStorageLoaded,
    handleUpdateOverallBudget,
    handleAddCategory,
  } = useExpenses();

  const [modalVisible, setModalVisible] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0]);

  const [overallBudgetModalVisible, setOverallBudgetModalVisible] = useState(false);
  const [overallBudgetInput, setOverallBudgetInput] = useState(
    overallBudget ? overallBudget.toString() : ''
  );

  useEffect(() => {
    setOverallBudgetInput(overallBudget ? overallBudget.toString() : '');
  }, [overallBudget]);

  if (!isStorageLoaded) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#4A90E2" />
        <Text style={styles.subtext}>Loading saved expenses...</Text>
      </View>
    );
  }

  const remainingOverall = Math.max(0, overallBudget - grandTotal);

  const getCategoryTotal = (categoryName) => {
    return expenses
      .filter((item) => item.category.toLowerCase() === categoryName.toLowerCase())
      .reduce((sum, item) => sum + item.amount, 0);
  };

  const handleCreateCategory = () => {
    if (!newCategoryName.trim()) {
      Alert.alert('Error', 'Please enter a category name.');
      return;
    }

    const exists = categories.some(
      (cat) => cat.name.toLowerCase() === newCategoryName.trim().toLowerCase()
    );

    if (exists) {
      Alert.alert('Error', 'This category already exists.');
      return;
    }

    handleAddCategory({
      id: Date.now().toString(),
      name: newCategoryName.trim(),
      color: selectedColor,
    });

    setNewCategoryName('');
    setSelectedColor(COLOR_OPTIONS[0]);
    setModalVisible(false);
  };

  const handleOpenOverallBudgetModal = () => {
    setOverallBudgetInput(overallBudget ? overallBudget.toString() : '');
    setOverallBudgetModalVisible(true);
  };

  const handleSaveOverallBudget = () => {
    const parsed = parseFloat(overallBudgetInput);
    if (overallBudgetInput.trim() !== '' && (isNaN(parsed) || parsed < 0)) {
      Alert.alert('Error', 'Please enter a valid overall budget amount.');
      return;
    }

    handleUpdateOverallBudget(overallBudgetInput.trim() !== '' ? parsed : 0);
    setOverallBudgetModalVisible(false);
  };

  const handleClearOverallBudget = () => {
    Alert.alert(
      'Clear Overall Budget',
      'Are you sure you want to clear your overall budget?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            handleUpdateOverallBudget(0);
            setOverallBudgetInput('');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.grandTotalCard}>
        <Text style={styles.grandTotalLabel}>Overall Total Spent</Text>
        <Text style={styles.grandTotalAmount}>₱{grandTotal.toFixed(2)}</Text>

        <View style={styles.overallBudgetRow}>
          <View style={styles.budgetBadgeContainer}>
            {overallBudget > 0 ? (
              <>
                <Text style={styles.overallBudgetText}>
                  Budget: ₱{overallBudget.toFixed(2)}
                </Text>
                <Text style={styles.overallRemainingText}>
                  Remaining: ₱{remainingOverall.toFixed(2)}
                </Text>
              </>
            ) : (
              <Text style={styles.overallBudgetText}>No overall budget set</Text>
            )}
          </View>

          <View style={styles.overallBudgetBtnGroup}>
            <TouchableOpacity
              style={styles.overallEditBudgetBtn}
              onPress={handleOpenOverallBudgetModal}
            >
              <Text style={styles.overallEditBudgetBtnText}>
                {overallBudget > 0 ? 'Edit Budget' : 'Set Budget'}
              </Text>
            </TouchableOpacity>

            {overallBudget > 0 && (
              <TouchableOpacity
                style={styles.overallClearBudgetBtn}
                onPress={handleClearOverallBudget}
              >
                <Text style={styles.overallClearBudgetBtnText}>Clear</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>

      <View style={styles.headerRow}>
        <Text style={styles.sectionHeader}>Category Folders</Text>
        <TouchableOpacity
          style={styles.addCategoryBtn}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.addCategoryBtnText}>+ Add Folder</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => {
          const categoryTotal = getCategoryTotal(item.name);

          return (
            <TouchableOpacity
              style={[styles.folderCard, { borderColor: item.color }]}
              onPress={() =>
                navigation.navigate('CategoryExpenses', { categoryObj: item })
              }
            >
              <Text style={styles.folderName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.folderTotal}>Spent: ₱{categoryTotal.toFixed(2)}</Text>
            </TouchableOpacity>
          );
        }}
      />

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Add New Category Folder</Text>

            <Text style={styles.inputLabel}>Category Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Shopping, Subscriptions"
              value={newCategoryName}
              onChangeText={setNewCategoryName}
            />

            <Text style={styles.inputLabel}>Choose Folder Border Color</Text>
            <View style={styles.colorPickerContainer}>
              {COLOR_OPTIONS.map((color) => (
                <TouchableOpacity
                  key={color}
                  style={[
                    styles.colorCircle,
                    { backgroundColor: color },
                    selectedColor === color && styles.selectedColorCircle,
                  ]}
                  onPress={() => setSelectedColor(color)}
                />
              ))}
            </View>

            <View style={styles.modalActionRow}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.saveBtn}
                onPress={handleCreateCategory}
              >
                <Text style={styles.saveBtnText}>Add Folder</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        visible={overallBudgetModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setOverallBudgetModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Set Overall Budget</Text>

            <Text style={styles.inputLabel}>Overall Budget Amount (₱)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 10000"
              value={overallBudgetInput}
              onChangeText={setOverallBudgetInput}
              keyboardType="numeric"
            />

            <View style={styles.modalActionRow}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setOverallBudgetModalVisible(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.saveBtn}
                onPress={handleSaveOverallBudget}
              >
                <Text style={styles.saveBtnText}>Save Budget</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default HomeScreen;