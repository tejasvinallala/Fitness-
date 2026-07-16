import { useEffect, useState } from "react";
import api from "../services/api";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
    height: "",
    weight: "",
    goal: "General Health",
    bio: "",
    profileImage: "",
  });

  const [bmi, setBmi] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  useEffect(() => {
    calculateBMI();
  }, [profile.height, profile.weight]);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/profile");
      setProfile(res.data.user);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const calculateBMI = () => {
    if (!profile.height || !profile.weight) {
      setBmi(null);
      return;
    }

    const h = profile.height / 100;
    const value = (profile.weight / (h * h)).toFixed(2);

    let status = "";

    if (value < 18.5) status = "Underweight";
    else if (value < 25) status = "Normal";
    else if (value < 30) status = "Overweight";
    else status = "Obese";

    setBmi({
      value,
      status,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await api.put("/profile", profile);

      alert("Profile Updated Successfully");

    } catch (err) {
      alert(err.response?.data?.message || "Update Failed");
    } finally {
      setLoading(false);
    }
  };
   return (
    <div className="container mt-4">
      <div className="card shadow-lg border-0 rounded-4"/>

        <div className="card-header bg-primary text-white text-center">
          <h2>👤 My Profile</h2>
        </div>

        <div className="card-body"/>

          <div className="text-center mb-4">
            <img
              src={
                profile.profileImage ||
                "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              }
              alt="Profile"
              className="rounded-circle border border-3"
              width="150"
              height="150"
            />

            <h4 className="mt-3">{profile.name}</h4>
            <p className="text-muted">{profile.email}</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="row">

              <div className="col-md-6 mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={profile.name || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Age</label>
                <input
                  type="number"
                  className="form-control"
                  name="age"
                  value={profile.age || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Gender</label>
                <select
                  className="form-select"
                  name="gender"
                  value={profile.gender || ""}
                  onChange={handleChange}
                >
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Fitness Goal</label>
                <select
                  className="form-select"
                  name="goal"
                  value={profile.goal || ""}
                  onChange={handleChange}
                >
                  <option>Weight Loss</option>
                  <option>Muscle Gain</option>
                  <option>Maintain Fitness</option>
                  <option>General Health</option>
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Height (cm)</label>
                <input
                  type="number"
                  className="form-control"
                  name="height"
                  value={profile.height || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Weight (kg)</label>
                <input
                  type="number"
                  className="form-control"
                  name="weight"
                  value={profile.weight || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">
                  Profile Image URL
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="profileImage"
                  value={profile.profileImage || ""}
                  onChange={handleChange}
                />
              </div>

              <div className="col-12 mb-3">
                <label className="form-label">Bio</label>

                <textarea
                  rows="4"
                  className="form-control"
                  name="bio"
                  value={profile.bio || ""}
                  onChange={handleChange}
                />
              </div>

            </div>

            <button
              className="btn btn-primary w-100"
              disabled={loading}
            >
              {loading ? "Updating..." : "Update Profile"}
            </button>

          </form>
          {bmi && (
            <div className="card mt-4 border-success shadow">
              <div className="card-body">

                <h3 className="text-success">
                  BMI Summary
                </h3>

                <h1>{bmi.value}</h1>

                <h5>Status: {bmi.status}</h5>

                <hr />

                <p><strong>Height:</strong> {profile.height} cm</p>

                <p><strong>Weight:</strong> {profile.weight} kg</p>

                <p><strong>Goal:</strong> {profile.goal}</p>

                <h5 className="mt-4">Health Tips</h5>

                {bmi.status === "Underweight" && (
                  <div className="alert alert-warning">
                    Eat nutritious meals and include strength training.
                  </div>
                )}

                {bmi.status === "Normal" && (
                  <div className="alert alert-success">
                    Great! Maintain your healthy lifestyle.
                  </div>
                )}

                {bmi.status === "Overweight" && (
                  <div className="alert alert-warning">
                    Exercise regularly and maintain a balanced diet.
                  </div>
                )}

                {bmi.status === "Obese" && (
                  <div className="alert alert-danger">
                    Consult a healthcare professional for personalized advice.
                  </div>
                )}

              </div>
            </div>
          )}

        </div>
  );
} 



export default Profile;
          
  
   
    
                  