import React, { useState, useEffect } from "react";
import { Outlet, Link } from "react-router-dom";
import { RiMenu3Line, RiCloseLine } from "react-icons/ri";
import logo from "../../assets/icons/logo1.jpg";
import { useNavigate } from "react-router-dom";
import styles from './navbar.module.css';

export const Navbar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
  const [data, setData] = useState({});

  // Data is passed in local storage from sign in form
  useEffect(() => {
    const response = localStorage.getItem("response");
    if (response) {
      setData(JSON.parse(response));
    }
  }, []);

  const navigate = useNavigate();
  const handleLogout = () => {
    navigate("/");
    localStorage.removeItem("response");
    window.location.reload();
  };

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.navbarContainer}>
          <div className={styles.navbarContent}>
            {/* Logo */}
            <div className={styles.navbarLogo}>
              <Link to="/">
                <img src={logo} alt="Solutil Logo" />
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className={styles.navbarLinks}>
              <Link to="/" className={styles.navbarLink}>
                Home
              </Link>
              <Link to="/Categories" className={styles.navbarLink}>
                Categories
              </Link>
              <Link to="/RegisterAsProfessional" className={styles.navbarLink}>
                Register As Professional
              </Link>
              <Link 
                to={data.role === "admin" ? "/admin-dashboard" : "/under-construction"} 
                className={styles.navbarLink}
              >
                {data.role === "admin" ? "Admin Dashboard" : data.role === "professional" ? "Professional Dashboard" : "User Dashboard"}
              </Link>
              <Link to="/ContactUs" className={styles.navbarLink}>
                Contact Us
              </Link>
            </div>

            {/* Desktop Auth Buttons */}
            <div className={styles.navbarAuth}>
              {data.role ? (
                <div className={styles.welcomeText}>
                  Welcome, {data.fullName}
                </div>
              ) : (
                <Link to="/SignIn" className={styles.signIn}>
                  Sign in
                </Link>
              )}
              
              {data.role ? (
                <button onClick={handleLogout} className={styles.logout}>
                  Logout
                </button>
              ) : (
                <Link to="/SignUp" className={styles.signUp}>
                  Sign up
                </Link>
              )}
            </div>

            {/* Mobile menu button */}
            <div className={styles.mobileMenuButton}>
              <button onClick={() => setToggleMenu(!toggleMenu)}>
                {toggleMenu ? (
                  <RiCloseLine size={24} />
                ) : (
                  <RiMenu3Line size={24} />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {toggleMenu && (
            <div className={styles.mobileMenu}>
              <div className={styles.mobileMenuContent}>
                {/* Mobile Links */}
                <div className={styles.mobileLinks}>
                  <Link 
                    to="/" 
                    onClick={() => setToggleMenu(false)}
                    className={styles.mobileLink}
                  >
                    Home
                  </Link>
                  <Link 
                    to="/Categories" 
                    onClick={() => setToggleMenu(false)}
                    className={styles.mobileLink}
                  >
                    Categories
                  </Link>
                  <Link 
                    to="/RegisterAsProfessional" 
                    onClick={() => setToggleMenu(false)}
                    className={styles.mobileLink}
                  >
                    Register As Professional
                  </Link>
                  <Link 
                    to={data.role === "admin" ? "/admin-dashboard" : "/under-construction"} 
                    onClick={() => setToggleMenu(false)}
                    className={styles.mobileLink}
                  >
                    {data.role === "admin" ? "Admin Dashboard" : data.role === "professional" ? "Professional Dashboard" : "User Dashboard"}
                  </Link>
                  <Link 
                    to="/ContactUs" 
                    onClick={() => setToggleMenu(false)}
                    className={styles.mobileLink}
                  >
                    Contact Us
                  </Link>
                </div>

                {/* Mobile Auth */}
                <div className={styles.mobileAuth}>
                  {data.role ? (
                    <div className={styles.mobileWelcome}>
                      Welcome, {data.fullName}
                    </div>
                  ) : (
                    <Link 
                      to="/SignIn"
                      onClick={() => setToggleMenu(false)}
                      className={styles.mobileSignIn}
                    >
                      Sign in
                    </Link>
                  )}
                  
                  {data.role ? (
                    <button
                      onClick={() => {
                        setToggleMenu(false);
                        handleLogout();
                      }}
                      className={styles.mobileLogout}
                    >
                      Logout
                    </button>
                  ) : (
                    <Link 
                      to="/SignUp"
                      onClick={() => setToggleMenu(false)}
                      className={styles.mobileSignUp}
                    >
                      Sign up
                    </Link>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
      <Outlet />
    </>
  );
};
