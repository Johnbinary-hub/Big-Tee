import { db } from "./firebase.js";
import { collection, onSnapshot } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const productsContainer = document.getElementById("storeProducts");

// Real-time listener
onSnapshot(collection(db, "products"), (snapshot) => {
    productsContainer.innerHTML = "";

    snapshot.forEach(doc => {
        const data = doc.data();

        productsContainer.innerHTML += `
            <div class="product-card">
                <img src="${data.image}">
                <h4>${data.name}</h4>
                <p>₦${data.price}</p>
                <small>${data.description}</small>
            </div>
        `;
    });
});
