import React from "react";

export const metadata = { title: "Account" };

const Account = () => {
  const name = "Jonas";
  return (
    <h2 className="font-semibold text-2xl text-accent-400 mb-7">
      Welcome {name}
    </h2>
  );
};

export default Account;
