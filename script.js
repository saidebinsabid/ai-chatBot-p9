// --- Step 1: Find the HTML elements we need to work with ---
// We use 'document.getElementById' to get parts of our HTML page using their IDs.
var textInput = document.getElementById("text"); // The input box where the user types
var chatBox = document.getElementById("box");    // The big container where all messages appear

// --- Step 2: Set up Speech Recognition (Voice to Text) ---
// This tells the web browser to use its built-in speech recognition tool.
var speechRecognition = window.webkitSpeechRecognition; 
var recognition = new speechRecognition();

// This function runs when we click the Microphone button
function startRec() {
    // Show a placeholder text so the user knows it is listening
    textInput.value = "Listening...";
    // Start listening to the microphone
    recognition.start();
}

// When the speech recognition actually hears something, this function runs
recognition.onresult = function(event) {
    // Dig through the event data to find the most accurate recognized text
    var voiceText = event.results[0][0].transcript;
    
    // Show what was heard in the hidden console (great for debugging your code!)
    console.log("Heard:", voiceText);
    
    // Put the recognized words directly into our text input box
    textInput.value = voiceText;
}

// --- Step 3: Function to send a message to the chat ---
function sendMsg() {
    // Grab whatever text is currently inside the input box
    var messageText = textInput.value;

    // Create a new paragraph element (<p>) for the user's message
    var userMessage = document.createElement('p');
    
    // Set the visible text inside the paragraph
    userMessage.innerText = "You: " + messageText;
    
    // IMPORTANT: Align to the right side because it is the user's message.
    // Our CSS file looks for "right" and automatically colors this bubble purple!
    userMessage.style.textAlign = "right"; 
    
    // Add the user's newly created message bubble into the main chat box
    chatBox.appendChild(userMessage);

    // After we send the message, clear the input box so it is empty again
    textInput.value = "";

    // --- Step 4: Make the AI wait before replying ---
    // setTimeout runs a block of code after a certain amount of time.
    // We wait 1000 milliseconds (which is exactly 1 second) so it feels like a real chat.
    setTimeout(function() {
        // Send the user's text to our reply function so the AI can figure out an answer
        reply(messageText);
    }, 1000);
}

// --- Step 5: Function to handle the AI's reply ---
function reply(question) {
    // Always make the question lowercase so it's much easier to match words.
    // Example: "Hello" and "HELLO" both become "hello".
    question = question.toLowerCase();

    // Create a new paragraph element (<p>) for the AI's message
    var aiMessage = document.createElement('p');
    
    // Align AI messages to the left side.
    // Our CSS file looks for "left" and automatically colors this bubble orange!
    aiMessage.style.textAlign = "left";

    // --- Step 6: Decide what the AI should say (Simple if/else logic) ---
    // .includes() checks if a word exists anywhere inside a sentence.

    if (question.includes("hi") || question.includes("hello")) {
        // If the user says hi or hello
        aiMessage.innerText = "Picaso: Hello there! How can I help you today?";
    } 
    else if (question.includes("how are you") || question.includes("what about you")) {
        // If the user asks how the AI is doing
        aiMessage.innerText = "Picaso: I am doing wonderfully, thank you for asking!";
    } 
    else if (question.includes("ticket available") || question.includes("ticket")) {
        // If the user asks about tickets
        aiMessage.innerText = "Picaso: For ticket information, please call our Hotline at 16634.";
    } 
    else {
        // A catch-all default response if the AI doesn't understand anything else
        aiMessage.innerText = "Picaso: I am still learning. I did not understand that.";
    }

    // Finally, add the AI's message into the chat box!
    chatBox.appendChild(aiMessage);

    // Scroll to the absolute bottom of the chat box so the newest message is always visible
    chatBox.scrollTop = chatBox.scrollHeight;
}
