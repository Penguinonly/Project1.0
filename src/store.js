import { configureStore, createSlice } from "@reduxjs/toolkit"

const audioSlice = createSlice({
  name: "audio",
  initialState: {
    room: "Studio A",
    muted: false,
    presets: ["Focus", "Chill", "Podcast"],
    activePreset: "Focus",
  },
  reducers: {
    setRoom(state, action) {
      state.room = action.payload
    },
    toggleMuted(state) {
      state.muted = !state.muted
    },
    setPreset(state, action) {
      state.activePreset = action.payload
    },
  },
})

export const { setRoom, toggleMuted, setPreset } = audioSlice.actions

export const store = configureStore({
  reducer: {
    audio: audioSlice.reducer,
  },
})
