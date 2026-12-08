import React, { useEffect, useState } from "react";

import {
  Home, LayoutDashboard, User, LogOut, Moon, Sun,
  Globe, Search, QrCode, ShieldCheck, Activity,
  Thermometer, Droplets, Scale, AlertTriangle,
  CheckCircle, Clock, MapPin, Star, Flag,
  Menu, X, Leaf, ArrowRight, History,
  BarChart3, Package, Info, Camera, Users,
  ClipboardList, TrendingUp, Sprout, PlusCircle
} from "lucide-react";

import { QRCodeSVG } from "qrcode.react";
import { Html5QrcodeScanner } from "html5-qrcode";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  BarChart,
  Bar
} from "recharts";

import "./App.css";

const hiveData = {
  "HIVE-001": [
    { day: "Mon", temperature: 34, humidity: 62, weight: 24 },
    { day: "Tue", temperature: 35, humidity: 64, weight: 26 },
    { day: "Wed", temperature: 34, humidity: 63, weight: 28 },
    { day: "Thu", temperature: 36, humidity: 65, weight: 30 },
    { day: "Fri", temperature: 35, humidity: 62, weight: 32 },
    { day: "Sat", temperature: 34, humidity: 60, weight: 34 },
    { day: "Sun", temperature: 35, humidity: 61, weight: 36 }
  ],

  "HIVE-002": [
    { day: "Mon", temperature: 32, humidity: 58, weight: 20 },
    { day: "Tue", temperature: 33, humidity: 60, weight: 22 },
    { day: "Wed", temperature: 34, humidity: 61, weight: 24 },
    { day: "Thu", temperature: 33, humidity: 59, weight: 25 },
    { day: "Fri", temperature: 32, humidity: 58, weight: 27 },
    { day: "Sat", temperature: 33, humidity: 60, weight: 29 },
    { day: "Sun", temperature: 34, humidity: 62, weight: 31 }
  ],

  "HIVE-003": [
    { day: "Mon", temperature: 36, humidity: 70, weight: 18 },
    { day: "Tue", temperature: 37, humidity: 72, weight: 19 },
    { day: "Wed", temperature: 36, humidity: 71, weight: 21 },
    { day: "Thu", temperature: 35, humidity: 68, weight: 23 },
    { day: "Fri", temperature: 36, humidity: 69, weight: 24 },
    { day: "Sat", temperature: 35, humidity: 67, weight: 26 },
    { day: "Sun", temperature: 34, humidity: 65, weight: 28 }
  ],

  "HIVE-004": [
    { day: "Mon", temperature: 33, humidity: 55, weight: 29 },
    { day: "Tue", temperature: 34, humidity: 57, weight: 30 },
    { day: "Wed", temperature: 33, humidity: 56, weight: 32 },
    { day: "Thu", temperature: 34, humidity: 58, weight: 34 },
    { day: "Fri", temperature: 35, humidity: 60, weight: 35 },
    { day: "Sat", temperature: 34, humidity: 59, weight: 37 },
    { day: "Sun", temperature: 33, humidity: 58, weight: 39 }
  ]
};

const batches = {
  "HNY-2026-001": {
    name: "Organic Forest Honey",
    type: "Wild Forest Honey",
    weight: "500 g",
    beekeeper: "Green Valley Apiary",
    harvest: "12 November 2026",
    location: "Coorg, Karnataka",
    status: "Verified",
    purity: 98,
    moisture: 17.5,
    temperature: 34,
    journey: [
      {
        stage: "Honey Harvested",
        date: "12 November 2026",
        location: "Coorg Forest Apiary",
        description: "Honey collected from the beehives."
      },
      {
        stage: "Quality Testing",
        date: "14 November 2026",
        location: "Quality Testing Centre, Mysore",
        description: "Honey quality and moisture checked."
      },
      {
        stage: "Processing & Packaging",
        date: "16 November 2026",
        location: "Processing Unit, Mysore",
        description: "Honey filtered and packed into jars."
      },
      {
        stage: "Distribution",
        date: "19 November 2026",
        location: "Bengaluru Distribution Centre",
        description: "Product dispatched for distribution."
      },
      {
        stage: "Ready for Consumer",
        date: "22 November 2026",
        location: "Retail Store, Bengaluru",
        description: "Product ready for purchase."
      }
    ]
  },

  "HNY-2026-002": {
    name: "Wildflower Honey",
    type: "Wildflower Honey",
    weight: "250 g",
    beekeeper: "Sunrise Honey Farms",
    harvest: "15 November 2026",
    location: "Pune, Maharashtra",
    status: "Verified",
    purity: 96,
    moisture: 18.2,
    temperature: 33,
    journey: [
      {
        stage: "Honey Harvested",
        date: "15 November 2026",
        location: "Pune Apiary",
        description: "Honey collected from healthy colonies."
      },
      {
        stage: "Quality Testing",
        date: "17 November 2026",
        location: "Pune Testing Laboratory",
        description: "Initial quality assessment completed."
      },
      {
        stage: "Processing & Packaging",
        date: "19 November 2026",
        location: "Pune Processing Centre",
        description: "Honey processed and packed."
      },
      {
        stage: "Distribution",
        date: "21 November 2026",
        location: "Mumbai Distribution Centre",
        description: "Batch transported for distribution."
      },
      {
        stage: "Ready for Consumer",
        date: "23 November 2026",
        location: "Mumbai Retail Store",
        description: "Product available for consumers."
      }
    ]
  }
};

function App() {

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const [language, setLanguage] = useState("en");

  const [page, setPage] = useState("home");

  const [role, setRole] = useState(
    localStorage.getItem("role") || ""
  );

  const [user, setUser] = useState(
    localStorage.getItem("user") || ""
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [selectedHive, setSelectedHive] = useState("HIVE-001");

  const [batchId, setBatchId] = useState("");

  const [verifiedBatch, setVerifiedBatch] = useState(null);

  const [verifiedHistory, setVerifiedHistory] = useState(
    JSON.parse(localStorage.getItem("verifiedHistory") || "[]")
  );

  const [loginHistory, setLoginHistory] = useState(
    JSON.parse(localStorage.getItem("loginHistory") || "[]")
  );

  const [reviews, setReviews] = useState(
    JSON.parse(localStorage.getItem("reviews") || "[]")
  );

  const [reports, setReports] = useState(
    JSON.parse(localStorage.getItem("reports") || "[]")
  );

  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviewBatch, setReviewBatch] = useState("");

  const [reportBatch, setReportBatch] = useState("");
  const [reportReason, setReportReason] = useState("");
  const [reportDescription, setReportDescription] = useState("");

  const [scannerOpen, setScannerOpen] = useState(false);

  const [mobileMenu, setMobileMenu] = useState(false);

  const [notice, setNotice] = useState("");

  const t = (english, hindi) =>
    language === "en" ? english : hindi;

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!scannerOpen) return;

    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      {
        fps: 10,
        qrbox: { width: 230, height: 230 }
      },
      false
    );

    scanner.render(
      (decodedText) => {
        const id = decodedText.match(/HNY-\d{4}-\d{3}/)?.[0]
          || decodedText.trim();

        setBatchId(id);
        setPage("verify");
        setScannerOpen(false);

        scanner.clear().catch(() => {});
      },
      () => {}
    );

    return () => {
      scanner.clear().catch(() => {});
    };
  }, [scannerOpen]);

  function notify(message) {
    setNotice(message);
    setTimeout(() => setNotice(""), 3500);
  }

  function login(selectedRole) {

    if (!email.trim() || !password.trim()) {
      notify("Please enter your email and password.");
      return;
    }

    const name = email.split("@")[0];

    const newLogin = {
      name,
      role: selectedRole,
      date: new Date().toLocaleString()
    };

    const updated = [newLogin, ...loginHistory];

    setLoginHistory(updated);

    localStorage.setItem("loginHistory", JSON.stringify(updated));

    localStorage.setItem("user", name);
    localStorage.setItem("role", selectedRole);

    setUser(name);
    setRole(selectedRole);

    setEmail("");
    setPassword("");

    setPage(
      selectedRole === "beekeeper"
        ? "beekeeperDashboard"
        : "consumerDashboard"
    );

    notify("Welcome to HoneyChain!");
  }

  function logout() {

    localStorage.removeItem("user");
    localStorage.removeItem("role");

    setUser("");
    setRole("");
    setVerifiedBatch(null);

    setPage("home");

    notify("You have logged out successfully.");
  }

  function verifyBatch() {

    const id = batchId.trim().toUpperCase();

    if (!id) {
      notify("Please enter a honey batch ID.");
      return;
    }

    const batch = batches[id];

    if (!batch) {
      setVerifiedBatch(null);
      notify("Batch not found. Please check the Batch ID.");
      return;
    }

    setVerifiedBatch({ ...batch, id });

    const record = {
      id,
      name: batch.name,
      date: new Date().toLocaleString()
    };

    const updated = [
      record,
      ...verifiedHistory.filter(item => item.id !== id)
    ];

    setVerifiedHistory(updated);

    localStorage.setItem(
      "verifiedHistory",
      JSON.stringify(updated)
    );

    notify("Honey batch successfully verified!");
  }

  function submitReview() {

    if (!user) {
      notify("Please login before submitting a review.");
      return;
    }

    if (!reviewBatch.trim() || !reviewText.trim()) {
      notify("Please enter the batch ID and your review.");
      return;
    }

    const newReview = {
      user,
      batch: reviewBatch.toUpperCase(),
      rating,
      text: reviewText,
      date: new Date().toLocaleDateString()
    };

    const updated = [newReview, ...reviews];

    setReviews(updated);

    localStorage.setItem("reviews", JSON.stringify(updated));

    setReviewText("");
    setReviewBatch("");
    setRating(5);

    notify("Your review has been submitted!");
  }

  function submitReport() {

    if (!reportBatch.trim() || !reportReason) {
      notify("Please enter the batch ID and report reason.");
      return;
    }

    const newReport = {
      batch: reportBatch.toUpperCase(),
      reason: reportReason,
      description: reportDescription,
      date: new Date().toLocaleString(),
      user: user || "Guest"
    };

    const updated = [newReport, ...reports];

    setReports(updated);

    localStorage.setItem("reports", JSON.stringify(updated));

    setReportBatch("");
    setReportReason("");
    setReportDescription("");

    notify("Your product report has been submitted.");
  }

  const menuItems = [
    { id: "home", label: t("Home", "होम"), icon: Home },
    { id: "report", label: t("Report Product", "उत्पाद की रिपोर्ट"), icon: Flag }
  ];

  function navigate(id) {
    setPage(id);
    setMobileMenu(false);
    setScannerOpen(false);
  }

  return (

    <div className="app">

      {notice && (
        <div className="notification">
          <CheckCircle size={18} />
          {notice}
        </div>
      )}

      {/* NAVBAR */}

      <header className="navbar">

        <div className="brand" onClick={() => navigate("home")}>

          <div className="brand-icon">
            <Leaf size={27} />
          </div>

          <div>
            <h2>HoneyChain</h2>
            <span>Pure honey. Trusted journey.</span>
          </div>

        </div>

        <button
          className="mobile-toggle"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>

        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>

          {menuItems.map(item => {

            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={page === item.id ? "nav-active" : ""}
                onClick={() => navigate(item.id)}
              >
                <Icon size={17} />
                {item.label}
              </button>
            );

          })}

          {user && (
            <button
              onClick={() => navigate(
                role === "beekeeper"
                  ? "beekeeperDashboard"
                  : "consumerDashboard"
              )}
            >
              <LayoutDashboard size={17} />
              Dashboard
            </button>
          )}

        </nav>

        <div className="nav-actions">

          <button
            className="icon-button"
            title="Change language"
            onClick={() => setLanguage(language === "en" ? "hi" : "en")}
          >
            <Globe size={19} />
            {language === "en" ? "EN" : "हि"}
          </button>

          <button
            className="icon-button"
            title="Change theme"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
          </button>

          {user ? (

            <button className="login-button" onClick={logout}>
              <LogOut size={17} />
              Logout
            </button>

          ) : (

            <button
              className="login-button"
              onClick={() => navigate("login")}
            >
              <User size={17} />
              Login
            </button>

          )}

        </div>

      </header>


      {/* HOME PAGE */}

      {page === "home" && (

        <main>

          <section className="hero">

            <div className="hero-content">

              <span className="eyebrow">
                <Leaf size={15} />
                SMART HONEY TRACEABILITY
              </span>

              <h1>
                From the Hive
                <br />
                <span>To Your Home.</span>
              </h1>

              <p>
                Discover the complete journey of your honey.
                Monitor your beehives, verify product authenticity
                and experience complete transparency with HoneyChain.
              </p>

              <div className="hero-buttons">

                <button
                  className="primary-button"
                  onClick={() => navigate("login")}
                >
                  Get Started <ArrowRight size={18} />
                </button>

                <button
                  className="secondary-button"
                  onClick={() => navigate("verify")}
                >
                  <ShieldCheck size={18} />
                  Verify Honey
                </button>

              </div>

              <div className="hero-stats">

                <div>
                  <h3>100%</h3>
                  <span>Traceability Focus</span>
                </div>

                <div>
                  <h3>24/7</h3>
                  <span>Hive Monitoring</span>
                </div>

                <div>
                  <h3>Secure</h3>
                  <span>Batch Records</span>
                </div>

              </div>

            </div>

            <div className="hero-visual">

              <div className="hero-circle">
                <div className="honey-jar">
                  <div className="jar-cap"></div>
                  <div className="jar-body">
                    <Leaf size={45} />
                    <h3>PURE</h3>
                    <span>HONEY</span>
                  </div>
                </div>
              </div>

              <div className="floating-card floating-one">
                <CheckCircle size={20} />
                <div>
                  <b>Verified Product</b>
                  <span>Trusted honey</span>
                </div>
              </div>

              <div className="floating-card floating-two">
                <Activity size={20} />
                <div>
                  <b>Smart Monitoring</b>
                  <span>Healthy beehives</span>
                </div>
              </div>

            </div>

          </section>


          {/* PORTAL CARDS */}

          <section className="section">

            <div className="section-heading">
              <span className="eyebrow">EXPLORE HONEYCHAIN</span>
              <h2>Choose Your Portal</h2>
              <p>Different tools for beekeepers and honey consumers.</p>
            </div>

            <div className="portal-grid">

              <div className="portal-card">

                <div className="portal-icon">
                  <Sprout size={30} />
                </div>

                <h3>Beekeeper Portal</h3>

                <p>
                  Monitor hive conditions, manage your farm,
                  view graphical insights and track colony health.
                </p>

                <button
                  className="text-button"
                  onClick={() => {
                    setRole("beekeeper");
                    navigate("login");
                  }}
                >
                  Enter Beekeeper Portal <ArrowRight size={17} />
                </button>

              </div>

              <div className="portal-card">

                <div className="portal-icon">
                  <ShieldCheck size={30} />
                </div>

                <h3>Consumer Portal</h3>

                <p>
                  Verify honey batches, scan QR codes,
                  explore the honey journey and leave reviews.
                </p>

                <button
                  className="text-button"
                  onClick={() => {
                    setRole("consumer");
                    navigate("login");
                  }}
                >
                  Enter Consumer Portal <ArrowRight size={17} />
                </button>

              </div>

            </div>

          </section>


          {/* FEATURES */}

          <section className="section feature-section">

            <div className="section-heading">
              <span className="eyebrow">OUR FEATURES</span>
              <h2>Transparency at Every Step</h2>
            </div>

            <div className="feature-grid">

              {[
                [Activity, "Smart Hive Monitoring", "Track temperature, humidity and weight."],
                [QrCode, "QR Verification", "Scan your honey jar to check authenticity."],
                [Package, "Honey Traceability", "Explore the complete journey of your honey."],
                [ShieldCheck, "Product Transparency", "Access batch details and quality reports."],
                [BarChart3, "Graphical Insights", "Understand hive and honey performance."],
                [Flag, "Product Reporting", "Report suspicious or defective products."]
              ].map(([Icon, title, desc]) => (

                <div className="feature-card" key={title}>
                  <Icon size={27} />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>

              ))}

            </div>

          </section>


          {/* HOW IT WORKS */}

          <section className="section">

            <div className="section-heading">
              <span className="eyebrow">SIMPLE PROCESS</span>
              <h2>How HoneyChain Works</h2>
            </div>

            <div className="steps-grid">

              {[
                ["01", "Login", "Choose your role and access your dashboard."],
                ["02", "Scan or Monitor", "Consumers scan QR codes. Beekeepers monitor hives."],
                ["03", "Explore Data", "View product details, graphs and honey journeys."],
                ["04", "Build Trust", "Share feedback and report product issues."]
              ].map(([number, title, desc]) => (

                <div className="step-card" key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>

              ))}

            </div>

          </section>

        </main>

      )}


      {/* LOGIN */}

      {page === "login" && (

        <section className="login-section">

          <div className="login-card">

            <div className="login-icon">
              <User size={30} />
            </div>

            <span className="eyebrow">WELCOME TO HONEYCHAIN</span>

            <h2>Login to Continue</h2>

            <p>Select your account type to access your portal.</p>

            <div className="role-selector">

              <button
                className={role === "beekeeper" ? "role-selected" : ""}
                onClick={() => setRole("beekeeper")}
              >
                <Sprout size={25} />
                <b>Beekeeper</b>
                <span>Farm management</span>
              </button>

              <button
                className={role === "consumer" ? "role-selected" : ""}
                onClick={() => setRole("consumer")}
              >
                <User size={25} />
                <b>Consumer</b>
                <span>Honey verification</span>
              </button>

            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              login(role);
            }}>

              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label>Password</label>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button className="primary-button full-button" type="submit">
                Login to Dashboard <ArrowRight size={18} />
              </button>

            </form>

            <p className="small-note">
              Demo login: Enter any valid email and password.
              This prototype does not use secure server authentication.
            </p>

          </div>

        </section>

      )}


      {/* BEEKEEPER DASHBOARD */}

      {page === "beekeeperDashboard" && role === "beekeeper" && (

        <main className="dashboard">

          <div className="dashboard-heading">

            <div>
              <span className="eyebrow">BEEKEEPER PORTAL</span>
              <h1>Welcome, {user}!</h1>
              <p>Monitor your farm and manage your beehives.</p>
            </div>

            <div className="status-pill">
              <span className="status-dot"></span>
              Monitoring Dashboard
            </div>

          </div>


          {/* SUMMARY CARDS */}

          <div className="stats-grid">

            <StatCard
              icon={Sprout}
              title="Total Hives"
              value="04"
              subtitle="Registered hives"
            />

            <StatCard
              icon={Activity}
              title="Healthy Hives"
              value="03"
              subtitle="Normal conditions"
            />

            <StatCard
              icon={AlertTriangle}
              title="Alerts"
              value="01"
              subtitle="Requires attention"
            />

            <StatCard
              icon={Package}
              title="Honey Production"
              value="126 kg"
              subtitle="Sample production data"
            />

          </div>


          {/* HIVE SELECTION */}

          <div className="panel">

            <div className="panel-heading">

              <div>
                <span className="eyebrow">HIVE MANAGEMENT</span>
                <h2>Select Your Hive</h2>
                <p>Choose a hive to view its individual graphical insights.</p>
              </div>

              <select
                className="hive-select"
                value={selectedHive}
                onChange={(e) => setSelectedHive(e.target.value)}
              >
                {Object.keys(hiveData).map(hive => (
                  <option key={hive} value={hive}>
                    {hive}
                  </option>
                ))}
              </select>

            </div>

            <div className="hive-grid">

              {Object.keys(hiveData).map((hive, index) => (

                <button
                  key={hive}
                  className={
                    selectedHive === hive
                      ? "hive-card hive-selected"
                      : "hive-card"
                  }
                  onClick={() => setSelectedHive(hive)}
                >

                  <div className="hive-card-top">
                    <Sprout size={23} />
                    <span className={
                      index === 2 ? "warning-tag" : "healthy-tag"
                    }>
                      {index === 2 ? "Attention" : "Healthy"}
                    </span>
                  </div>

                  <h3>{hive}</h3>

                  <p>
                    {index === 0 && "North Apiary"}
                    {index === 1 && "East Apiary"}
                    {index === 2 && "South Apiary"}
                    {index === 3 && "West Apiary"}
                  </p>

                  <span className="text-button">
                    {selectedHive === hive ? "Currently Selected" : "View Insights"}
                  </span>

                </button>

              ))}

            </div>

          </div>


          {/* SELECTED HIVE DETAILS */}

          <div className="panel">

            <div className="panel-heading">

              <div>
                <span className="eyebrow">GRAPHICAL INSIGHTS</span>
                <h2>{selectedHive} – Monitoring Report</h2>

                <p>
                  Individual sensor readings for {selectedHive}.
                </p>
              </div>

              <span className="status-pill">
                <Activity size={16} /> Sample sensor data
              </span>

            </div>

            <div className="stats-grid">

              <StatCard
                icon={Thermometer}
                title="Temperature"
                value={`${hiveData[selectedHive][6].temperature}°C`}
                subtitle="Latest reading"
              />

              <StatCard
                icon={Droplets}
                title="Humidity"
                value={`${hiveData[selectedHive][6].humidity}%`}
                subtitle="Latest reading"
              />

              <StatCard
                icon={Scale}
                title="Hive Weight"
                value={`${hiveData[selectedHive][6].weight} kg`}
                subtitle="Latest reading"
              />

            </div>


            <div className="charts-grid">

              <div className="chart-card">

                <h3>Temperature Analysis</h3>

                <p>
                  Hive: {selectedHive} | Weekly temperature
                </p>

                <ResponsiveContainer width="100%" height={260}>

                  <LineChart data={hiveData[selectedHive]}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="day" />

                    <YAxis />

                    <Tooltip />

                    <Line
                      type="monotone"
                      dataKey="temperature"
                      name="Temperature °C"
                      stroke="#b47a30"
                      strokeWidth={3}
                    />

                  </LineChart>

                </ResponsiveContainer>

              </div>


              <div className="chart-card">

                <h3>Humidity Analysis</h3>

                <p>
                  Hive: {selectedHive} | Weekly humidity
                </p>

                <ResponsiveContainer width="100%" height={260}>

                  <LineChart data={hiveData[selectedHive]}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="day" />

                    <YAxis />

                    <Tooltip />

                    <Line
                      type="monotone"
                      dataKey="humidity"
                      name="Humidity %"
                      stroke="#62927d"
                      strokeWidth={3}
                    />

                  </LineChart>

                </ResponsiveContainer>

              </div>


              <div className="chart-card">

                <h3>Hive Weight Analysis</h3>

                <p>
                  Hive: {selectedHive} | Weekly weight
                </p>

                <ResponsiveContainer width="100%" height={260}>

                  <BarChart data={hiveData[selectedHive]}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="day" />

                    <YAxis />

                    <Tooltip />

                    <Bar
                      dataKey="weight"
                      name="Weight kg"
                      fill="#bd8745"
                      radius={[5, 5, 0, 0]}
                    />

                  </BarChart>

                </ResponsiveContainer>

              </div>

            </div>

          </div>


          {/* ALERTS */}

          <div className="panel">

            <div className="panel-heading">
              <div>
                <span className="eyebrow">HIVE HEALTH</span>
                <h2>Health Alerts</h2>
              </div>
            </div>

            <div className="alert-box">
              <AlertTriangle size={24} />
              <div>
                <b>HIVE-003 – Humidity Attention</b>
                <p>
                  Sample alert: Monitor humidity conditions
                  and inspect the colony.
                </p>
              </div>
            </div>

            <div className="alert-box success-alert">
              <CheckCircle size={24} />
              <div>
                <b>Other Hive Conditions</b>
                <p>
                  HIVE-001, HIVE-002 and HIVE-004 are
                  currently showing normal sample readings.
                </p>
              </div>
            </div>

          </div>


          {/* FARM MANAGEMENT */}

          <div className="panel">

            <span className="eyebrow">FARM MANAGEMENT</span>
            <h2>Beekeeping Management</h2>

            <div className="management-grid">

              <ManagementCard
                icon={ClipboardList}
                title="Digital Hive Records"
                text="Maintain digital records of hive conditions and activities."
              />

              <ManagementCard
                icon={Activity}
                title="Disease Tracking"
                text="Monitor colony health and identify potential problems."
              />

              <ManagementCard
                icon={Leaf}
                title="Sustainable Beekeeping"
                text="Support responsible and sustainable beekeeping practices."
              />

              <ManagementCard
                icon={Users}
                title="Training Support"
                text="Access guidance for improving farm management."
              />

            </div>

          </div>

        </main>

      )}


      {/* CONSUMER DASHBOARD */}

      {page === "consumerDashboard" && role === "consumer" && (

        <main className="dashboard">

          <div className="dashboard-heading">

            <div>
              <span className="eyebrow">CONSUMER PORTAL</span>
              <h1>Welcome, {user}!</h1>
              <p>Your honey verification and product history.</p>
            </div>

            <button
              className="primary-button"
              onClick={() => navigate("verify")}
            >
              <QrCode size={18} />
              Verify Honey
            </button>

          </div>


          <div className="stats-grid">

            <StatCard
              icon={ShieldCheck}
              title="Verified Batches"
              value={verifiedHistory.length}
              subtitle="Your verification history"
            />

            <StatCard
              icon={History}
              title="Login History"
              value={loginHistory.filter(x => x.name === user).length}
              subtitle="Account activity"
            />

            <StatCard
              icon={Star}
              title="Reviews"
              value={reviews.filter(x => x.user === user).length}
              subtitle="Your submitted reviews"
            />

          </div>


          <div className="consumer-grid">

            <div className="panel">

              <span className="eyebrow">QUICK ACCESS</span>

              <h2>Verify Your Honey</h2>

              <p>
                Enter your honey batch ID to access its
                authenticity information and quality report.
              </p>

              <input
                className="input-field"
                placeholder="Enter Batch ID"
                value={batchId}
                onChange={(e) => setBatchId(e.target.value)}
              />

              <button
                className="primary-button full-button"
                onClick={() => {
                  navigate("verify");
                  if (batchId.trim()) verifyBatch();
                }}
              >
                Verify Batch <ArrowRight size={18} />
              </button>

              <button
                className="secondary-button full-button"
                onClick={() => setScannerOpen(true)}
              >
                <Camera size={18} />
                Scan QR Code
              </button>

            </div>


            <div className="panel">

              <span className="eyebrow">HOW TO USE</span>

              <h2>Consumer Guide</h2>

              <div className="guide-list">

                <GuideStep number="1" text="Login using your Consumer account." />

                <GuideStep number="2" text="Scan the QR code or enter the Batch ID." />

                <GuideStep number="3" text="Check honey details and quality graphs." />

                <GuideStep number="4" text="Explore the honey journey." />

                <GuideStep number="5" text="Rate and review your honey jar." />

              </div>

            </div>

          </div>


          {/* VERIFIED HISTORY */}

          <div className="panel">

            <span className="eyebrow">YOUR ACTIVITY</span>

            <h2>Verified Batch History</h2>

            {verifiedHistory.length === 0 ? (

              <EmptyState text="You haven't verified any honey batches yet." />

            ) : (

              verifiedHistory.map((item, index) => (

                <div className="history-row" key={index}>

                  <div className="history-icon">
                    <ShieldCheck />
                  </div>

                  <div>
                    <b>{item.name}</b>
                    <p>{item.id} · {item.date}</p>
                  </div>

                  <button
                    className="text-button"
                    onClick={() => {
                      setBatchId(item.id);
                      setPage("verify");
                      setTimeout(() => {
                        const batch = batches[item.id];
                        if (batch) setVerifiedBatch({ ...batch, id: item.id });
                      }, 0);
                    }}
                  >
                    View Details
                  </button>

                </div>

              ))

            )}

          </div>


          {/* LOGIN HISTORY */}

          <div className="panel">

            <span className="eyebrow">ACCOUNT ACTIVITY</span>

            <h2>Login History</h2>

            {loginHistory.filter(x => x.name === user).length === 0 ? (

              <EmptyState text="No login history available." />

            ) : (

              loginHistory
                .filter(x => x.name === user)
                .map((item, index) => (

                  <div className="history-row" key={index}>

                    <div className="history-icon">
                      <User />
                    </div>

                    <div>
                      <b>Consumer Login</b>
                      <p>{item.date}</p>
                    </div>

                    <CheckCircle className="success-icon" />

                  </div>

                ))

            )}

          </div>

        </main>

      )}


      {/* VERIFY HONEY */}

      {page === "verify" && (

        <main className="dashboard">

          <div className="section-heading">
            <span className="eyebrow">HONEY AUTHENTICATION</span>
            <h1>Verify Your Honey</h1>
            <p>Discover the details and journey of your honey jar.</p>
          </div>

          <div className="verify-box">

            <div className="verify-icon">
              <ShieldCheck size={35} />
            </div>

            <h2>Honey Batch Verification</h2>

            <p>Enter the unique Batch ID printed on your honey jar.</p>

            <div className="verify-input">

              <input
                placeholder="Example: HNY-2026-001"
                value={batchId}
                onChange={(e) => setBatchId(e.target.value)}
              />

              <button
                className="primary-button"
                onClick={verifyBatch}
              >
                Verify <Search size={18} />
              </button>

            </div>

            <button
              className="secondary-button"
              onClick={() => setScannerOpen(!scannerOpen)}
            >
              <QrCode size={18} />
              {scannerOpen ? "Close Scanner" : "Scan QR Code"}
            </button>

            {scannerOpen && (

              <div className="scanner-box">
                <h3>Scan Your Honey QR Code</h3>
                <div id="qr-reader"></div>
                <p>Allow camera access when prompted.</p>
              </div>

            )}

            <div className="demo-note">
              <Info size={17} />
              Try sample IDs: HNY-2026-001 or HNY-2026-002
            </div>

          </div>


          {verifiedBatch && (

            <>

              <div className="verified-banner">

                <CheckCircle size={25} />

                <div>
                  <h3>Batch Successfully Verified</h3>
                  <p>
                    Batch ID: {verifiedBatch.id}
                  </p>
                </div>

                <span>Verified</span>

              </div>


              {/* PRODUCT DETAILS */}

              <div className="panel">

                <span className="eyebrow">PRODUCT INFORMATION</span>

                <h2>{verifiedBatch.name}</h2>

                <div className="product-details-grid">

                  <Detail label="Batch ID" value={verifiedBatch.id} />

                  <Detail label="Honey Type" value={verifiedBatch.type} />

                  <Detail label="Weight" value={verifiedBatch.weight} />

                  <Detail label="Beekeeper" value={verifiedBatch.beekeeper} />

                  <Detail label="Harvest Date" value={verifiedBatch.harvest} />

                  <Detail label="Origin" value={verifiedBatch.location} />

                </div>

              </div>


              {/* CONSUMER GRAPHICAL INSIGHTS */}

              <div className="panel">

                <span className="eyebrow">GRAPHICAL QUALITY REPORT</span>

                <h2>Honey Quality Insights</h2>

                <p>
                  Visual representation of the recorded
                  quality parameters for {verifiedBatch.id}.
                </p>

                <div className="stats-grid">

                  <StatCard
                    icon={ShieldCheck}
                    title="Quality Indicator"
                    value={`${verifiedBatch.purity}%`}
                    subtitle="Sample purity indicator"
                  />

                  <StatCard
                    icon={Droplets}
                    title="Moisture"
                    value={`${verifiedBatch.moisture}%`}
                    subtitle="Recorded moisture"
                  />

                  <StatCard
                    icon={Thermometer}
                    title="Temperature"
                    value={`${verifiedBatch.temperature}°C`}
                    subtitle="Recorded temperature"
                  />

                </div>


                <div className="charts-grid">

                  <div className="chart-card">

                    <h3>Quality Parameters</h3>

                    <ResponsiveContainer width="100%" height={270}>

                      <BarChart
                        data={[
                          { name: "Purity", value: verifiedBatch.purity },
                          { name: "Moisture", value: verifiedBatch.moisture },
                          { name: "Temperature", value: verifiedBatch.temperature }
                        ]}
                      >

                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis dataKey="name" />

                        <YAxis />

                        <Tooltip />

                        <Bar
                          dataKey="value"
                          fill="#bd8745"
                          radius={[5, 5, 0, 0]}
                        />

                      </BarChart>

                    </ResponsiveContainer>

                  </div>


                  <div className="chart-card">

                    <h3>Recorded Honey Parameters</h3>

                    <div className="quality-row">
                      <span>Purity Indicator</span>
                      <b>{verifiedBatch.purity}%</b>
                    </div>

                    <div className="progress-track">
                      <div style={{ width: `${verifiedBatch.purity}%` }}></div>
                    </div>

                    <div className="quality-row">
                      <span>Moisture Content</span>
                      <b>{verifiedBatch.moisture}%</b>
                    </div>

                    <div className="progress-track">
                      <div
                        style={{
                          width: `${Math.min(verifiedBatch.moisture * 4, 100)}%`
                        }}
                      ></div>
                    </div>

                    <div className="quality-row">
                      <span>Temperature</span>
                      <b>{verifiedBatch.temperature}°C</b>
                    </div>

                    <div className="progress-track">
                      <div
                        style={{
                          width: `${Math.min(verifiedBatch.temperature * 2, 100)}%`
                        }}
                      ></div>
                    </div>

                    <p className="small-note">
                      Sample values for demonstration.
                      These indicators are not laboratory certification.
                    </p>

                  </div>

                </div>

              </div>


              {/* HONEY JOURNEY */}

              <div className="panel">

                <span className="eyebrow">PRODUCT TRACEABILITY</span>

                <h2>Your Honey's Journey</h2>

                <p>
                  Follow the honey from the apiary
                  to the final retail location.
                </p>

                <div className="journey">

                  {verifiedBatch.journey.map((item, index) => (

                    <div className="journey-item" key={index}>

                      <div className="journey-marker">
                        <CheckCircle size={19} />
                      </div>

                      <div className="journey-content">

                        <div className="journey-top">
                          <h3>{item.stage}</h3>
                          <span>{item.date}</span>
                        </div>

                        <p className="journey-location">
                          <MapPin size={16} />
                          {item.location}
                        </p>

                        <p>{item.description}</p>

                      </div>

                    </div>

                  ))}

                </div>

              </div>


              {/* QR CODE */}

              <div className="panel qr-panel">

                <div>
                  <span className="eyebrow">PRODUCT QR CODE</span>
                  <h2>Batch QR Code</h2>
                  <p>
                    This is the sample QR code associated
                    with your honey batch.
                  </p>
                </div>

                <QRCodeSVG
                  value={verifiedBatch.id}
                  size={150}
                  level="H"
                />

              </div>

            </>

          )}

        </main>

      )}


      {/* REPORT PRODUCT */}

      {page === "report" && (

        <main className="dashboard">

          <div className="section-heading">
            <span className="eyebrow">PRODUCT SAFETY</span>
            <h1>Report a Product</h1>
            <p>
              Help maintain honey quality and transparency
              by reporting suspicious products.
            </p>
          </div>

          <div className="report-layout">

            <div className="panel">

              <div className="report-icon">
                <Flag size={30} />
              </div>

              <h2>Submit a Product Report</h2>

              <form onSubmit={(e) => {
                e.preventDefault();
                submitReport();
              }}>

                <label>Honey Batch ID</label>

                <input
                  className="input-field"
                  placeholder="Enter Batch ID"
                  value={reportBatch}
                  onChange={(e) => setReportBatch(e.target.value)}
                  required
                />

                <label>Reason for Reporting</label>

                <select
                  className="input-field"
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  required
                >
                  <option value="">Select a reason</option>
                  <option>Suspicious Product</option>
                  <option>Damaged Packaging</option>
                  <option>Incorrect Batch Information</option>
                  <option>Quality Concern</option>
                  <option>Expired Product</option>
                  <option>Other</option>
                </select>

                <label>Describe the Issue</label>

                <textarea
                  className="input-field"
                  rows="5"
                  placeholder="Explain the issue you experienced..."
                  value={reportDescription}
                  onChange={(e) => setReportDescription(e.target.value)}
                />

                <button className="primary-button full-button" type="submit">
                  Submit Report <ArrowRight size={18} />
                </button>

              </form>

            </div>


            <div className="panel">

              <span className="eyebrow">WHY REPORT?</span>

              <h2>Your Feedback Matters</h2>

              <p>
                Reporting product issues helps identify
                potential quality problems and improves
                transparency throughout the honey supply chain.
              </p>

              <div className="guide-list">

                <GuideStep number="1" text="Enter the batch ID printed on the jar." />

                <GuideStep number="2" text="Choose the reason for reporting." />

                <GuideStep number="3" text="Explain the issue clearly." />

                <GuideStep number="4" text="Submit your report." />

              </div>

            </div>

          </div>


          <div className="panel">

            <span className="eyebrow">REPORT HISTORY</span>

            <h2>Submitted Reports</h2>

            {reports.length === 0 ? (

              <EmptyState text="No product reports submitted yet." />

            ) : (

              reports.map((report, index) => (

                <div className="history-row" key={index}>

                  <div className="history-icon">
                    <Flag />
                  </div>

                  <div>
                    <b>{report.batch}</b>
                    <p>{report.reason} · {report.date}</p>
                  </div>

                  <span className="warning-tag">Submitted</span>

                </div>

              ))

            )}

          </div>

        </main>

      )}


      {/* REVIEWS */}

      {page === "reviews" && (

        <main className="dashboard">

          <div className="section-heading">
            <span className="eyebrow">CONSUMER FEEDBACK</span>
            <h1>Rate & Review Honey</h1>
            <p>Share your experience with a specific honey batch.</p>
          </div>

          <div className="panel review-panel">

            <h2>Write Your Review</h2>

            {!user && (
              <p className="small-note">
                Login to associate your review with your account.
              </p>
            )}

            <label>Honey Batch ID</label>

            <input
              className="input-field"
              placeholder="Example: HNY-2026-001"
              value={reviewBatch}
              onChange={(e) => setReviewBatch(e.target.value)}
            />

            <label>Your Rating</label>

            <div className="rating-stars">

              {[1, 2, 3, 4, 5].map(number => (

                <button
                  key={number}
                  onClick={() => setRating(number)}
                  className={number <= rating ? "star-active" : ""}
                >
                  <Star size={29} fill="currentColor" />
                </button>

              ))}

            </div>

            <p>{rating} out of 5 stars</p>

            <label>Your Review</label>

            <textarea
              className="input-field"
              rows="5"
              placeholder="Share your experience with this honey..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
            />

            <button
              className="primary-button"
              onClick={submitReview}
            >
              Submit Review
            </button>

          </div>


          <div className="panel">

            <h2>Customer Reviews</h2>

            {reviews.length === 0 ? (

              <EmptyState text="No reviews have been submitted yet." />

            ) : (

              reviews.map((review, index) => (

                <div className="review-item" key={index}>

                  <div className="review-avatar">
                    <User />
                  </div>

                  <div className="review-content">

                    <b>{review.user}</b>

                    <span>
                      Batch: {review.batch}
                    </span>

                    <div className="review-stars">
                      {"★".repeat(review.rating)}
                      {"☆".repeat(5 - review.rating)}
                    </div>

                    <p>{review.text}</p>

                    <small>{review.date}</small>

                  </div>

                </div>

              ))

            )}

          </div>

        </main>

      )}


      {/* FOOTER */}

      <footer className="footer">

        <div className="footer-brand">
          <Leaf size={25} />
          <h2>HoneyChain</h2>
        </div>

        <p>
          Connecting beekeepers and consumers through
          transparency, technology and trust.
        </p>

        <div className="footer-links">

          <button onClick={() => navigate("home")}>Home</button>

          <button onClick={() => navigate("verify")}>Verify Honey</button>

          <button onClick={() => navigate("report")}>Report Product</button>

          <button onClick={() => navigate("reviews")}>Reviews</button>

        </div>

        <div className="footer-bottom">
          © 2026 HoneyChain. Smart Honey Traceability.
        </div>

      </footer>

    </div>

  );

}


/* REUSABLE COMPONENTS */

function StatCard({ icon: Icon, title, value, subtitle }) {

  return (

    <div className="stat-card">

      <div className="stat-icon">
        <Icon size={23} />
      </div>

      <div>
        <span>{title}</span>
        <h2>{value}</h2>
        <p>{subtitle}</p>
      </div>

    </div>

  );

}


function ManagementCard({ icon: Icon, title, text }) {

  return (

    <div className="management-card">

      <Icon size={25} />

      <h3>{title}</h3>

      <p>{text}</p>

    </div>

  );

}


function GuideStep({ number, text }) {

  return (

    <div className="guide-step">

      <span>{number}</span>

      <p>{text}</p>

    </div>

  );

}


function Detail({ label, value }) {

  return (

    <div className="detail-item">

      <span>{label}</span>

      <b>{value}</b>

    </div>

  );

}


function EmptyState({ text }) {

  return (

    <div className="empty-state">
      <Info size={24} />
      <p>{text}</p>
    </div>

  );

}


export default App;