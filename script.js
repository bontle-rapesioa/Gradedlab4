// Select elements from the html document
let expectedText = document.getElementById("expected");
let actualText = document.getElementById("actual");
let compareBtn = document.getElementById("compare-btn");
let clearBtn = document.getElementById("clear-btn");
let resultList = document.getElementById("result");

//When the compare button is clicked
compareBtn.onclick = function() {
    // Clear previous results before starting
    resultList.textContent = "";
    resultList.className = "";

    // Check if both areas are empty 
    if (!expectedText.value.trim() || !actualText.value.trim()) {
        alert("Please enter text in both areas.");
        return;
    }
    // Split text by new lines 
    let expectedLines = expectedText.value.split('\n');
    let actualLines = actualText.value.split('\n');
    let differencesFound = false;

    // Determine the longest set of lines
    let maxLines = Math.max(expectedLines.length, actualLines.length);
    
    for (let i = 0; i < maxLines; i++) {
        // Compare the strings at the same index 
        if (expectedLines[i] !== actualLines[i]) {
            differencesFound = true;
            let li = document.createElement("li");
            
            li.innerHTML = `Line ${i + 1}:<br> < ${expectedLines[i] || ""}<br> > ${actualLines[i] || ""}`;
            resultList.appendChild(li);
        }
    }

    // When the number of lines is not equal
    if (expectedLines.length !== actualLines.length) {
        differencesFound = true;
        let liLength = document.createElement("li");
        liLength.textContent = "Lengths differ: < " + expectedLines.length + " > "+ actualLines.length;
        resultList.appendChild(liLength);
    }

    // Styling based on results
    if (differencesFound) {
        // Apply 'change' class and "Texts are different" message 
        resultList.classList.add("change");
        resultList.innerHTML ="<p> Texts are different<p>" + resultList.innerHTML;
    
    } else {
        // Apply 'nochange' class and success message 
        resultList.classList.add("nochange");
        let li = document.createElement("li");
        li.textContent = "No differences found";
        resultList.appendChild(li);
    }
};

// Reset the boxes
clearBtn.addEventListener("click", function() {
    expectedText.value = "";
    actualText.value = "";
    resultList.innerHTML = "";
    resultList.className = "";
});