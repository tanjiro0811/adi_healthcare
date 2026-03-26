(() => {
  const form = document.getElementById('emergency-form');
  const formMessage = document.getElementById('form-message');

  function clearErrors() {
    form.querySelectorAll('.error').forEach(span => {
      span.textContent = '';
    });
    formMessage.textContent = '';
    formMessage.className = '';
  }

  function validate() {
    let valid = true;
    clearErrors();

    const patientName = form.patientName.value.trim();
    if (!patientName) {
      form.patientName.nextElementSibling.textContent = 'Patient name is required.';
      valid = false;
    }
    const datetime = form.datetime.value;
    if (!datetime) {
      form.datetime.nextElementSibling.textContent = 'Date and time are required.';
      valid = false;
    }
    const doctorsMet = form.doctorsMet.value.trim();
    if (!doctorsMet) {
      form.doctorsMet.nextElementSibling.textContent = 'At least one doctor name is required.';
      valid = false;
    }
    const specialtiesSelected = form.specialties.value;
    if (!specialtiesSelected) {
      form.specialties.nextElementSibling.textContent = 'Select a doctor specialty.';
      valid = false;
    }
    const symptoms = form.symptoms.value.trim();
    if (!symptoms) {
      form.symptoms.nextElementSibling.textContent = 'Please describe the symptoms or issue.';
      valid = false;
    }

    return valid;
  }

  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    clearErrors();
    if (!validate()) {
      formMessage.textContent = 'Please correct the errors above and try again.';
      formMessage.className = 'error-message';
      return;
    }

    const data = {
      patientName: form.patientName.value.trim(),
      datetime: form.datetime.value,
      doctorsMet: form.doctorsMet.value.trim(),
      specialties: form.specialties.value,
      symptoms: form.symptoms.value.trim(),
      additionalNotes: form.additionalNotes.value.trim(),
    };

    try {
      const response = await fetch('/api/emergencies', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data),
      });
      if (response.ok) {
        form.reset();
        formMessage.textContent = 'Emergency details submitted successfully.';
        formMessage.className = 'success-message';
      } else {
        let errorData;
        try {
          errorData = await response.json();
        } catch (err) {
          errorData = {};
        }
        formMessage.textContent = (errorData && errorData.message) ? errorData.message : 'An error occurred while submitting the form.';
        formMessage.className = 'error-message';
      }
    } catch (error) {
      formMessage.textContent = 'Network error: Could not submit form.';
      formMessage.className = 'error-message';
    }
  });
})();