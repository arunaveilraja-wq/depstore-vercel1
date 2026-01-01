import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const [isValid, setIsValid] = useState(null);

  useEffect(() => {
    const username=localStorage.getItem("username");
    const token =localStorage.getItem("auth");
    if (!username || !token) {
      setIsValid(false);
      return;
    }

    fetch(`http://localhost:8080/api/users/validate?username=${username}&token=${token}`)
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.text();
      })
      .then(() => setIsValid(true))
      .catch(() => setIsValid(false));
  }, []);
    
   
if (isValid === null) return <p>validating user...</p>
return isValid ? children : <Navigate to ="/" replace/>;
};

export default ProtectedRoute;