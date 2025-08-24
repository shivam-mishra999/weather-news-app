import axios from 'axios';
import { NEWS_API_KEY } from '@env';

const headlinesEndpoint = (params) => {
  let url = `https://newsapi.org/v2/top-headlines?country=${params.country}&apiKey=${NEWS_API_KEY}`;
  if (params.category) {
    url += `&category=${params.category}`;
  }
  return url;
};

const apiCall = async (endpoint) => {
  const options = {
    method: "GET",
    url: endpoint,
  };

  try {
    const response = await axios.request(options);
    return response.data;
  } catch (error) {
    console.log("news api error: ", error);
    return null;
  }
};

export const fetchTopHeadlines = (params) => {
  return apiCall(headlinesEndpoint(params));
};
