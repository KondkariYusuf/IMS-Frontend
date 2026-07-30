import apiClient from './apiClient';

function unwrap(response) {
    return response?.data?.data ?? response?.data ?? response;
}

export async function getQuizzes() {
    const response = await apiClient.get('/quizzes');
    return unwrap(response);
}

export async function createQuiz(payload) {
    const response = await apiClient.post('/quizzes', payload);
    return unwrap(response);
}

export async function getQuizById(quizId) {
    const response = await apiClient.get(`/quizzes/${quizId}`);
    return unwrap(response);
}

export async function updateQuiz(quizId, payload) {
    const response = await apiClient.put(
        `/quizzes/${quizId}`,
        payload
    );

    return unwrap(response);
}

export async function deleteQuiz(quizId) {
    const response = await apiClient.delete(
        `/quizzes/${quizId}`
    );

    return unwrap(response);
}

export async function getQuizResults(quizId) {
    const response = await apiClient.get(
        `/quizzes/results/${quizId}`
    );

    return unwrap(response);
}