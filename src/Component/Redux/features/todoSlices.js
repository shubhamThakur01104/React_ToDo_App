import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
    toDos: {}
}
const toDoSlicers = createSlice({
    name: 'ToDo',
    initialState,
    reducers: {
        addToDo: (state, action) => {
            const { text, date } = action.payload;

            if (text.trim().length === 0) return;


            const todo = {
                id: nanoid(),
                text
            };

            // if tasks for this date already exist, push, else create array
            if (state.toDos[date]) {
                state.toDos[date].push(todo);
            } else {
                state.toDos[date] = [todo];
            }
        },
        removeToDo: (state, action) => {
            const { id, date } = action.payload;
            if (state.toDos[date]) {
                state.toDos[date] = state.toDos[date].filter((todo) => todo.id !== id);
            }
        }

    }
})

export const { addToDo, removeToDo } = toDoSlicers.actions
export default toDoSlicers.reducer