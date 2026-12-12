import {setUser,setLoading,setError} from "../state/auth.slice.js";
import {register,login,getMe} from "../service/auth.api.js";    
import {useDispatch ,useSelector} from "react-redux";

const useAuth = ()=>{
    const dispatch = useDispatch();

    const {user, loading, error} = useSelector((state) => state.auth);  

    const handleRegister = async (userData) => {
        dispatch(setLoading(true));
        try {
            const data = await register(userData);
            dispatch(setUser(data));
        } catch (err) {
            dispatch(setError(err.message));
        } finally {
            dispatch(setLoading(false));
        }
    };

    const handleLogin = async (userData) => {
        dispatch(setLoading(true));
        try {
            const data = await login(userData);
            dispatch(setUser(data));
        } catch (err) {
            dispatch(setError(err.message));
        } finally {
            dispatch(setLoading(false));
        }
    };

    const handleGetMe = async () => {
        dispatch(setLoading(true));
        try {
            const data = await getMe();
            dispatch(setUser(data));
        } catch (err) {
            dispatch(setError(err.message));
        } finally {
            dispatch(setLoading(false));
        }
    };

    return { user, loading, error, handleRegister, handleLogin, handleGetMe };
};      

export default useAuth;

