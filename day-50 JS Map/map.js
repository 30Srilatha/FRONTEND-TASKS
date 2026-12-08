//1) Square and Cube
// Convert every number into an object containing its square and cube.

let arr=[2, 3, 4, 5]
let res=arr.map((cv)=>({
    square:cv**2,
    cube:cv**3,
}))
console.log(res)


//2) Transform Strings
// Convert every word into uppercase and store its length.

let arr=["javascript", "react", "python", "java"]
let res=arr.map((cv)=>({
    name: cv.toUpperCase(),
    length: cv.length
}))
console.log(res)


//3) Extract Full Names
// Combine firstName and lastName of every employee.

let arr=[
 {firstName:"Rahul", lastName:"Sharma"},
 {firstName:"Priya", lastName:"Reddy"},
 {firstName:"Arjun", lastName:"Kumar"}
]

let res=arr.map((cv)=>{
    return cv.firstName+" "+cv.lastName
})
console.log(res)


//4) Update Student Results
// Add a result property. Marks 40 or above = "Pass", otherwise "Fail".

let arr=[{name:"Rahul", marks:85}, {name:"Priya", marks:32}, {name:"Arjun", marks:65}]
let res=arr.map((cv)=>{
    if(cv.marks>=40){
        cv.result="Pass"
        return cv
    }else{
        cv.result="Fail"
        return cv
    }
})
console.log(res)

//5) Transform Product Prices
// Add 18% GST to every product price and store it in finalPrice.

let arr=[{name:"Laptop", price:50000}, {name:"Mouse", price:800}, {name:"Keyboard", price:1500}]
let res=arr.map((cv)=>{
    price=cv.price*18/100
    cv.finalPrice=price+cv.price
    return cv
})
console.log(res)


//6) Character Increment
// Increment every character by one alphabet position.

let arr=["abc", "hero"]
let res=arr.map((cv)=>{
    let str=""
    for(let i of cv){
        str=str+String.fromCharCode(i.charCodeAt(0)+1)
    }
    return str
})
console.log(res)