var users=[
    {
        "name":"john doe",
        "gender":"male",
        "image":"john.png.png",
        "age": 24,
        "email": "john@example.com",
        "location": "Hyderabad",
        "occupation": "Student"
    },
    {
        "name":"jane smith",
        "gender":"female",
        "image":"jane.png",
        "age": 28,
        "email": "jane@example.com",
        "location": "Bangalore",
        "occupation": "Engineer"
    },
    {
        "name": "liya williams",
        "gender": "female",
        "image": "liya.png.png",
        "age": 26,
        "email": "liya@example.com",
        "location": "Mumbai",
        "occupation": "Doctor"
    },
    {
        "name": "Alex Brown",
        "gender": "male",
        "image": "alex.png",
        "age": 30,
        "email": "alex@example.com",
        "location": "Chennai",
        "occupation": "Designer"
    }
];
var curId=0;

function toggleUser(){
    console.log("toggle user");
    //curId=1-curId;
    curId = (curId + 1) % users.length;
    var username=document.getElementById("user-name");
    var userGender=document.getElementById("user-gender");
    var userImage=document.getElementById("user-image");

    userImage.src=users[curId].image;
    username.innerHTML=users[curId].name;
    userGender.innerHTML=users[curId].gender;
    getUserCount();
    updateCardTheme(users[curId].gender);
}

function randomUser(){
    fetch("https://randomuser.me/api/")
    .then(function(response){
        return response.json();
    })
    .then(function(data){
    var username=document.getElementById("user-name");
    var userGender=document.getElementById("user-gender");
    var userImage=document.getElementById("user-image");

    userImage.src=data.results[0].picture.large;
    username.innerHTML=data.results[0].name.first+" "+data.results[0].name.last;
    userGender.innerHTML=data.results[0].gender;
    })
    .catch(function(err){
        console.log("error occured:"+err);

    })
      getUserCount();
      updateCardTheme(data.results[0].gender);

}

// to get the user count

function getUserCount(){
                document.getElementById("user-count").innerHTML =
        "User " + (curId + 1) + " of " + users.length;
}
// to edit name and gender of user

function editUser() {
    document.getElementById("edit-section").style.display = "block";

    document.getElementById("edit-name").value = users[curId].name;
    document.getElementById("edit-gender").value = users[curId].gender;
    document.getElementById("edit-age").value = users[curId].age;
    document.getElementById("edit-email").value = users[curId].email;
    document.getElementById("edit-location").value = users[curId].location;
    document.getElementById("edit-occupation").value = users[curId].occupation;
}

function saveUser() {
    var newName = document.getElementById("edit-name").value.trim();
    var newGender = document.getElementById("edit-gender").value;
    var newAge = document.getElementById("edit-age").value;
    var newEmail = document.getElementById("edit-email").value;
    var newLocation = document.getElementById("edit-location").value;
    var newOccupation = document.getElementById("edit-occupation").value;   

    if (newName === "") {
        alert("Please enter a name!");
        return;

    }

    users[curId].name = newName;
    users[curId].gender = newGender;
    users[curId].age = document.getElementById("edit-age").value;
    users[curId].email = document.getElementById("edit-email").value;
    users[curId].location = document.getElementById("edit-location").value;
    users[curId].occupation = document.getElementById("edit-occupation").value;

    document.getElementById("user-name").innerHTML = newName;
    document.getElementById("user-gender").innerHTML = newGender;
    document.getElementById("user-age").innerHTML = users[curId].age;
    document.getElementById("user-email").innerHTML = users[curId].email;
    document.getElementById("user-location").innerHTML = users[curId].location;
    document.getElementById("user-occupation").innerHTML = users[curId].occupation;

    document.getElementById("edit-section").style.display = "none";
    updateCardTheme(newGender);
}

function cancelEdit() {
    document.getElementById("edit-section").style.display = "none";
}

// to view full profile of user

function viewFullProfile() {
    var user = users[curId];

    document.getElementById("full-image").src = user.image;
    document.getElementById("full-name").innerHTML = user.name;
    document.getElementById("full-gender").innerHTML = "Gender: " + user.gender;
    document.getElementById("full-age").innerHTML = "Age: " + user.age;
    document.getElementById("full-email").innerHTML = "Email: " + user.email;
    document.getElementById("full-location").innerHTML = "Location: " + user.location;
    document.getElementById("full-occupation").innerHTML = "Occupation: " + user.occupation;

    document.getElementById("profile-popup").style.display = "flex";
}

function closeProfile() {
    document.getElementById("profile-popup").style.display = "none";
}

// to update the card theme based on gender

function updateCardTheme(gender) {
    var card = document.querySelector(".card");

    card.classList.remove("male", "female");

    if (gender.toLowerCase() === "male") {
        card.classList.add("male");
    } else {
        card.classList.add("female");
    }
}

updateCardTheme(users[curId].gender);