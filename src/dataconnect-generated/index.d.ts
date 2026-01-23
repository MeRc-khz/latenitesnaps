import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateNewHabitData {
  habit_insert: Habit_Key;
}

export interface CreateNewHabitVariables {
  name: string;
  frequency: string;
  description?: string | null;
  goal?: string | null;
  reminderTime?: string | null;
}

export interface GetMyHabitsData {
  habits: ({
    id: UUIDString;
    name: string;
    frequency: string;
    description?: string | null;
    goal?: string | null;
    reminderTime?: string | null;
    createdAt: TimestampString;
  } & Habit_Key)[];
}

export interface HabitCategory_Key {
  id: UUIDString;
  __typename?: 'HabitCategory_Key';
}

export interface HabitEntry_Key {
  id: UUIDString;
  __typename?: 'HabitEntry_Key';
}

export interface Habit_Key {
  id: UUIDString;
  __typename?: 'Habit_Key';
}

export interface ListSuggestedHabitsData {
  suggestedHabits: ({
    id: UUIDString;
    name: string;
    description?: string | null;
    frequency: string;
    category?: {
      name: string;
      description?: string | null;
    };
  } & SuggestedHabit_Key)[];
}

export interface SuggestedHabit_Key {
  id: UUIDString;
  __typename?: 'SuggestedHabit_Key';
}

export interface UpdateHabitEntryData {
  habitEntry_upsert: HabitEntry_Key;
}

export interface UpdateHabitEntryVariables {
  id: UUIDString;
  date: DateString;
  isCompleted: boolean;
  notes?: string | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateNewHabitRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNewHabitVariables): MutationRef<CreateNewHabitData, CreateNewHabitVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateNewHabitVariables): MutationRef<CreateNewHabitData, CreateNewHabitVariables>;
  operationName: string;
}
export const createNewHabitRef: CreateNewHabitRef;

export function createNewHabit(vars: CreateNewHabitVariables): MutationPromise<CreateNewHabitData, CreateNewHabitVariables>;
export function createNewHabit(dc: DataConnect, vars: CreateNewHabitVariables): MutationPromise<CreateNewHabitData, CreateNewHabitVariables>;

interface GetMyHabitsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMyHabitsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetMyHabitsData, undefined>;
  operationName: string;
}
export const getMyHabitsRef: GetMyHabitsRef;

export function getMyHabits(): QueryPromise<GetMyHabitsData, undefined>;
export function getMyHabits(dc: DataConnect): QueryPromise<GetMyHabitsData, undefined>;

interface UpdateHabitEntryRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateHabitEntryVariables): MutationRef<UpdateHabitEntryData, UpdateHabitEntryVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateHabitEntryVariables): MutationRef<UpdateHabitEntryData, UpdateHabitEntryVariables>;
  operationName: string;
}
export const updateHabitEntryRef: UpdateHabitEntryRef;

export function updateHabitEntry(vars: UpdateHabitEntryVariables): MutationPromise<UpdateHabitEntryData, UpdateHabitEntryVariables>;
export function updateHabitEntry(dc: DataConnect, vars: UpdateHabitEntryVariables): MutationPromise<UpdateHabitEntryData, UpdateHabitEntryVariables>;

interface ListSuggestedHabitsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListSuggestedHabitsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListSuggestedHabitsData, undefined>;
  operationName: string;
}
export const listSuggestedHabitsRef: ListSuggestedHabitsRef;

export function listSuggestedHabits(): QueryPromise<ListSuggestedHabitsData, undefined>;
export function listSuggestedHabits(dc: DataConnect): QueryPromise<ListSuggestedHabitsData, undefined>;

