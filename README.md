📌 Project Title

Smart Healthcare Web Portal using Flask

📖 Project Description

This project is a web-based healthcare management system developed using Flask.
It is designed to provide basic healthcare-related services through a simple web interface where users can navigate between different modules such as patient information, appointment booking, emergency support, feedback, and medical history.

The main objective of this project is to create an organized healthcare portal that improves patient interaction and simplifies healthcare service access through a browser-based application 🌐🏥

🎯 Features

✅ Welcome page for user entry
✅ Home page navigation
✅ User signup page
✅ User login page
✅ Patient details page
✅ Appointment booking system
✅ Emergency support page
✅ Medical history page
✅ Feedback submission page
✅ Logout functionality using session management

⚙️ Technologies Used
Python
Flask
HTML
CSS
Jinja Templates
🧠 Project Working

The application uses Flask routing to connect multiple web pages.

Each route is linked to a separate HTML template:

/ → Welcome page
/home → Home page
/signup → User registration page
/login → Login page
/patient → Patient information page
/appointment_booking → Appointment booking page
/history → Medical history page
/feedback → Feedback page
/emergency → Emergency support page

The system also uses Flask session management for logout functionality.

🔐 Session Handling

The project uses:

session.clear()

to clear active user sessions during logout and redirect users back to the home page.

📂 Project Structure
project/
│── app.py
│── templates/
│    │── welcome.html
│    │── home.html
│    │── signup.html
│    │── login.html
│    │── patient.html
│    │── appointment_booking.html
│    │── history.html
│    │── feedback.html
│    │── emergency.html
│    │── index.html
🚀 Future Improvements

🔹 Add database integration using SQLite or MySQL
🔹 Implement login authentication
🔹 Store patient records permanently
🔹 Add doctor management module
🔹 Enable appointment confirmation system

▶️ How to Run the Project
Install Flask
pip install flask
Run the application
python app.py
Open browser
http://127.0.0.1:5000/
📌 GitHub Short Description

You can use this short description in GitHub repository header:

A Flask-based healthcare web portal for patient management, appointment booking, emergency support, and feedback system.

⭐ Pro Tip for GitHub README

Add screenshots 📸 of:

home page
login page
appointment booking page

This makes your repository look professiona
