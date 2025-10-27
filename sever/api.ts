import axios from 'axios';

export const getWeatherApi = (city: string) => {
  return `https://wttr.in/${city}?format=j1`;
};

export const getStudentsApi = () => {
  return axios.get('https://jsonplaceholder.typicode.com/users');
};

export const getStudentByIdApi = (id: string) => {
  return axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
};

export const getNewsApi = () => {
    return axios.get('https://api.spaceflightnewsapi.net/v4/articles?limit=10');
}