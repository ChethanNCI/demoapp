// Remove the hardcoded IP and Port
const BASE_URL = "/api"; 

export const getProjects = async () => {
  const res = await fetch(`${BASE_URL}/projects/`);
  return res.json();
};

export const getExperience = async () => {
  const res = await fetch(`${BASE_URL}/experience/`);
  return res.json();
};

export const sendContact = async (data) => {
  const res = await fetch(`${BASE_URL}/contact/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getEducation = async () => {
  const res = await fetch(`${BASE_URL}/education/`);
  return res.json();
};

export const getSkills = async () => {
  const res = await fetch(`${BASE_URL}/skills/`);
  return res.json();
};