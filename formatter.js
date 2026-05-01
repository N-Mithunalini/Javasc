function createGreeting (firstName,lastName){
    return "Hello"  +  firstName  +  lastName  + "! Welcome back";
    
}
let theGreet=createGreeting("laal" ,"bob");
console.log(theGreet)

function shout(message){
    return(message.toUpperCase())

}
let loudGreeting = shout( createGreeting("John", "Doe") )
 console.log(loudGreeting)