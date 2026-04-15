/*
 * Signup Form Validation Script
 * Purpose: Validate all form fields with specific error messages and display feedback inline
 * Author: Web Development Student
 * Date: April 2026
 */

/**
 * validateForm() - Main validation function called on form submission
 * Clears previous errors, validates all fields independently, collects failures,
 * and shows success message if all fields pass. Form never resets or reloads on invalid submission.
 */
function validateForm() {
    
    // Clear all error messages and success message at the start (fresh submission attempt)
    document.getElementById("fullNameError").innerHTML = "";
    document.getElementById("birthDateError").innerHTML = "";
    document.getElementById("sexError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("usernameError").innerHTML = "";
    document.getElementById("passwordError").innerHTML = "";
    document.getElementById("confirmPasswordError").innerHTML = "";
    document.getElementById("categoryError").innerHTML = "";
    document.getElementById("topicsError").innerHTML = "";
    document.getElementById("frequencyError").innerHTML = "";
    document.getElementById("successMessage").innerHTML = "";

    // Initialize validation flag - set to false whenever a field fails
    let isValid = true;

    // ============================================
    // PERSONAL INFORMATION VALIDATION
    // ============================================
    
    // Validate Full Name: not empty, at least 2 characters
    const fullName = document.getElementById("fullName").value.trim();
    if (fullName.length === 0) {
        document.getElementById("fullNameError").innerHTML = "Full name is required.";
        isValid = false;
    }
    if (fullName.length > 0 && fullName.length < 2) {
        document.getElementById("fullNameError").innerHTML = "Full name must be at least 2 characters.";
        isValid = false;
    }

    // Validate Birthdate: not empty, user must be 13 years old or older
    const birthDate = document.getElementById("birthDate").value;
    if (birthDate === "") {
        document.getElementById("birthDateError").innerHTML = "Birthdate is required.";
        isValid = false;
    }
    if (birthDate !== "") {
        // Calculate age from birthdate
        const today = new Date();
        const birth = new Date(birthDate);
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        
        // Adjust age if birthday hasn't occurred this year yet
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        
        if (age < 13) {
            document.getElementById("birthDateError").innerHTML = "You must be at least 13 years old.";
            isValid = false;
        }
    }

    // Validate Sex: at least one radio button selected (use loop with flag)
    const sexRadios = document.getElementsByName("sex");
    let sexChecked = false;
    for (let i = 0; i < sexRadios.length; i++) {
        if (sexRadios[i].checked) {
            sexChecked = true;
        }
    }
    if (!sexChecked) {
        document.getElementById("sexError").innerHTML = "Please select a sex/gender option.";
        isValid = false;
    }

    // Validate Email: not empty, must contain @ and a dot after it
    const email = document.getElementById("email").value.trim();
    if (email.length === 0) {
        document.getElementById("emailError").innerHTML = "Email is required.";
        isValid = false;
    }
    if (email.length > 0 && !email.includes("@")) {
        document.getElementById("emailError").innerHTML = "Email must contain an @ symbol.";
        isValid = false;
    }
    if (email.length > 0 && email.includes("@")) {
        // Check for dot after @ symbol
        const atIndex = email.indexOf("@");
        const afterAt = email.substring(atIndex);
        if (!afterAt.includes(".")) {
            document.getElementById("emailError").innerHTML = "Email must contain a dot after the @ symbol.";
            isValid = false;
        }
    }

    // ============================================
    // ACCOUNT DETAILS VALIDATION
    // ============================================

    // Validate Username: 8-20 characters, letters and digits only (no spaces or symbols)
    const username = document.getElementById("username").value.trim();
    const lettersAndNumbers = /^[a-zA-Z0-9]+$/;
    
    if (username.length === 0) {
        document.getElementById("usernameError").innerHTML = "Username is required.";
        isValid = false;
    }
    if (username.length > 0 && username.length < 8) {
        document.getElementById("usernameError").innerHTML = "Username must be at least 8 characters.";
        isValid = false;
    }
    if (username.length > 20) {
        document.getElementById("usernameError").innerHTML = "Username cannot exceed 20 characters.";
        isValid = false;
    }
    if (username.length > 0 && !lettersAndNumbers.test(username)) {
        document.getElementById("usernameError").innerHTML = "Username may only contain letters and numbers (no spaces or symbols).";
        isValid = false;
    }

    // Validate Password: at least 10 characters, at least one uppercase, one lowercase, one digit
    const password = document.getElementById("password").value;
    if (password.length === 0) {
        document.getElementById("passwordError").innerHTML = "Password is required.";
        isValid = false;
    }
    if (password.length > 0 && password.length < 10) {
        document.getElementById("passwordError").innerHTML = "Password must be at least 10 characters.";
        isValid = false;
    }
    if (password.length > 0 && !/[A-Z]/.test(password)) {
        document.getElementById("passwordError").innerHTML = "Password must contain at least one uppercase letter.";
        isValid = false;
    }
    if (password.length > 0 && !/[a-z]/.test(password)) {
        document.getElementById("passwordError").innerHTML = "Password must contain at least one lowercase letter.";
        isValid = false;
    }
    if (password.length > 0 && !/[0-9]/.test(password)) {
        document.getElementById("passwordError").innerHTML = "Password must contain at least one digit.";
        isValid = false;
    }

    // Validate Confirm Password: must match password field exactly
    const confirmPassword = document.getElementById("confirmPassword").value;
    if (confirmPassword.length === 0) {
        document.getElementById("confirmPasswordError").innerHTML = "Please confirm your password.";
        isValid = false;
    }
    if (confirmPassword !== password && confirmPassword.length > 0) {
        document.getElementById("confirmPasswordError").innerHTML = "Passwords do not match.";
        isValid = false;
    }

    // ============================================
    // TOPIC QUESTIONS VALIDATION
    // ============================================

    // Validate Food dropdown: must not be left on blank default
    const category = document.getElementById("category").value;
    if (category === "") {
        document.getElementById("categoryError").innerHTML = "Please select your favorite food.";
        isValid = false;
    }

    // Validate Hobby checkboxes: at least one must be checked (use loop with flag)
    const topicsCheckboxes = document.getElementsByName("topics");
    let topicsChecked = false;
    for (let i = 0; i < topicsCheckboxes.length; i++) {
        if (topicsCheckboxes[i].checked) {
            topicsChecked = true;
        }
    }
    if (!topicsChecked) {
        document.getElementById("topicsError").innerHTML = "Please select at least one hobby.";
        isValid = false;
    }

    // Validate Shower frequency text field: not empty
    const frequency = document.getElementById("frequency").value.trim();
    if (frequency.length === 0) {
        document.getElementById("frequencyError").innerHTML = "Please tell us how often you shower.";
        isValid = false;
    }

    // ============================================
    // SUCCESS MESSAGE - ONLY SHOW IF ALL VALID
    // ============================================
    
    if (isValid) {
        const successMsg = document.getElementById("successMessage");
        successMsg.innerHTML = "✓ Welcome to Drop For Drop! Your account has been created successfully!";
        successMsg.classList.add('show');
    }

    // Return isValid to prevent form submission if validation failed
    return isValid;
}

/**
 * clearError() - Helper function to clear an error message when user interacts with form
 * Called on focus/change events to improve user experience as they correct their input
 */
function clearError(errorId) {
    document.getElementById(errorId).innerHTML = "";
}
