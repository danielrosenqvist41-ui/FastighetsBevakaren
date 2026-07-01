document.getElementById('leadForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Stoppar sidan från att ladda om
    
    // Hämtar värdena som kunden fyllt i
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const brf = document.getElementById('brf').value;

    // Loggar i konsolen för utveckling och verifiering
    console.log("Ny förfrågan inskickad till FastighetsBevakaren:", { name, email, brf });

    // Dölj formuläret och visa det professionella framgångsmeddelandet
    document.getElementById('leadForm').classList.add('hidden');
    document.getElementById('formSuccess').classList.remove('hidden');
});