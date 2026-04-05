import axios from 'src/utils/axios';

// Forms CRUD
export async function getForms() {
  const res = await axios.get('/forms');
  return res.data?.data ?? res.data;
}

export async function getForm(id) {
  const res = await axios.get(`/forms/${id}`);
  return res.data?.data ?? res.data;
}

export async function createForm(data) {
  const res = await axios.post('/forms', data);
  return res.data?.data ?? res.data;
}

export async function updateForm(id, data) {
  const res = await axios.put(`/forms/${id}`, data);
  return res.data?.data ?? res.data;
}

export async function deleteForm(id) {
  const res = await axios.delete(`/forms/${id}`);
  return res.data;
}

// Questions
export async function addQuestion(formId, data) {
  const res = await axios.post(`/forms/${formId}/questions`, data);
  return res.data?.data ?? res.data;
}

export async function updateQuestion(id, data) {
  const res = await axios.put(`/questions/${id}`, data);
  return res.data?.data ?? res.data;
}

export async function deleteQuestion(id) {
  const res = await axios.delete(`/questions/${id}`);
  return res.data;
}

export async function reorderQuestions(formId, questionIds) {
  const res = await axios.put(`/forms/${formId}/questions/reorder`, {
    question_ids: questionIds,
  });
  return res.data;
}

// Responses
export async function submitResponse(formId, data) {
  const res = await axios.post(`/forms/${formId}/responses`, data);
  return res.data?.data ?? res.data;
}

export async function getResponses(formId) {
  const res = await axios.get(`/forms/${formId}/responses`);
  return res.data?.data ?? res.data;
}
