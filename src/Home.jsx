import React from 'react';
import './App.css';

// Base Imports
import heroImg from './assets/hero-img.jpg';
import awardsImg from './assets/awards-section.jpg';
import hospitalImg from './assets/hospital-building.jpg';
import doctorPatient from './assets/doctor-patient.jpg';
import blog1 from './assets/blog1.jpg'; import blog2 from './assets/blog2.jpg'; import blog3 from './assets/blog3.jpg';
import i1 from './assets/i1.jpg'; import i2 from './assets/i2.jpg'; import i3 from './assets/i3.jpg'; import i4 from './assets/i4.jpg'; import i5 from './assets/i5.jpg';

// Dept & Doctors (Screenshot-la irukkara maari exact-ah add panniruken)
import d1 from './assets/d1.jpg'; import d2 from './assets/d2.jpg'; import d3 from './assets/d3.jpg'; import d4 from './assets/d4.jpg';
import d5 from './assets/d5.jpg'; import d6 from './assets/d6.jpg'; import d7 from './assets/d7.jpg'; import d8 from './assets/d8.jpg';
import doc1 from './assets/doc1.jpg'; import doc2 from './assets/doc2.jpg'; import doc3 from './assets/doc3.jpg'; import doc4 from './assets/doc4.jpg';
import doc5 from './assets/doc5.jpg'; import doc6 from './assets/doc6.jpg'; import doc7 from './assets/doc7.jpg'; import doc8 from './assets/doc8.jpg';

const Home = () => {
  const depts = [
    {n: "General Medicine", i: d1}, {n: "Pediatrics", i: d2}, {n: "Cardiology", i: d3}, {n: "Neurology", i: d4},
    {n: "Orthopedics", i: d5}, {n: "Dermatology", i: d6}, {n: "Radiology", i: d7}, {n: "Emergency", i: d8}
  ];
  const docs = [doc1, doc2, doc3, doc4, doc5, doc6, doc7, doc8];

  return (
    <div className="home-root">
      {/* 1. Header */}
      <header className="sticky-header">
        <div className="container" style={{display:'flex', justifyContent:'space-between', padding:'15px 0'}}>
          <div className="logo-box"><h2 style={{color:'#2b2d6e', margin:0}}>SMF</h2><small>Sundaram Medical Foundation</small></div>
          <button className="btn-green">REQUEST AN APPOINTMENT</button>
        </div>
        <nav className="nav-bar"><div className="container"><ul className="nav-links"><li>Home</li><li>About Us</li><li>Patient Care</li><li>Departments</li><li>Doctors</li><li>Resources</li><li>Contact</li></ul></div></nav>
      </header>

      {/* 2. Hero */}
      <section className="bg-navy">
        <div className="container grid-2">
          <div className="hero-text">
            <span style={{color:'#00a651', fontWeight:'bold', border:'1px solid #00a651', padding:'5px 15px', borderRadius:'20px'}}>Sundaram Medical Foundation</span>
            <h1 style={{fontSize:'42px', margin:'20px 0', lineHeight:'1.2'}}>Convenient, Quality Medical Care In The Heart Of Chennai</h1>
            <p>Providing expert healthcare for over 30 years with a community focus.</p>
            <button className="btn-green" style={{background:'white', color:'#2b2d6e', marginTop:'20px'}}>CONTACT US</button>
          </div>
          <img src={heroImg} alt="Hero" className="img-fluid" style={{width:'100%', borderRadius:'20px'}} />
        </div>
      </section>

      {/* 3. Awards */}
      <section><div className="container grid-2"><div><h2 style={{color:'#2b2d6e', fontSize:'32px'}}>Awards</h2><p>Award Winning Healthcare & Initiatives That Prove Excellence.</p></div><img src={awardsImg} alt="Awards" style={{width:'100%', borderRadius:'15px'}} /></div></section>

      {/* 4. Why Choose Us */}
      <section className="bg-light"><div className="container grid-2"><img src={hospitalImg} alt="Hospital" style={{width:'100%', borderRadius:'15px'}} /><div><h2 style={{color:'#2b2d6e'}}>Why Choose Us?</h2><p style={{margin:'15px 0'}}>Choosing SMF means opting for the best medical care in Chennai.</p><ul style={{listStyle:'none'}}><li>✅ Modern Clinical Infrastructure</li><li>✅ Compassionate Nursing Care</li><li>✅ Expert Diagnostic Laboratory</li></ul></div></div></section>

      {/* 5. Departments */}
      <section><div className="container text-center"><h2 style={{marginBottom:'40px'}}>Our Departments</h2><div className="grid-4">
        {depts.map((d, i) => (
          <div key={i} className="dept-card"><img src={d.i} className="dept-img" alt={d.n} /><div style={{padding:'15px'}}><h4>{d.n}</h4><small style={{color:'#00a651'}}>READ MORE</small></div></div>
        ))}
      </div></div></section>

      {/* 6. Doctors */}
      <section className="bg-light"><div className="container text-center"><h2 style={{marginBottom:'40px'}}>Meet Our Doctors</h2><div className="grid-4">
        {docs.map((img, i) => (
          <div key={i} className="doctor-card"><div className="doc-img-box"><img src={img} alt="Doc" /></div><h4>Dr. Consultant</h4><p style={{fontSize:'12px', color:'#666'}}>Senior Specialist</p><button className="btn-outline" style={{margin:'15px 0'}}>VIEW PROFILE</button></div>
        ))}
      </div></div></section>

      {/* 7. Testimonials */}
      <section className="bg-dark-navy"><div className="container"><h2 className="text-center">Patient Testimonials</h2><div className="grid-3" style={{marginTop:'40px'}}>
        {[1,2,3].map(i => (<div key={i} style={{background:'white', color:'#333', padding:'30px', borderRadius:'10px'}}><p>"Excellent treatment and very supportive staff. Best hospital in Anna Nagar."</p><strong style={{display:'block', marginTop:'15px'}}>- Patient {i}</strong></div>))}
      </div></div></section>

      {/* 8. Preventive Health */}
      <section><div className="container grid-2"><img src={doctorPatient} alt="Checkup" style={{width:'100%', borderRadius:'15px'}} /><div><h2 style={{color:'#2b2d6e'}}>Preventive Health Programs</h2><div className="grid-2" style={{marginTop:'20px'}}><div style={{background:'#1e1f4b', color:'white', padding:'20px'}}>Basic Health Checkup</div><div style={{background:'#1e1f4b', color:'white', padding:'20px'}}>Master Checkup</div></div></div></div></section>

      {/* 9. Blog */}
      <section className="bg-light"><div className="container text-center"><h2>Our Blog</h2><div className="grid-3" style={{marginTop:'40px'}}>
        {[blog1, blog2, blog3].map((img, i) => (
          <div key={i} className="dept-card" style={{textAlign:'left'}}><img src={img} className="dept-img" alt="blog" /><div style={{padding:'20px'}}><h4>Healthy Living Tips</h4><p style={{fontSize:'14px', color:'#666'}}>Expert advice for your daily wellness...</p></div></div>
        ))}
      </div></div></section>

      {/* 10. Insurance */}
      <section><div className="container text-center"><h4>Insurance Partners</h4><div style={{display:'flex', justifyContent:'center', gap:'40px', marginTop:'25px', flexWrap:'wrap'}}>
        {[i1, i2, i3, i4, i5].map((img, i) => (<img key={i} src={img} style={{height:'45px', opacity:0.7}} alt="partner" />))}
      </div></div></section>

      {/* 11. Footer */}
      <footer className="bg-dark-navy footer-wrapper"><div className="container grid-3">
        <div><h2 style={{color:'white'}}>SMF</h2><p>Anna Nagar, Chennai.<br/>Tamil Nadu 600040</p></div>
        <div><h4>Quick Links</h4><p>About | Doctors | Contact</p></div>
        <div><h4>Emergency</h4><h3 style={{color:'#00a651'}}>044 2626 8844</h3></div>
      </div><div className="container" style={{textAlign:'center', marginTop:'40px', borderTop:'1px solid #333', paddingTop:'20px'}}><p>© 2025 SMF Hospital. All Rights Reserved.</p></div></footer>
    </div>
  );
};

export default Home;