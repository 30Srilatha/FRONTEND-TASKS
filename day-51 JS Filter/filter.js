//1) Filter Duplicate Elements
let arr=[10, 20, 30, 20, 40, 10, 50, 30]
let res=arr.filter((cv,i)=>{
    return arr.indexOf(cv)!==i && arr.lastIndexOf(cv)==i
})
console.log(res)


//2) Filter Prime Numbers

let arr=[2, 4, 5, 8, 11, 15, 17, 20, 23]
let res=arr.filter((cv)=>{
    let count=0
    for(let i=1;i<=cv;i++){
        if(cv%i==0){
            count++
        }
    }
    if(count==2){
        return cv
    }
}
)
console.log(res)

//3) Filter Palindrome Strings

let arr=["madam", "hello", "level", "world", "radar"]
let res=arr.filter((cv)=>{
    return (cv===cv.split("").reverse().join(""))
})
console.log(res)


//4) Filter Students-Filter students whose marks are above 70 and age is below 22.

let arr=[
    {name:"Rahul", marks:85, age:21},
    {name:"Priya", marks:65, age:20},
    {name:"Arjun", marks:92, age:23},
    {name:"Sneha", marks:78, age:19},
    {name:"Kiran", marks:88, age:21}
]

let res=arr.filter((cv)=>(cv.marks>70 && cv.age<22))
console.log(res)
    

//5) Filter products whose price is below ₹2,000, rating is above 4, and stock is available.

let arr=[
    {name:"Laptop", price:50000, rating:4.5, stock:true},
    {name:"Mouse", price:800, rating:4.2, stock:true},
    {name:"Keyboard", price:1500, rating:3.8, stock:true},
    {name:"Headphones", price:1800, rating:4.5, stock:false},
    {name:"Speaker", price:1200, rating:4.3, stock:true}
]

let res=arr.filter((cv)=>(cv.price<2000 && cv.rating>4 && cv.stock==true))
console.log(res)
    

