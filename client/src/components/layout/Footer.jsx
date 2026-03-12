
const Footer = ()=>{

    return(
        <footer style={footerStyle}>
            <div style={containerStyle}></div>
                <p>&copy; 2026 FitTracker. All rights reserved.</p>
                <p>Built by Harshit Pushkarna</p>
        </footer>
    )
}

const footerStyle = {
  backgroundColor: '#333',
  color: 'white',
  padding: '2rem 0',
  marginTop: 'auto',
  textAlign: 'center',
};

const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 2rem',
};

export default Footer;