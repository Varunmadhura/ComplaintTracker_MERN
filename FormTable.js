import React from "react";

const FormTable = ({ handleSubmit, handleChange, rest }) => {
  return (
    <>
      <h1>Update Form</h1>

      <form onSubmit={handleSubmit}>
        {/* Name */}
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={rest.name || ""}
            onChange={handleChange}
            placeholder="Enter Name"
          />
        </label>
        <br />
        <br />

        {/* Email */}
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={rest.email || ""}
            onChange={handleChange}
            placeholder="Enter Email"
          />
        </label>
        <br />
        <br />

        {/* Mobile */}
        <label>
          Mobile:
          <input
            type="tel"
            name="mobile"
            value={rest.mobile || ""}
            onChange={handleChange}
            placeholder="Enter Mobile Number"
          />
        </label>
        <br />
        <br />

        {/* Age */}
        <label>
          Age:
          <input
            type="number"
            name="age"
            value={rest.age || ""}
            onChange={handleChange}
            placeholder="Enter Age"
          />
        </label>
        <br />
        <br />

        {/* Gender */}
        <label>
          Gender:
          <select
            name="gender"
            value={rest.gender || ""}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </label>
        <br />
        <br />

        {/* Date of Birth */}
        <label>
          Date of Birth:
          <input
            type="date"
            name="dob"
            value={rest.dob || ""}
            onChange={handleChange}
          />
        </label>
        <br />
        <br />

        {/* Address */}
        <label>
          Address:
          <textarea
            name="address"
            value={rest.address || ""}
            onChange={handleChange}
            placeholder="Enter Address"
          />
        </label>
        <br />
        <br />

        {/* City */}
        <label>
          City:
          <input
            type="text"
            name="city"
            value={rest.city || ""}
            onChange={handleChange}
            placeholder="Enter City"
          />
        </label>
        <br />
        <br />

        {/* State */}
        <label>
          State:
          <input
            type="text"
            name="state"
            value={rest.state || ""}
            onChange={handleChange}
            placeholder="Enter State"
          />
        </label>
        <br />
        <br />

        {/* Country */}
        <label>
          Country:
          <input
            type="text"
            name="country"
            value={rest.country || ""}
            onChange={handleChange}
            placeholder="Enter Country"
          />
        </label>
        <br />
        <br />

        {/* Pincode */}
        <label>
          Pincode:
          <input
            type="text"
            name="pincode"
            value={rest.pincode || ""}
            onChange={handleChange}
            placeholder="Enter Pincode"
          />
        </label>
        <br />
        <br />

        <button type="submit">Update</button>
      </form>
    </>
  );
};

export default FormTable;