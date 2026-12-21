import './App.css';
function App(){
  return(
    <div>
      <nav>
        
          <li><a href="#home">Home</a></li>
          <li><a href="#home">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        
      </nav>
      <section id="home">
            <h1>Pavithra</h1>
            <p>I am an MCA Student </p>
      </section>
      <section id="skills">
        <h2>Skills</h2>
           <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>Javascript</li>
            <li>Angular</li>
           </ul>
      </section>
       <section id="projects">
        <h2>Project</h2>
           <h3>Online Assignment System</h3>
           <p>A web application for managing students assignments.</p>
      </section>
      <section id="contact">   
      <h1>Contacts</h1> 
      <p>Email:pavithra@gmail.com</p>
      <p>Location:Karnataka,India</p>
      </section>
    </div>
  )
}

export default App;