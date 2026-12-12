var users=[
    {
        "name":"john doe",
        "Gender":"male",
        "image":"john.png.png"
    },
    {
        "name":"jane smith",
        "Gender":"female",
        "image":"jane.png"
    }
];
var curId=0;

function toggleUser(){
    console.log("toggle user");
    curId=1-curId;
    var username=document.getElementById("user-name");
    var userGender=document.getElementById("user-gender");
    var userImage=document.getElementById("user-image");

    userImage.src=users[curId].image;
    username.innerHTML=users[curId].name;
    userGender.innerHTML=users[curId].gender;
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

}