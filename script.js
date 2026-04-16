
// document.addEventListener("DOMContentLoaded", () => {

//     const passwordEl = document.getElementById("password");
//     const generateBtn = document.getElementById("generate");
//     const copyBtn = document.getElementById("copyBtn");
//     const lengthEl = document.getElementById("length");
//     const lengthVal = document.getElementById("lengthVal");
//     const bar = document.getElementById("bar");
//     const strengthText = document.getElementById("strengthText");
//     const toast = document.getElementById("toast");

//     //////////////////////////////////////

//     const recent = document.getElementById("recent")

//     // Slider update
//     lengthEl.addEventListener("input", () => {
//         lengthVal.textContent = lengthEl.value;
//     });

//     function secureRandom(max) {
//         const arr = new Uint32Array(1);
//         window.crypto.getRandomValues(arr);
//         return arr[0] % max;
//     }

//     function generatePassword() {
//         const length = lengthEl.value;
//         const hasLower = document.getElementById("lower").checked;
//         const hasUpper = document.getElementById("upper").checked;
//         const hasNumber = document.getElementById("numbers").checked;
//         const hasSymbol = document.getElementById("symbols").checked;
    
//         const lower = "abcdefghijklmnopqrstuvwxyz";
//         const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//         const numbers = "0123456789";
//         const symbols = "!@#$%^&*()_+";
    
//         let chars = "";
//         if (hasLower) chars += lower;
//         if (hasUpper) chars += upper;
//         if (hasNumber) chars += numbers;
//         if (hasSymbol) chars += symbols;
    
//         if (!chars) {
//             passwordEl.textContent = "Select at least one option!";
//             return;
//         }
    
//         let password = "";
//         for (let i = 0; i < length; i++) {
//             password += chars[secureRandom(chars.length)];
//         }
    
//         // Display the main password
//         passwordEl.textContent = password;
    
//         ////////////////////////////////////////////
//         const addOutputDiv = (pass) => {
//             const container = document.querySelector('.output3-main');
//             if (container) {
//                 const htmlContent = `
//                     <div class="output3">
//                         <div class="search-container">
//                             <span class="recent-password"></span>
//                         </div>
//                     </div>`;
                
//                 container.insertAdjacentHTML('beforeend', htmlContent);
                
//                 const recentSpans = container.querySelectorAll('.recent-password');
//                 const lastSpan = recentSpans[recentSpans.length - 1];
//                 lastSpan.textContent = pass;
//             }
//         };
    
    
//         addOutputDiv(password); 
//         //////////////////////////////////////////////////////
    
//         updateStrength(password);
//     }

//     function updateStrength(password) {
//         let score = 0;

//         if (password.length >= 8) score += 25;
//         if (/[A-Z]/.test(password)) score += 25;
//         if (/[0-9]/.test(password)) score += 25;
//         if (/[^A-Za-z0-9]/.test(password)) score += 25;

//         if (score < 50) {
//             strengthText.textContent = "Strength: Weak";
//             bar.style.width = "30%";
//             bar.style.background = "red";
//         } else if (score < 75) {
//             strengthText.textContent = "Strength: Medium";
//             bar.style.width = "60%";
//             bar.style.background = "orange";
//         } else {
//             strengthText.textContent = "Strength: Strong";
//             bar.style.width = "100%";
//             bar.style.background = "limegreen";
//         }
//     }

//     function copyPassword() {
//         const text = passwordEl.textContent;

//         if (!text || text.includes("Generated") || text.includes("Select")) return;

//         navigator.clipboard.writeText(text).then(() => {
//             toast.classList.add("show");
//             setTimeout(() => toast.classList.remove("show"), 1500);
//         });
//     }

//     // Events
//     generateBtn.addEventListener("click", generatePassword);
//     copyBtn.addEventListener("click", copyPassword);

// });





document.addEventListener("DOMContentLoaded", () => {

    const passwordEl = document.getElementById("password");
    const generateBtn = document.getElementById("generate");
    const saveBtn = document.getElementById("save");
    const copyBtn = document.getElementById("copyBtn");

    const lengthEl = document.getElementById("length");
    const lengthVal = document.getElementById("lengthVal");

    const bar = document.getElementById("bar");
    const strengthText = document.getElementById("strengthText");
    const toast = document.getElementById("toast");

    const recentList = document.getElementById("recentList");
    const savedList = document.getElementById("savedList");

    let currentPassword = "";

    // slider
    lengthEl.addEventListener("input", () => {
        lengthVal.textContent = lengthEl.value;
    });

    function secureRandom(max) {
        const arr = new Uint32Array(1);
        crypto.getRandomValues(arr);
        return arr[0] % max;
    }

    function generatePassword() {

        const length = lengthEl.value;
        const lower = "abcdefghijklmnopqrstuvwxyz";
        const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const numbers = "0123456789";
        const symbols = "!@#$%^&*()_+";

        let chars = "";

        if (document.getElementById("lower").checked) chars += lower;
        if (document.getElementById("upper").checked) chars += upper;
        if (document.getElementById("numbers").checked) chars += numbers;
        if (document.getElementById("symbols").checked) chars += symbols;

        if (!chars) {
            passwordEl.textContent = "Select options!";
            return;
        }

        let password = "";
        for (let i = 0; i < length; i++) {
            password += chars[secureRandom(chars.length)];
        }

        currentPassword = password;
        passwordEl.textContent = password;

        animateOutput(passwordEl);

        addRecent(password);
        updateStrength(password);
    }

    // RECENT LIST
    function addRecent(pass) {
        const div = document.createElement("div");
        div.className = "saved-item";
        div.innerHTML = `
            <span>${pass}</span>
        `;
        recentList.prepend(div);
    }

    // SAVE LIST
    function savePassword() {

        if (!currentPassword) return;

        const div = document.createElement("div");
        div.className = "saved-item";

        div.innerHTML = `
            <span>${currentPassword}</span>
            <div>
                <button class="copy">Copy</button>
                <button class="delete">Delete</button>
            </div>
        `;

        savedList.prepend(div);

        // copy
        div.querySelector(".copy").onclick = () => {
            navigator.clipboard.writeText(currentPassword);
            showToast("Copied!");
        };

        // delete
        div.querySelector(".delete").onclick = () => {
            div.remove();
        };
    }

    function updateStrength(password) {
        let score = 0;

        if (password.length >= 8) score += 25;
        if (/[A-Z]/.test(password)) score += 25;
        if (/[0-9]/.test(password)) score += 25;
        if (/[^A-Za-z0-9]/.test(password)) score += 25;

        if (score < 50) {
            strengthText.textContent = "Strength: Weak";
            bar.style.width = "30%";
            bar.style.background = "red";
        } else if (score < 75) {
            strengthText.textContent = "Strength: Medium";
            bar.style.width = "60%";
            bar.style.background = "orange";
        } else {
            strengthText.textContent = "Strength: Strong";
            bar.style.width = "100%";
            bar.style.background = "limegreen";
        }
    }

    function copyPassword() {
        if (!currentPassword) return;
        navigator.clipboard.writeText(currentPassword);
        showToast("Copied!");
    }

    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 1500);
    }

    // EVENTS
    generateBtn.addEventListener("click", generatePassword);
    saveBtn.addEventListener("click", savePassword);
    copyBtn.addEventListener("click", copyPassword);

});



function animateOutput(el) {
    el.style.transform = "scale(1.05)";
    el.style.transition = "0.2s";

    setTimeout(() => {
        el.style.transform = "scale(1)";
    }, 200);
}


function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 1500);
}