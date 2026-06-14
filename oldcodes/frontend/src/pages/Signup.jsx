function Signup() {

    return (

        <div style={{
            padding: "40px",
            fontFamily: "Arial"
        }}>

            <h1>Signup</h1>

            <form>

                <input
                    type="text"
                    placeholder="Full Name"
                />

                <br /><br />

                <input
                    type="email"
                    placeholder="Email"
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Password"
                />

                <br /><br />

                <select>

                    <option>User</option>

                    <option>Admin</option>

                </select>

                <br /><br />

                <button>

                    Register

                </button>

            </form>

        </div>
    )
}

export default Signup