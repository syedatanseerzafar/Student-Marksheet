let percentage = prompt("enter your percentage; ");

 if (percentage>=90) {
    console.log(" GRADE-A1");
}

 else if (percentage>=80) {
    console.log("GRADE-A+");
}
else if (percentage>=70){
console.log("GRADE-A") ;

}

else if (percentage>=60) {
    console.log("GRADE-B") ;
}

else if (percentage>=50) {
    console.log("GRADE-C") ;
}

else if (percentage> 0 && percentage<40) {
    console.log("FAIL");

}

else {
    console.log("Invalid percentage")
}