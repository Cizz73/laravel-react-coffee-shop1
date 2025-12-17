import { createContext, useContext, useState, useEffect } from "react";
const StateContext = createContext({
    user: {},
    token: null,
    setUser: () => {},
    setToken: () => {},
});
export const ContextProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("USER_DATA");
        return saved ? JSON.parse(saved) : {};
    });
    const [token, _setToken] = useState(() => {
        return localStorage.getItem("ACCESS_TOKEN") || null; });
    const setToken = (newToken) => {
        _setToken(newToken);
        if (newToken) {
            localStorage.setItem("ACCESS_TOKEN", newToken);
        } else {
            localStorage.removeItem("ACCESS_TOKEN");
            localStorage.removeItem("USER_DATA");
            setUser({});
        }
    };
    const setUserData = (userData) => {
        setUser(userData);
        localStorage.setItem("USER_DATA", JSON.stringify(userData));
    };
    return (
        <StateContext.Provider value={{
            user,
            token,
            setUser: setUserData,
            setToken,
        }}>
            {children}
        </StateContext.Provider>
    );
};
export const useStateContext = () => useContext(StateContext);