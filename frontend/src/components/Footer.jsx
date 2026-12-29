function Footer() {
  // Update these two values with your exact Name and Roll Number before submitting
  const studentName = 'Abhishek Yadav';
  const rollNumber = '2500320100054';

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>Campus Lost &amp; Found Portal &copy; {new Date().getFullYear()}</span>
        <span>
          <strong>Student:</strong> {studentName} &nbsp;|&nbsp; <strong>Roll No:</strong> {rollNumber}
        </span>
      </div>
    </footer>
  );
}

export default Footer;
