from flask import Flask, redirect, url_for, session, render_template

app = Flask(__name__)
app.secret_key = 'your_secret_key'  

@app.route('/')
def welcome(): 
    return render_template('welcome.html')

@app.route('/home')
def home():  
    return render_template('home.html')

@app.route('/signup')
def signup(): 
    return render_template('signup.html')

@app.route('/login')
def login():  
    return render_template('login.html')

@app.route('/index')
def index():  
    return render_template('index.html')

@app.route('/feedback')
def feedback():
    return render_template('feedback.html')

@app.route('/logout')  
def logout():
    session.clear()
    return redirect(url_for('home'))  # Redirects to home page

@app.route('/emergency')
def emergency():
    return render_template('emergency.html')

@app.route('/appointment_booking')
def appointment_booking():
    return render_template('appointment_booking.html')

@app.route('/history')
def history():
    return render_template('history.html')
   
@app.route('/patient')  
def patient():
    return render_template('patient.html')

if __name__ == '__main__':
    app.run(debug=True)

