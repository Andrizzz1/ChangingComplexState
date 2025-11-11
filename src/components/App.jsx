import React, { useState } from "react";

function App() {
  const [fullname, setFullname] = useState({
    Fname: "",
    Lname: "",
  });

  function getFullname(e) {
    const { name, value } = e.target;

    setFullname((prevValue) => {
      if (name == "fName") {
        return { Fname: value, Lname: prevValue.Lname };
      } else if (name == "lName") {
        return { Fname: prevValue.Fname, Lname: value };
      }
    });
  }
  return (
    <div className="container">
      <h1>
        Hello {fullname.Fname} {fullname.Lname}
      </h1>
      <form>
        <input
          name="fName"
          onChange={getFullname}
          placeholder="First Name"
          value={fullname.Fname}
        />
        <input
          name="lName"
          onChange={getFullname}
          placeholder="Last Name"
          value={fullname.Lname}
        />
        <button>Submit</button>
      </form>
    </div>
  );
}

export default App;
