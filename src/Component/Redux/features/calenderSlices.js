import { createSlice } from "@reduxjs/toolkit";

const weekDay = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const month = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

// Start with today's date
const today = new Date();

const getFormattedDate = (date) => ({
  getDate: date.getDate(),
  getMonth: month[date.getMonth()],
  getWeekDay: weekDay[date.getDay()],
  getYear: date.getFullYear()
});

const initialState = {
  date: today,
  value: getFormattedDate(today)
};

const calenderSlice = createSlice({
  name: 'Calender',
  initialState,
  reducers: {
    previousDate: (state) => {
      const newDate = new Date(state.date);
      newDate.setDate(newDate.getDate() - 1);

      state.date = newDate;
      state.value = getFormattedDate(newDate);
    },
    nextDate: (state) => {
      const newDate = new Date(state.date);
      newDate.setDate(newDate.getDate() + 1);

      state.date = newDate;
      state.value = getFormattedDate(newDate);
    }
  }
});

export const { previousDate, nextDate } = calenderSlice.actions;
export default calenderSlice.reducer;
