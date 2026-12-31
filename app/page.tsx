
export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#f1f5f9",
      color: "#172554",
      fontFamily: "Arial, sans-serif"
    }}>
      <header style={{
        background: "#102b55",
        color: "white",
        padding: "22px 7%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "12px"
      }}>
        <div>
          <h2 style={{margin: 0}}>CSOTS</h2>
          <small>Connected Swat Online Testing System</small>
        </div>
        <span>EN | اردو</span>
      </header>

      <section style={{
        textAlign: "center",
        padding: "75px 20px",
        background: "linear-gradient(135deg,#102b55,#176b87)",
        color: "white"
      }}>
        <p style={{letterSpacing: "3px"}}>SWAT · KHYBER PAKHTUNKHWA</p>
        <h1 style={{fontSize: "38px"}}>
          Online Testing & Evaluation
        </h1>
        <p style={{
          maxWidth: "650px",
          margin: "20px auto",
          lineHeight: 1.8
        }}>
          A modern digital examination platform
          designed to make testing, assessment
          and results management easier.
        </p>
        <a href="#portals" style={{
          display: "inline-block",
          background: "#ffffff",
          color: "#102b55",
          padding: "14px 28px",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "bold"
        }}>
          Explore CSOTS
        </a>
      </section>

      <section id="portals" style={{
        padding: "45px 7%",
        textAlign: "center"
      }}>
        <h2>Our Digital Portals</h2>
        <p>One platform, three dedicated portals.</p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginTop: "30px"
        }}>
          {[
            ["Admin Portal","Manage schools, students, exams and results."],
            ["School Portal","Manage student records and examination participation."],
            ["Student Portal","Access roll slips, online exams and results."]
          ].map(([title,description]) => (
            <article key={title} style={{
              background: "white",
              padding: "28px 20px",
              borderRadius: "14px",
              boxShadow: "0 4px 15px #00000010"
            }}>
              <h3>{title}</h3>
              <p style={{lineHeight: 1.7}}>{description}</p>
              <span style={{color:"#64748b"}}>
                Portal access coming soon
              </span>
            </article>
          ))}
        </div>
      </section>

      <footer style={{
        background: "#102b55",
        color: "white",
        padding: "25px",
        textAlign: "center"
      }}>
        <strong>CSOTS</strong>
        <p>Connected Swat Online Testing System</p>
        <small>Independent educational technology initiative · Swat, KPK</small>
      </footer>
    </main>
  );
}
