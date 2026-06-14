function Login() {

    return (

        <div style={{
            padding: "40px",
            fontFamily: "Arial"
        }}>

            <h1>Login</h1>

            <form>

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

                <button>

                    Login

                </button>

            </form>

        </div>
    )
}

export default Login