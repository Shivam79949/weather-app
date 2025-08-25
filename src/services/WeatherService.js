import axios from "axios";
const apiKey= "b4ebd254f9854db3b5a54350252108"
const baseUrl = "https://api.weatherapi.com/v1/";
// export const getWeather = (city) => {
  export const getWeather = async(city) => {
 const completeUrl = `${baseUrl}/current.json?key=${apiKey}&q=${city}`;
  // return fetch(completeUrl);
  // // return fetch(completeUrl);
  // const response = await fetch(completeUrl);
  // const data = await response.json();
  // return data;

  const response = await axios.get(completeUrl);
  return response.data;
};