import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'latenitesnaps',
  location: 'us-east4'
};

export const createNewHabitRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNewHabit', inputVars);
}
createNewHabitRef.operationName = 'CreateNewHabit';

export function createNewHabit(dcOrVars, vars) {
  return executeMutation(createNewHabitRef(dcOrVars, vars));
}

export const getMyHabitsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetMyHabits');
}
getMyHabitsRef.operationName = 'GetMyHabits';

export function getMyHabits(dc) {
  return executeQuery(getMyHabitsRef(dc));
}

export const updateHabitEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateHabitEntry', inputVars);
}
updateHabitEntryRef.operationName = 'UpdateHabitEntry';

export function updateHabitEntry(dcOrVars, vars) {
  return executeMutation(updateHabitEntryRef(dcOrVars, vars));
}

export const listSuggestedHabitsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListSuggestedHabits');
}
listSuggestedHabitsRef.operationName = 'ListSuggestedHabits';

export function listSuggestedHabits(dc) {
  return executeQuery(listSuggestedHabitsRef(dc));
}

