import React  from "react";

export const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
        <p>Dashboard Navbar</p>
        {children}
    </div>
  )
}

export default layout;
