import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser, setError } from "../context/authSlice.js";
import { getMe, login, register } from "../service/auth.api.js";

/**
 * Custom hook encapsulating authentication workflows and Redux auth state.
 */
export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.auth);

  const clearError = () => {
    dispatch(setError(null));
  };

  const handleRegister = async ({ name, email, password }) => {
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const data = await register({ name, email, password });
      dispatch(setUser(data.user));
      return data.user;
    } catch (err) {
      const message =
        err.response?.data?.message || "Registration failed. Please try again.";
      dispatch(setError(message));
      return null;
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleLogin = async ({ email, password }) => {
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const data = await login({ email, password });
      dispatch(setUser(data.user));
      return data.user;
    } catch (err) {
      const message =
        err.response?.data?.message || "Login failed. Please check your credentials.";
      dispatch(setError(message));
      return null;
    } finally {
      dispatch(setLoading(false));
    }
  };

  const getMeHandler = async () => {
    dispatch(setLoading(true));
    try {
      const data = await getMe();
      dispatch(setUser(data.user));
      return data.user;
    } catch {
      return null;
    } finally {
      dispatch(setLoading(false));
    }
  };

  return {
    user,
    loading,
    error,
    clearError,
    handleRegister,
    handleLogin,
    getMeHandler,
  };
};
