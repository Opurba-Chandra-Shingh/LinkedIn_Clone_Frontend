import { createContext } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const authDataContext = createContext();

const AuthContext = ({children}) => {
    const serverUrl = 'http://localhost:8000';
    const authData ={
        serverUrl
    }
    return (
        <authDataContext.Provider value={authData}>
            {children} 
        </authDataContext.Provider>
        
    );
};

export default AuthContext;