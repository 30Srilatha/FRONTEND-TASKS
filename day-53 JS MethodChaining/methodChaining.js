// 1)Even Number Square

let arr=[1,2,3,4,5,6,7,8]
let even=arr.filter((cv)=>cv%2==0).map((n)=>n**2)
console.log(even)


//2) Transform Names - convert to uppercase which has more than 5 characters

let arr=["Ram","Rahul","Priya","John","Krishna"]
let res=arr.filter((cv)=>cv.length>=5).map((ch)=>ch.toUpperCase())
console.log(res)


// 3)Student Marks - Filter students scoring above 60 and extract their names.

let arr=[
    {name:"Rahul",marks:85},
    {name:"Priya",marks:45},
    {name:"Arjun",marks:75}
]

let res=arr.filter((cv)=>cv["marks"]>60).map((n)=>n.name)
console.log(res)


// 4)Product Discount - Apply 10% discount and filter products whose discounted price is above ₹1000.

let arr=[
    {name:"Mouse",price:800},
    {name:"Keyboard",price:1500},
    {name:"Monitor",price:12000}
]
let res=arr.map((cv)=>{
   let dis=cv.price-cv.price*10/100
    return {
        name:cv.name,
        price:dis
    }
}
).filter((n)=>n.price>1000).map((m)=>{return {name:m.name,
                                              price:m.price}})
console.log(res)


// 5)Employee Salary - Filter employees with experience above 2 years and 
// increase their salary by 10%.

let arr=[
    {name:"Rahul",salary:30000,experience:1},
    {name:"Priya",salary:40000,experience:3},
    {name:"Arjun",salary:50000,experience:5}
]

let res=arr.filter((cv)=>cv.experience>2).map((n)=>{
    let sal=n.salary+n.salary*10/100
    return `${n.name} - Rs.${sal}`
})

console.log(res)


// 6)Calculate Total Marks - Filter marks above 60 and calculate 
// their total using `reduce()`.

let arr=[85,45,75,55,90]
let res=arr.filter((cv)=>cv>60).reduce((ac,cv)=>ac=ac+cv)
console.log(res)

// 7)Calculate Cart Value - Apply a 10% discount and calculate the total using `reduce()`.

let arr=[50000,800,1500]
let res=arr.reduce((ac,cv)=>{
    let dis=cv-cv*10/100
    ac=ac+dis
    return ac
},0)
console.log(res)

// 8)Count Products by Category - Filter available products and count products in each category using `reduce()`.

let arr=[
 {name:"Laptop",category:"Electronics",stock:true},
 {name:"Mouse",category:"Electronics",stock:true},
 {name:"Shirt",category:"Fashion",stock:false},
 {name:"Shoes",category:"Fashion",stock:true}
]
let res=arr.filter((cv)=>cv.stock==true).reduce((ac,cv)=>{
    ac[cv.category]=(ac[cv.category] || 0)+1
    return ac
},{})
console.log(res)