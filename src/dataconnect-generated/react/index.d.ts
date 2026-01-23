import { CreateNewHabitData, CreateNewHabitVariables, GetMyHabitsData, UpdateHabitEntryData, UpdateHabitEntryVariables, ListSuggestedHabitsData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateNewHabit(options?: useDataConnectMutationOptions<CreateNewHabitData, FirebaseError, CreateNewHabitVariables>): UseDataConnectMutationResult<CreateNewHabitData, CreateNewHabitVariables>;
export function useCreateNewHabit(dc: DataConnect, options?: useDataConnectMutationOptions<CreateNewHabitData, FirebaseError, CreateNewHabitVariables>): UseDataConnectMutationResult<CreateNewHabitData, CreateNewHabitVariables>;

export function useGetMyHabits(options?: useDataConnectQueryOptions<GetMyHabitsData>): UseDataConnectQueryResult<GetMyHabitsData, undefined>;
export function useGetMyHabits(dc: DataConnect, options?: useDataConnectQueryOptions<GetMyHabitsData>): UseDataConnectQueryResult<GetMyHabitsData, undefined>;

export function useUpdateHabitEntry(options?: useDataConnectMutationOptions<UpdateHabitEntryData, FirebaseError, UpdateHabitEntryVariables>): UseDataConnectMutationResult<UpdateHabitEntryData, UpdateHabitEntryVariables>;
export function useUpdateHabitEntry(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateHabitEntryData, FirebaseError, UpdateHabitEntryVariables>): UseDataConnectMutationResult<UpdateHabitEntryData, UpdateHabitEntryVariables>;

export function useListSuggestedHabits(options?: useDataConnectQueryOptions<ListSuggestedHabitsData>): UseDataConnectQueryResult<ListSuggestedHabitsData, undefined>;
export function useListSuggestedHabits(dc: DataConnect, options?: useDataConnectQueryOptions<ListSuggestedHabitsData>): UseDataConnectQueryResult<ListSuggestedHabitsData, undefined>;
