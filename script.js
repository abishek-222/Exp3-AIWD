function validateForm() {
    let email = document.getElementById("email").value;
    let name = document.getElementById("name").value;

    // TC06: Basic Email format check
    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address!");
        return false;
    }

    // TC09: Success Feedback
    alert("Hi " + name + ", Registration Successful!");
    return true;
}