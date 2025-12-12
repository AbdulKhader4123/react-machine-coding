
interface RandomUserResponse {
  results: Array<{
    name: { first: string; last: string };
    email: string;
    gender: 'male' | 'female';
    picture: { thumbnail: string };
  }>;
}

const API_URL = "https://randomuser.me/api/?results=200";
export const fetchUsersService = async({signal}: {signal: AbortSignal}) => {
 const response = await fetch(API_URL, { signal });
 const data: RandomUserResponse = await response.json();
  
  return data.results.map((userData) => ({
    name: `${userData.name.first} ${userData.name.last}`,
    email: userData.email,
    gender: userData.gender,
    avatar: userData.picture.thumbnail,
  }));
}