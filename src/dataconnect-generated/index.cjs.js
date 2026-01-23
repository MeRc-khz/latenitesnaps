const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'latenitesnaps',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const createNewHabitRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNewHabit', inputVars);
}
createNewHabitRef.operationName = 'CreateNewHabit';
exports.createNewHabitRef = createNewHabitRef;

exports.createNewHabit = function createNewHabit(dcOrVars, vars) {
  return executeMutation(createNewHabitRef(dcOrVars, vars));
};

const getMyHabitsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetMyHabits');
}
getMyHabitsRef.operationName = 'GetMyHabits';
exports.getMyHabitsRef = getMyHabitsRef;

exports.getMyHabits = function getMyHabits(dc) {
  return executeQuery(getMyHabitsRef(dc));
};

const updateHabitEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateHabitEntry', inputVars);
}
updateHabitEntryRef.operationName = 'UpdateHabitEntry';
exports.updateHabitEntryRef = updateHabitEntryRef;

exports.updateHabitEntry = function updateHabitEntry(dcOrVars, vars) {
  return executeMutation(updateHabitEntryRef(dcOrVars, vars));
};

const listSuggestedHabitsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListSuggestedHabits');
}
listSuggestedHabitsRef.operationName = 'ListSuggestedHabits';
exports.listSuggestedHabitsRef = listSuggestedHabitsRef;

exports.listSuggestedHabits = function listSuggestedHabits(dc) {
  return executeQuery(listSuggestedHabitsRef(dc));
};
