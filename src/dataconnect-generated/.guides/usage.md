# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.




### React
For each operation, there is a wrapper hook that can be used to call the operation.

Here are all of the hooks that get generated:
```ts
import { useCreateNewHabit, useGetMyHabits, useUpdateHabitEntry, useListSuggestedHabits } from '@dataconnect/generated/react';
// The types of these hooks are available in react/index.d.ts

const { data, isPending, isSuccess, isError, error } = useCreateNewHabit(createNewHabitVars);

const { data, isPending, isSuccess, isError, error } = useGetMyHabits();

const { data, isPending, isSuccess, isError, error } = useUpdateHabitEntry(updateHabitEntryVars);

const { data, isPending, isSuccess, isError, error } = useListSuggestedHabits();

```

Here's an example from a different generated SDK:

```ts
import { useListAllMovies } from '@dataconnect/generated/react';

function MyComponent() {
  const { isLoading, data, error } = useListAllMovies();
  if(isLoading) {
    return <div>Loading...</div>
  }
  if(error) {
    return <div> An Error Occurred: {error} </div>
  }
}

// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MyComponent from './my-component';

function App() {
  const queryClient = new QueryClient();
  return <QueryClientProvider client={queryClient}>
    <MyComponent />
  </QueryClientProvider>
}
```



## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createNewHabit, getMyHabits, updateHabitEntry, listSuggestedHabits } from '@dataconnect/generated';


// Operation CreateNewHabit:  For variables, look at type CreateNewHabitVars in ../index.d.ts
const { data } = await CreateNewHabit(dataConnect, createNewHabitVars);

// Operation GetMyHabits: 
const { data } = await GetMyHabits(dataConnect);

// Operation UpdateHabitEntry:  For variables, look at type UpdateHabitEntryVars in ../index.d.ts
const { data } = await UpdateHabitEntry(dataConnect, updateHabitEntryVars);

// Operation ListSuggestedHabits: 
const { data } = await ListSuggestedHabits(dataConnect);


```