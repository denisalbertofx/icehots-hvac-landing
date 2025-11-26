// Main JS for interactions

// Function to open the popup modal
function openPopup() {
    const modal = document.getElementById("popupModal");
    modal.style.display = "flex";
}

// Function to close the popup modal
function closePopup() {
    const modal = document.getElementById("popupModal");
    modal.style.display = "none";
}

// Close modal if user clicks outside of it
window.onclick = function(event) {
    const modal = document.getElementById("popupModal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Handle form submission
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('leadForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Gather form data
            const formData = new FormData(form);
            const data = {};
            formData.forEach((value, key) => {
                data[key] = value;
            });

            // Log to console as requested
            console.log('Form Submitted:', data);
            
            // Optional: Show a success message or alert
            alert('Thank you! Your request has been received. A technician will contact you shortly.');
            
            // Close the popup
            closePopup();
            
            // Reset the form
            form.reset();
        });
    }
});
