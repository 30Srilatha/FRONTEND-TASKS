//1) reverse each string (element)in the array  and copy in another array

let arr=["hero","zero","hello"]
let rev_arr=[]
let c=0
for(let j in arr){
let n=arr[j]
let r=""
for(let i=n.length-1;i>=0;i--){
    r=r+n.charAt(i)
}
rev_arr[c]=r
c++
}
console.log(rev_arr)


//2)print palindrome words
let arr=["Madam","MOM","DAD","hero"]
let rev_palin=[]
let c=0
for(let j in arr){
let n=arr[j]
let r=""
for(let i=n.length-1;i>=0;i--){
    r=r+n.charAt(i)
}
if(n==r){
    rev_palin[c]=r
    c++
}
}
console.log(rev_palin)


//3) convert each string in the array to upper case

let arr=["hero","abc","hello","hii"]
let upper=[]
let c=0
for(let j in arr){
let n=arr[j]
let cap=""
for(let i=0;i<=n.length-1;i++){
    let ch=n.charAt(i)
    cap=cap+(String.fromCharCode(ch.charCodeAt(0)-32))
}
upper[c]=cap
c++
}
console.log(upper)


//4) count vowels in each string of array
let arr=["hero","abc","hello","hii"]
for(let j=0;j<=arr.length-1;j++){
let count=0
let ch=arr[j]
for(let i in ch){
    if(ch[i]=="a" || ch[i]=="e" || ch[i]=="i" || ch[i]=="o" ||ch[i]=="u"){
        count++
    }
    
}
console.log(ch," = ",count)
}


//5) store vowel counts in an object

let arr=["hero","zero","abc","inno"]
let obj=[]
for(let j=0;j<=arr.length-1;j++){
let count=0
let ch=arr[j]
for(let i in ch){
    if(ch[i]=="a" || ch[i]=="e" || ch[i]=="i" || ch[i]=="o" ||ch[i]=="u"){
        count++
    }
    
}
obj[ch]=count
}
console.log(obj)


//6) store word length in an object

let str="Welcome to javascript"
let obj=[]
let s=str+" "
let word=""
count=0
for (let i in s){
    
    if(s.charAt(i)!=" "){
        word=word+s.charAt(i)
        count++
    }
    else{
        obj[word]=count
        word=""
        count=0
    }
}

console.log(obj)