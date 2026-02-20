import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
        baseUrl: BASE_URL,
        credentials: 'include', // Send HTTP-only cookies
    }),
    tagTypes: ['User', 'Workouts', 'WorkoutLogs', 'Diet', 'FoodLogs', 'Progress'],
    endpoints: (builder) => ({
        // Auth
        register: builder.mutation({ query: (body) => ({ url: '/auth/register', method: 'POST', body }) }),
        login: builder.mutation({ query: (body) => ({ url: '/auth/login', method: 'POST', body }) }),
        logout: builder.mutation({ query: () => ({ url: '/auth/logout', method: 'POST' }) }),

        // User
        getMe: builder.query({ query: () => '/users/me', providesTags: ['User'] }),
        updateMe: builder.mutation({ query: (body) => ({ url: '/users/me', method: 'PATCH', body }), invalidatesTags: ['User'] }),
        toggleSaved: builder.mutation({ query: (body) => ({ url: '/users/me/saved', method: 'PATCH', body }), invalidatesTags: ['User'] }),

        // Workouts
        getWorkouts: builder.query({ query: (params) => ({ url: '/workouts', params }), providesTags: ['Workouts'] }),
        getWorkout: builder.query({ query: (id) => `/workouts/${id}` }),
        logWorkout: builder.mutation({ query: (body) => ({ url: '/workouts/log', method: 'POST', body }), invalidatesTags: ['WorkoutLogs', 'Progress'] }),
        getWorkoutLogs: builder.query({ query: () => '/workouts/logs', providesTags: ['WorkoutLogs'] }),

        // Diet
        generateDiet: builder.mutation({ query: (body) => ({ url: '/diet/generate', method: 'POST', body }), invalidatesTags: ['Diet'] }),
        getDiet: builder.query({ query: () => '/diet', providesTags: ['Diet'] }),
        swapMeal: builder.mutation({ query: (body) => ({ url: '/diet/swap', method: 'PATCH', body }), invalidatesTags: ['Diet'] }),
        logFood: builder.mutation({ query: (body) => ({ url: '/diet/log', method: 'POST', body }), invalidatesTags: ['FoodLogs'] }),
        getFoodLogs: builder.query({ query: (params) => ({ url: '/diet/log', params }), providesTags: ['FoodLogs'] }),

        // Progress
        getProgress: builder.query({ query: (params) => ({ url: '/progress', params }), providesTags: ['Progress'] }),
        addProgress: builder.mutation({ query: (body) => ({ url: '/progress', method: 'POST', body }), invalidatesTags: ['Progress'] }),
    }),
});

export const {
    useRegisterMutation, useLoginMutation, useLogoutMutation,
    useGetMeQuery, useUpdateMeMutation, useToggleSavedMutation,
    useGetWorkoutsQuery, useGetWorkoutQuery, useLogWorkoutMutation, useGetWorkoutLogsQuery,
    useGenerateDietMutation, useGetDietQuery, useSwapMealMutation, useLogFoodMutation, useGetFoodLogsQuery,
    useGetProgressQuery, useAddProgressMutation,
} = apiSlice;
