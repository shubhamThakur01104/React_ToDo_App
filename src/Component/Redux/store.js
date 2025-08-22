import { configureStore } from '@reduxjs/toolkit'
import toDoReducer from './features/todoSlices'
import calenderReducer from './features/calenderSlices'

export const store = configureStore({
    reducer:{
        ToDo : toDoReducer,
        Calender : calenderReducer
    }
})