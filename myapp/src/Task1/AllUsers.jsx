import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const AllUsers = () => {
  const [employee, setEmployee] = useState([]);
  async function getEmployee() {
    try {
      let resp = axios.get(`http://localhost:8001/employee`);
      console.log(resp);
      setEmployee(resp.data);
    } catch (error) {
      console.log(error);
      toast.error("Unable to fetch");
    }
  }
  useEffect(() => {
    getEmployee();
  }, []);
  async function handleDeleteEmployee(id) {
    try {
      let res = await axios.delete(`http://localhost:8001/employee${id}`);
    } catch (error) {
      console.log(error);
      toast.error("Unable to delete");
    }
  }
  return (
    <section className="py-2 px-5">
      <h1 className="font-extrabold text-xl">All Employees</h1>
      <article className="py-5">
        {employee.length === 0 ? (
          <p className="font-semibold">No employees available</p>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {employee.map((emp) => {
              let { firstname, middlename, lastname, email, mobilenumber } =
                emp;
              return (
                <div className="border border-gray-200 rounded shadow p-4">
                  <div className="mb-2">
                    <h2>
                      <strong>Fullname :</strong>
                      {firstname} {middlename}
                      {lastname}
                    </h2>
                    <p>
                      <strong>Email :</strong> {email}
                    </p>
                    <p>
                      <strong>Mobile Number :</strong> {mobilenumber}
                    </p>
                  </div>

                  <button className="py-0.5 px-4 border cursor-pointer font-semibold border-gray-300 hover:border-amber-300 hover:text-amber-300 rounded">
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteEmployee()}
                    className="py-0.5 px-4 border cursor-pointer font-semibold border-gray-300 hover:border-red-500 hover:text-red-500 rounded ms-2"
                  >
                    Delete
                  </button>
                </div>
              );
            })}
          </section>
        )}
      </article>
    </section>
  );
};

export default AllUsers;
