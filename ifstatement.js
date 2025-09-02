// if statement


const number=10;


if(number>0){
    console.log(`${number} is a positive number.`);

};



//if else statement



let i =10;

if(i<15){
    console.log(`${i} is less than 15`);

}else{
    console.log(`${i} is grater than 15`);
};


//if else if statement



let marks=85;

if(marks>=90){
    console.log("Grade:A");
}else if(marks>=80){
    console.log("Grade:B");
}else if(marks>=70){
    console.log("Grade:C");
}else{
    console.log("Grade:F");
};


//NESTED IF STSTEMENT

let x=10;

if(x==10){
    if(x<15){
        console.log(`${x} is less than 15`);


        if(x<12){
            console.log(`${x} is less than 12 too`);

        

            }else{
                console.log(`${x} is grater than 12`);

            }
        }
    }

