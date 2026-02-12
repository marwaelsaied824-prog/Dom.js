

document.querySelector("#form-vaildd").addEventListener("submit",function(event){
var works = document.querySelector("#works").value;
var result =document.querySelector("#result");

if(works==""){
    alert("Enter value");
    event.preventDefault();
}else{
var myLi =document.createElement("li");
myLi.innerHTML =works;

result.append(myLi);
document.querySelector("#works").innerHTML = '';
event.preventDefault();

}




})



