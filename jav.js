// // console.log("Hello World")
// // alert("Good Morning")
// // console.log(6+2)
// // var name="Anil";
// // var reg_no=50
// // var marks=90
// // // let y=123e5;
// // // let z=123e-5;

// // // console.log(name)
// // // console.log(reg_no)
// // // console.log(marks)
// // // console.log(y)
// // // console.log(x)

// // let x=10;
// // let y="name";
// // console.log(typeof(x));
// // console.log(typeof(y));

// // let a;
// // console.log(typeof(a));

// // let b=prompt("Enter your number:");
// // let c=prompt("Enter the second number:");
// // console.log("Addition:",b+c);
// // console.log("Substraction:",b-c);
// // console.log("Multiplication",b*c);
// // console.log("Division:",b/c);
// // console.log("Modulus:",b%c);

// // if (b>c){console.log("True")}
// // else{console.log("False")}

// let a=prompt("Enter the first number:");
// if (a%2==0){console.log("Even")}
// else{console.log("Odd")}

// let b=prompt("Enter the number:")
// if(a==1){console.log("Sunday")}
// else if(a==2){console.log("Monday")}
// else if(a==3){console.log("Tuesday")}
// else if(a==4){console.log("Wednesday")}
// else if(a==5){console.log("Thursday")}
// else if(a==6){console.log("Friday")}
// else if(a==7){console.log("Saturday")}
// else{console.log("Invalid Input")}

// //for loop 
// for(let i=1; i<=5; i+=1){console.log(i);}

// //while loop
// let j=1;
// while(j<=5){console.log(j);
//     j+=1;
// }

console.log("Even numbers btw 1-100")
a=0
for (let i=1; i<=100; i+=1){
    if(i%2==0){
        console.log(i);
        a+=i
    }
}
console.log("sum");
console.log(a);

let fruits=["Apple","Banana","Mango","Grapes","Orange"];
fruits.push("Pineapple");
fruits.pop();
fruits.unshift("Kiwi");
fruits.shift();

let item = fruits[2];
let part = fruits.slice(1,4);
fruits.splice(1,1,"Papaya");
console.log(fruits);
console.log(item);
console.log(part);

