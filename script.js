// FAQ Questions and Answers

const faqs = [

    {
        question: "What is your return policy",
        answer: "You can return products within 7 days."
    },

    {
        question: "How can I contact support",
        answer: "You can contact support at support@email.com."
    },

    {
        question: "Do you offer free shipping",
        answer: "Yes, free shipping is available on orders above ₹500."
    },

    {
        question: "What payment methods are accepted",
        answer: "We accept UPI, debit cards, credit cards, and net banking."
    },

    {
        question: "What are your working hours",
        answer: "We are open from 9 AM to 6 PM from Monday to Saturday."
    },

    {
        question: "Where is your store located",
        answer: "Our store is located in Hyderabad."
    },

    {
        question: "Do you provide cash on delivery",
        answer: "Yes, cash on delivery is available."
    },

    {
        question: "How long does delivery take",
        answer: "Delivery usually takes 3 to 5 business days."
    },

    {
        question: "Can I track my order",
        answer: "Yes, you can track your order using the tracking ID."
    },

    {
        question: "Do you have customer support",
        answer: "Yes, customer support is available 24/7."
    },

    {
        question: "Can I cancel my order",
        answer: "Yes, you can cancel your order before shipping."
    },

    {
        question: "Do you offer discounts",
        answer: "Yes, seasonal discounts and offers are available."
    },

    {
        question: "Is online payment safe",
        answer: "Yes, all payments are secured with encryption."
    },

    {
        question: "Do you sell electronic products",
        answer: "Yes, we sell mobiles, laptops, and accessories."
    },

    {
        question: "How can I create an account",
        answer: "Click on the Sign Up button and fill in your details."
    },

    {
        question: "Can I change my delivery address",
        answer: "Yes, you can update your address before the order is shipped."
    },

    {
        question: "Do you have a mobile app",
        answer: "Yes, our mobile app is available for Android and iOS."
    },

    {
        question: "What brands do you sell",
        answer: "We sell popular brands like Samsung, Apple, HP, and Lenovo."
    },

    {
        question: "How do I reset my password",
        answer: "Click on Forgot Password and follow the instructions."
    },

    {
        question: "Can I exchange a product",
        answer: "Yes, product exchange is available within 7 days."
    }

];


// Text Preprocessing Function

function preprocess(text) {

    return text
        .toLowerCase()
        .replace(/[^\w\s]/gi, "")
        .split(" ");
}


// Similarity Matching Function

function similarity(userWords, faqWords) {

    let matchCount = 0;

    userWords.forEach(word => {

        if (faqWords.includes(word)) {
            matchCount++;
        }

    });

    return matchCount;
}


// Main Chatbot Function

function getAnswer() {

    const userInput = document.getElementById("userInput").value;

    const userWords = preprocess(userInput);

    let bestMatch = "";
    let highestScore = 0;


    faqs.forEach(faq => {

        const faqWords = preprocess(faq.question);

        const score = similarity(userWords, faqWords);

        if (score > highestScore) {

            highestScore = score;
            bestMatch = faq.answer;

        }

    });


    if (highestScore > 0) {

        document.getElementById("response").innerText = bestMatch;

    } 
    
    else {

        document.getElementById("response").innerText =
            "Sorry, I couldn't understand your question.";

    }

}


// Press Enter Key Support

document.getElementById("userInput").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        getAnswer();

    }

});