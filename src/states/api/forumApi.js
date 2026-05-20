const API_BASE_URL = 'https://forum-api.dicoding.dev/v1';

let accessToken = '';

export const setAccessToken = (token) => {
  accessToken = token;
};

const buildHeaders = (authRequired = true) => {
  const headers = { 'Content-Type': 'application/json' };

  if (authRequired && accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  return headers;
};

const handleResponse = async (response) => {
  const payload = await response.json().catch(() => ({ status: 'fail', message: 'Invalid server response' }));

  if (!response.ok || payload.status !== 'success') {
    const message = payload?.message || 'Request failed';
    throw new Error(message);
  }

  return payload.data;
};

const request = async (endpoint, { method = 'GET', body, auth = true } = {}) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers: buildHeaders(auth),
    body: body ? JSON.stringify(body) : undefined,
  });

  return handleResponse(response);
};

export const registerAccount = async ({ name, email, password }) => {
  return request('/register', {
    method: 'POST',
    body: { name, email, password },
    auth: false,
  });
};

export const loginAccount = async ({ email, password }) => {
  return request('/login', {
    method: 'POST',
    body: { email, password },
    auth: false,
  });
};

export const fetchOwnProfile = async () => {
  return request('/users/me');
};

export const fetchThreads = async () => {
  return request('/threads');
};

export const fetchThreadDetail = async (threadId) => {
  return request(`/threads/${threadId}`);
};

export const fetchUsers = async () => {
  return request('/users');
};

export const createThread = async ({ title, body, category }) => {
  return request('/threads', {
    method: 'POST',
    body: { title, body, category },
  });
};

export const createComment = async ({ threadId, content }) => {
  return request(`/threads/${threadId}/comments`, {
    method: 'POST',
    body: { content },
  });
};

const votePath = (direction) => {
  if (direction === 'up') return 'up-vote';
  if (direction === 'down') return 'down-vote';
  return 'neutral-vote';
};

export const voteOnThread = async ({ threadId, direction }) => {
  return request(`/threads/${threadId}/${votePath(direction)}`, {
    method: 'POST',
  });
};

export const voteOnComment = async ({ threadId, commentId, direction }) => {
  return request(`/threads/${threadId}/comments/${commentId}/${votePath(direction)}`, {
    method: 'POST',
  });
};
