
// console.log(Math.floor(Math.random()*7));
//console.log(Math.ceil(Math.random()*6));

// var num = 10012026.202
// var newnum =parseInt(num)
// console.log(newnum);
// var flonum = parseFloat(num)
// console.log(flonum);

// var number ="123456"
// console.log(number);
// var newnumber =Number(number)
// console.log(newnumber);
// var strnum =12304
// var numstr =strnum.toString()
// console.log(numstr);
// var a = Math.random().toFixed(3)
// console.log(a);
var user =+prompt("Enter a number between 0-1")
var rannum =Math.random()*2
var newnum =Math.floor(Math.random()*2)
if(user == newnum){
    console.log("Winner")
}else{
    console.log("Loser");
}