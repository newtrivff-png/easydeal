<!-- Firebase SDK -->
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-database-compat.js"></script>

<script>
const firebaseConfig = {
  apiKey: "AIzaSyBwOwd-HzuhVK62Egp7PDenFT6mScjLWQ0",
  authDomain: "chat-db231.firebaseapp.com",
  databaseURL: "https://chat-db231-default-rtdb.firebaseio.com",
  projectId: "chat-db231",
  storageBucket: "chat-db231.firebasestorage.app",
  messagingSenderId: "659672558584",
  appId: "1:659672558584:web:ac75abe95bb40fb681840d",
  measurementId: "G-P7J3BTH2LC"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.database();
</script>
