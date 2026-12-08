// 1)Find Average:

let arr=[10,20,30,40,50]
let sum=arr.reduce((ac,cv)=>{
    return ac=ac+cv
},0)
console.log(sum)


// 2)Count Positive Numbers:
let arr=[-10, 20, -5, 30, 0, 40, -2]
let count=arr.reduce((ac,cv)=>{
   if(cv>0){
    ac++
   }
   return ac
},0)
console.log(count)


//3) Find the Most Frequent Element

let arr=[1, 2, 3, 2, 4, 2, 5, 3]
let freq = arr.reduce((ac, cv) => {
    ac[cv] = (ac[cv] || 0) + 1;
    return ac;
}, {});

let res=Object.keys(freq).reduce((ac,cv)=>{
   return freq[cv]>freq[ac]? cv : ac
})
console.log(res)


// 4)Count Even Numbers
let arr=[10, 15, 20, 25, 30, 35]
let even=arr.reduce((ac,cv)=>{
   if(cv%2==0){
    ac++
   }
   return ac
},0)
console.log(even)

//5) Count Occurrence

let arr=[1, 2, 2, 3, 1, 4, 2, 3]
let freq = arr.reduce((ac, cv) => {
    ac[cv] = (ac[cv] || 0) + 1;
    return ac;
}, {})

console.log(freq)

// 6)Find Second Largest
let arr=[10, 50, 30, 80, 60]
let large1=0
let large2=arr.reduce((ac,cv)=>{
    if(cv>large1){
        ac=large1
        ac=cv
    }
    else if(cv>large1 && cv!=large1) {
        ac=cv
    } 
    return ac
},0)

console.log(large2)

// 8)Calculate Total Cart Price

let arr=[
    {name:"Laptop", price:50000},
    {name:"Mouse", price:800},
    {name:"Keyboard", price:1500}
]

let totalPrice=arr.reduce((ac,cv)=>{
    return ac=ac+cv["price"]
},0)
console.log(totalPrice)


//9) Count Vowels

let arr=["javascript", "react", "python", "java"]
let vowels=arr.reduce((ac,cv)=>{
    for(let i of cv){
        if(i=="a" || i=="e" || i=="i" || i=="o" || i=="u" || i=="A" || i=="E" || i=="I" || i=="O" ||i=="U"){
            ac++
        }
    }
    return ac
},0)
console.log(vowels)