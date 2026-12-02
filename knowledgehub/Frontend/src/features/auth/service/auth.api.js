import axios from "axios";
const api = axios.create({
   baseURL: "http://localhost:3000/api/auth",
  withCredentials: true,
});
export  const register = async ({ name, email, password }) => {
  const response = await api.post("/register", {
    name,
    email,
    password,
  });
  return response.data;
};

 export const login=async ({email,password})=>{
    const response= await api.post("/login",{
        email,password
    })
    return response.data
 }

 export const getMe=async()=>{
    const response=await api.get("/getMe")
    return response.data
 }

 
  export const logOut=async()=>{
    const response=await api.get("/logOut")
    return response.data
 }