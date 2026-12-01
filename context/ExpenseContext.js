// context/ExpenseContext.js
// Pinakasentro ng data: dito nakatago ang shared state, naglo-load at nagsi-save sa AsyncStorage,
// at nagbibigay ng data/functions sa lahat ng screens gamit ang useExpenses().
import React, { createContext, useState, useEffect, useContext } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEFAULT_CATEGORIES } from '../constants/categories';

const ExpenseContext = createContext();

const STORAGE_KEYS = {
  CATEGORIES: '@expense_tracker_categories_v1',
  EXPENSES: '@expense_tracker_expenses_v1',
  DELETED: '@expense_tracker_deleted_v1',
  OVERALL_BUDGET: '@expense_tracker_overall_budget_v1',
};

const TIPID_TIPS_URL =
  'https://raw.githubusercontent.com/she0425/tipidTips/refs/heads/main/tipid_tips_clean.json';

export const ExpenseProvider = ({ children }) => {
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [expenses, setExpenses] = useState([]);
  const [deletedItems, setDeletedItems] = useState([]);
  const [overallBudget, setOverallBudget] = useState(0);
  const [isStorageLoaded, setIsStorageLoaded] = useState(false);

  const [isLoadingTip, setIsLoadingTip] = useState(false);
  const [tipError, setTipError] = useState(null);
  const [financialTip, setFinancialTip] = useState(null);

  useEffect(() => {
    const loadPersistedState = async () => {
      try {
        const [
          savedCategories,
          savedExpenses,
          savedDeleted,
          savedBudget,
        ] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.CATEGORIES),
          AsyncStorage.getItem(STORAGE_KEYS.EXPENSES),
          AsyncStorage.getItem(STORAGE_KEYS.DELETED),
          AsyncStorage.getItem(STORAGE_KEYS.OVERALL_BUDGET),
        ]);

        if (savedCategories !== null) setCategories(JSON.parse(savedCategories));
        if (savedExpenses !== null) setExpenses(JSON.parse(savedExpenses));
        if (savedDeleted !== null) setDeletedItems(JSON.parse(savedDeleted));
        if (savedBudget !== null) setOverallBudget(JSON.parse(savedBudget));
      } catch (err) {
        console.log('Error loading data from AsyncStorage:', err);
      } finally {
        setIsStorageLoaded(true);
      }
    };

    loadPersistedState();
  }, []);

  useEffect(() => {
    if (!isStorageLoaded) return;
    AsyncStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories)).catch(
      (err) => console.log('Error saving categories:', err)
    );
  }, [categories, isStorageLoaded]);

  useEffect(() => {
    if (!isStorageLoaded) return;
    AsyncStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses)).catch(
      (err) => console.log('Error saving expenses:', err)
    );
  }, [expenses, isStorageLoaded]);

  useEffect(() => {
    if (!isStorageLoaded) return;
    AsyncStorage.setItem(STORAGE_KEYS.DELETED, JSON.stringify(deletedItems)).catch(
      (err) => console.log('Error saving deleted items:', err)
    );
  }, [deletedItems, isStorageLoaded]);

  useEffect(() => {
    if (!isStorageLoaded) return;
    AsyncStorage.setItem(
      STORAGE_KEYS.OVERALL_BUDGET,
      JSON.stringify(overallBudget)
    ).catch((err) => console.log('Error saving overall budget:', err));
  }, [overallBudget, isStorageLoaded]);

  // Kumukuha ng random na tipid tip mula sa online JSON array sa GitHub
  const fetchFinancialTip = async () => {
    setIsLoadingTip(true);
    setTipError(null);

    try {
      const response = await fetch(TIPID_TIPS_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch daily budget tip.');
      }
      const tipsList = await response.json();
      if (!Array.isArray(tipsList) || tipsList.length === 0) {
        throw new Error('No tipid tips found in JSON.');
      }
      const randomTip = tipsList[Math.floor(Math.random() * tipsList.length)];
      setFinancialTip({
        id: randomTip.id,
        tip: randomTip.tip,
        author: randomTip.author,
      });
    } catch (err) {
      setTipError('Unable to load daily financial tip. Please check your internet connection.');
    } finally {
      setIsLoadingTip(false);
    }
  };

  useEffect(() => {
    fetchFinancialTip();
  }, []);

  const grandTotal = expenses.reduce((sum, item) => sum + item.amount, 0);

  const handleUpdateOverallBudget = (newBudget) => {
    setOverallBudget(newBudget);
  };

  const handleAddCategory = (newCat) => {
    setCategories((prev) => [...prev, newCat]);
  };

  const handleDeleteCategory = (catId, catName) => {
    const originalIndex = categories.findIndex((cat) => cat.id === catId);
    const categoryToDelete = categories[originalIndex];

    const relatedExpenses = expenses
      .map((item, idx) => ({ ...item, originalIdx: idx }))
      .filter((item) => item.category.toLowerCase() === catName.toLowerCase());

    if (categoryToDelete) {
      setDeletedItems((prev) => [
        {
          id: Date.now().toString(),
          type: 'CATEGORY',
          category: categoryToDelete,
          originalIndex,
          expenses: relatedExpenses,
          deletedAt: new Date().toLocaleDateString(),
        },
        ...prev,
      ]);
    }

    setCategories((prev) => prev.filter((cat) => cat.id !== catId));
    setExpenses((prev) =>
      prev.filter((item) => item.category.toLowerCase() !== catName.toLowerCase())
    );
  };

  const handleAddExpense = (newExpense) => {
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const handleEditExpense = (updatedExpense) => {
    setExpenses((prev) =>
      prev.map((item) => (item.id === updatedExpense.id ? updatedExpense : item))
    );
  };

  const handleDeleteExpense = (expenseId) => {
    const originalIndex = expenses.findIndex((item) => item.id === expenseId);
    const expenseToDelete = expenses[originalIndex];

    if (expenseToDelete) {
      setDeletedItems((prev) => [
        {
          id: Date.now().toString(),
          type: 'EXPENSE',
          expense: expenseToDelete,
          originalIndex,
          deletedAt: new Date().toLocaleDateString(),
        },
        ...prev,
      ]);
    }

    setExpenses((prev) => prev.filter((item) => item.id !== expenseId));
  };

  const handleRestoreItem = (deletedItemId) => {
    const itemToRestore = deletedItems.find((item) => item.id === deletedItemId);
    if (!itemToRestore) return;

    if (itemToRestore.type === 'CATEGORY') {
      const existingIds = new Set(expenses.map((e) => e.id));
      const newExpensesToAdd = (itemToRestore.expenses || []).filter(
        (exp) => !existingIds.has(exp.id)
      );
      const restoredExpensesTotal = newExpensesToAdd.reduce(
        (sum, exp) => sum + exp.amount,
        0
      );

      if (overallBudget > 0 && grandTotal + restoredExpensesTotal > overallBudget) {
        const availableBudget = Math.max(0, overallBudget - grandTotal);
        Alert.alert(
          'Exceeds Budget',
          `Restoring "${itemToRestore.category.name}" (₱${restoredExpensesTotal.toFixed(2)}) exceeds your overall budget of ₱${overallBudget.toFixed(2)}. Available budget: ₱${availableBudget.toFixed(2)}.`,
          [{ text: 'OK' }]
        );
        return;
      }

      setCategories((prev) => {
        if (prev.some((cat) => cat.id === itemToRestore.category.id)) return prev;
        const next = [...prev];
        const idx =
          itemToRestore.originalIndex >= 0 && itemToRestore.originalIndex <= next.length
            ? itemToRestore.originalIndex
            : next.length;
        next.splice(idx, 0, itemToRestore.category);
        return next;
      });

      if (newExpensesToAdd.length) {
        setExpenses((prev) => {
          const next = [...prev];
          const sorted = [...newExpensesToAdd].sort(
            (a, b) => (a.originalIdx ?? 0) - (b.originalIdx ?? 0)
          );
          sorted.forEach((exp) => {
            const { originalIdx, ...cleanExp } = exp;
            if (!next.some((existing) => existing.id === cleanExp.id)) {
              const insertAt =
                typeof originalIdx === 'number' && originalIdx >= 0 && originalIdx <= next.length
                  ? originalIdx
                  : 0;
              next.splice(insertAt, 0, cleanExp);
            }
          });
          return next;
        });
      }
    } else if (itemToRestore.type === 'EXPENSE') {
      const alreadyExists = expenses.some((item) => item.id === itemToRestore.expense.id);
      const addedAmount = alreadyExists ? 0 : itemToRestore.expense.amount;

      if (overallBudget > 0 && grandTotal + addedAmount > overallBudget) {
        const availableBudget = Math.max(0, overallBudget - grandTotal);
        Alert.alert(
          'Exceeds Budget',
          `Restoring "${itemToRestore.expense.title}" (₱${itemToRestore.expense.amount.toFixed(2)}) exceeds your overall budget of ₱${overallBudget.toFixed(2)}. Available budget: ₱${availableBudget.toFixed(2)}.`,
          [{ text: 'OK' }]
        );
        return;
      }

      const parentCatName = itemToRestore.expense.category;
      setCategories((prev) => {
        const exists = prev.some(
          (cat) => cat.name.toLowerCase() === parentCatName.toLowerCase()
        );
        if (exists) return prev;
        return [
          ...prev,
          {
            id: Date.now().toString(),
            name: parentCatName,
            color: '#55E6C1',
          },
        ];
      });

      setExpenses((prev) => {
        if (prev.some((item) => item.id === itemToRestore.expense.id)) return prev;
        const next = [...prev];
        const idx =
          itemToRestore.originalIndex >= 0 && itemToRestore.originalIndex <= next.length
            ? itemToRestore.originalIndex
            : 0;
        next.splice(idx, 0, itemToRestore.expense);
        return next;
      });
    }

    setDeletedItems((prev) => prev.filter((item) => item.id !== deletedItemId));
  };

  const handlePermanentDelete = (deletedItemId) => {
    setDeletedItems((prev) => prev.filter((item) => item.id !== deletedItemId));
  };

  return (
    <ExpenseContext.Provider
      value={{
        categories,
        expenses,
        deletedItems,
        overallBudget,
        grandTotal,
        isStorageLoaded,
        isLoadingTip,
        tipError,
        financialTip,
        fetchFinancialTip,
        handleUpdateOverallBudget,
        handleAddCategory,
        handleDeleteCategory,
        handleAddExpense,
        handleEditExpense,
        handleDeleteExpense,
        handleRestoreItem,
        handlePermanentDelete,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => useContext(ExpenseContext);