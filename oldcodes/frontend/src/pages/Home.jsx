import { Link } from "react-router-dom"

function Home() {

    return (

        <div style={{
            fontFamily: "Arial",
            padding: "40px",
            backgroundColor: "#f4f6f9",
            minHeight: "100vh"
        }}>

            <h1 style={{ color: "#3b49df" }}>

                PS-08 Issue Tracking Dashboard

            </h1>

            <p style={{
                width: "700px",
                lineHeight: "28px"
            }}>

                The Issue Tracking and Resolution Dashboard helps organizations
                manage, track, prioritize, and resolve issues efficiently.

                Users can create issues, monitor status, assign priorities,
                and track progress through an interactive dashboard.

            </p>

            <h2>Features</h2>

            <ul>

                <li>User Authentication</li>

                <li>Role-Based Access</li>

                <li>Create & Track Issues</li>

                <li>Issue Status Management</li>

                <li>Dashboard Analytics</li>

                <li>PostgreSQL Database Integration</li>

            </ul>

            <br />

            <Link to="/login">

                <button style={{
                    padding: "10px 20px",
                    marginRight: "20px",
                    backgroundColor: "#3b49df",
                    color: "white",
                    border: "none",
                    borderRadius: "5px"
                }}>

                    Sign In

                </button>

            </Link>

            <Link to="/signup">

                <button style={{
                    padding: "10px 20px",
                    backgroundColor: "green",
                    color: "white",
                    border: "none",
                    borderRadius: "5px"
                }}>

                    Sign Up

                </button>

            </Link>

        </div>
    )
}

export default Home