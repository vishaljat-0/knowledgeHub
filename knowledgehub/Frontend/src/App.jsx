import { useSelector } from "react-redux";
import AppRouter from "./routes/AppRouter";
import { useEffect } from "react";
import { useAuth } from "./features/auth/hooks/useAuth";

function App() {
  const { getMeHandler } = useAuth();
  const loading = useSelector((state) => state.auth.loading);
  useEffect(() => {
    getMeHandler();
  },[]);
  if (loading) {
    return <h1>Loading...</h1>;
  }
  return <AppRouter />;
}

export default App;
