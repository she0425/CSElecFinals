// styles/globalStyles.js
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  // Global & Container Styles
  container: {
    flex: 1,
    backgroundColor: '#f5f5f7',
    padding: 20,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#888',
  },

  // Card Components (General & Expense Items)
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  expenseCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  expenseInfo: {
    flex: 1,
    paddingRight: 10,
    justifyContent: 'center',
  },
  expenseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  expenseDate: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  expenseAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E74C3C',
  },

  // Amount Directly Beside Edit & Delete Buttons (Left Side)
  expenseRightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 10,
  },
  besideAmountText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E74C3C',
    marginTop: 0,
  },

  // Action Buttons (Shared between CategoryExpensesScreen and RecentlyDeletedScreen)
  actions: {
    flexDirection: 'column',
    gap: 8,
  },
  restoreBtn: {
    backgroundColor: '#E8F8F5',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  restoreBtnText: {
    color: '#27AE60',
    fontWeight: 'bold',
    fontSize: 12,
  },
  deleteBtn: {
    backgroundColor: '#FDEDEC',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  deleteBtnText: {
    color: '#C0392B',
    fontWeight: 'bold',
    fontSize: 12,
  },

  // HomeScreen - Overall Total Spent & Budget Under It
  grandTotalCard: {
    backgroundColor: '#4A90E2',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  grandTotalLabel: {
    color: '#fff',
    fontSize: 16,
    opacity: 0.85,
  },
  grandTotalAmount: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 5,
  },
  overallBudgetRow: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.3)',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  budgetBadgeContainer: {
    alignItems: 'flex-start',
  },
  overallBudgetText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  overallRemainingText: {
    color: '#fff',
    fontSize: 12,
    opacity: 0.92,
    marginTop: 2,
  },
  overallBudgetBtnGroup: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  overallEditBudgetBtn: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  overallEditBudgetBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  overallClearBudgetBtn: {
    backgroundColor: 'rgba(231, 76, 60, 0.85)',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  overallClearBudgetBtnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },

  // HomeScreen - Category Folders
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  addCategoryBtn: {
    backgroundColor: '#2ECC71',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  addCategoryBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  folderCard: {
    backgroundColor: '#fff',
    width: '48%',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderLeftWidth: 5,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  folderName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  folderTotal: {
    fontSize: 13,
    color: '#666',
    fontWeight: '600',
  },

  // CategoryExpensesScreen - Header Card & Actions
  headerCard: {
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerTotal: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginVertical: 2,
  },
  headerSubtext: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.85)',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  addExpenseBtn: {
    backgroundColor: '#4A90E2',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  addExpenseBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  deleteFolderBtn: {
    backgroundColor: '#FF7675',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteFolderBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    color: '#888',
    fontSize: 15,
  },

  // Form Controls & Inputs
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    marginBottom: 16,
  },
  btnRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
    gap: 10,
  },
  cancelBtn: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  cancelBtnText: {
    color: '#666',
    fontWeight: 'bold',
  },
  saveBtn: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#2ECC71',
  },
  saveBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  // Modal Component Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: '#fff',
    width: '100%',
    borderRadius: 12,
    padding: 20,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    marginBottom: 5,
  },
  colorPickerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  colorCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  selectedColorCircle: {
    borderWidth: 3,
    borderColor: '#333',
  },
  modalActionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },

  // Recently Deleted Screen Styles
  deletedFolderCard: {
    borderLeftColor: '#E74C3C',
    backgroundColor: '#FDEDEC',
    width: '100%',
    marginTop: 10,
  },
  deletedFolderSubtext: {
    color: '#C0392B',
    fontSize: 13,
    fontWeight: '600',
  },
  info: {
    flex: 1,
    paddingRight: 10,
  },
  typeBadge: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#888',
    marginBottom: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  subtext: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  expenseDetailsContainer: {
    marginTop: 6,
    backgroundColor: '#f9f9f9',
    padding: 8,
    borderRadius: 6,
  },
  subHeader: {
    fontSize: 11,
    fontWeight: '700',
    color: '#666',
    marginBottom: 2,
  },
  expenseDetailItem: {
    fontSize: 12,
    color: '#444',
    marginTop: 2,
  },
  noExpensesText: {
    fontSize: 11,
    color: '#aaa',
    fontStyle: 'italic',
  },

  // Insights & Async Feedback Box
  feedbackBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  feedbackErrorText: {
    color: '#C0392B',
    fontWeight: 'bold',
    fontSize: 13,
  },
  refreshBtn: {
    backgroundColor: '#4A90E2',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  refreshBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
});

export default styles;