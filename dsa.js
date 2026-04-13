// Dsa
//Typecasting

// let age = prompt("enter your age ");
//age =Number(age);
// console.log(age);//typeof age 
//swapping

//ex-1

// let x=10;
// let y=20;
//  z=x;
//  x=y;
//  y=z;
// console.log(x);
// console.log(y);

//ex-2

// let x=4;
// let y=6;
// x=x+y;
// y=x-y;
// console.log(x);
// console.log(y);

//ex-3

// let x=20;
// let y=40;
// [x,y]=[y,x]
// console.log(x,y);

//operator
//ex-1
// let x=12;
// let y=5;
// console.log(Math.floor(x/y));

//ex-2
// let x=2;
// let y=7;
// console.log(x%y);

//ex-2//remove no from last
// let x=4568;
// console.log(x%100);

//relational operators

//unary operators

//ex-1
// let i=11;
// i=i++ + ++i;
// console.log(i);
//ex-2
// let i=true;//true 1 hoti h js me 
// i++;
// console.log(i);//output 2 aayega  
//Math functions
//math.floor//remove point decrease value
//Math.ceil//increase no 
// let i=10.1
// console.log(Math.ceil(i));
//Math.trunc//just remove decimal number
// console.log(Math.trunc(17.98));
//Math.pow// its use for power
// console.log(Math.pow(3,4));//81
//math.sqrt//its using for square root 
// console.log(Math.sqrt(9));//3
// console.log(Math.sqrt(15));//3.872914....7
//Math.abs//absolute// chnge negATIVE VALUE IN POSITIVE
// console.log(Math.abs(-26));//26
//Math.max//give maximum value
// console.log(Math.max(25,76,17));//76
//Math.min give minimum value
//Math.random// give random value 0 to 1
// console.log(Math.random()*9000);
// console.log(Math.random());
// console.log(Math.trunc(Math.random()*9000))// giving four number random value//otp works like that
//to.fixed//can take no of after the decimal
// let x=23.563673;
// console.log(x.toFixed(2));//23.56
//practise question
// area and perimeter of rectangle
// let l=5;
// let B=7;
// let area=l*B;
// let perimeter=2*(l+B);
// console.log(area);
// console.log(perimeter);

//area of triangle by heron formula

// let a=4;
// let b=5;
// let c=3;
// let s=(a+b+c)/2
// let answer=s*(s-a)*(s-b)*(s-c);
// console.log(Math.sqrt(answer));
//circle
// let r=12;
// console.log((2*Math.PI*r).toFixed(2));

// conditional statement

//practice
// let ans=Number(prompt("what is your age"));
// if(isNaN(ans)){
//     console.log("wrong input");
// }
// else if(ans>=18){
   
//     console.log("valid")
// }else{
//    console.log("notvalid")
// }
//prcatice

// let amount=Number(prompt("whats final amount"));
// let dis=0;
// if(amount>0 && amount<=5000){
//     dis=0
// }else if (amount>5000 && amount<=7000){
//     dis=5;
// }else if(amount>7000 && amount<=9000){
//  dis =7;
// }
// console.log(amount-Math.floor((dis*amount)/100));

//practice elecricity bill
// let unit =prompt(" enter electricity units");//800
// let amount=0;
// if(unit>400){
//     amount=(unit-400)* 13;
//     unit=400;
// }
// if(unit>200 && unit<=400){
//     amount+=(unit-200)* 8;
//     unit=200;
// }
// if(unit>100 && unit<=200){
//     amount+=(unit-100)* 5;
//     unit=100;
// }
// amount+=unit* 4;
// console.log(amount);

//practice 2 count notes of 500,200,100 in 7335
// let amount= 7380;
// if(amount>=500){
//     console.log("500 notes "+ Math.floor(amount/500));
//     amount=amount%500;
// }if(amount>=200){
//     console.log("200 notes"+ amount/200);
//     amount=amount%200;
// }if(amount>=100){
//     console.log("100 notes:"+amount/100);
//     amount=amount%100;
// }
 
// practice 3 in array metHod

// let amount = Number(prompt("Enter amount:"));
// let notes = [500, 200, 100, 50, 20, 10, 5, 2, 1];

// for (let i = 0; i < notes.length; i++) {
//     if (amount >= notes[i]) {
//         let count = Math.floor(amount / notes[i]);
//         amount = amount % notes[i];
//         console.log(`Number of ₹${notes[i]} notes = ${count}`);
//     }
// }
//ternaly operator // c?true ka code : false k code

// 13>15? console.log('uu'):console.log('zozo');
// console.log(13>18?'ujj':'mmm');
//nested ternary operator
// let num=0;
// console.log(num>0?'positive':num<0?'negative':'zero');
//switc break
// let day=1;
// switch(day){
//     case 1: console.log('monaday')
//     break;
//     case 2:console.log('tuesday')
// default:console.log('unvalid');

// } 
// let day=1;
// switch(day){
//     case 1:
//         case 2:
//         case 3:
//          console.log('monaday')
//     break;
//     case 2:console.log('tuesday'1
// default:console.log('unvalid');

// } 
// switch(true){
//     case(13>7):
//     console.log('ryf')
//     break
//     case(42<8):
//     console.log('yub')
// }
//loop dsa

// let i='jj'
// for (let i=0;i<=56;i++){
//     console.log(i)
// }
// console.log(i+'uj')
    //   let sum = 0;
    //  for(var i=1;i<=sum;i++){
    //     sum=sum+i;
    //     console.log(sum)
    //  }
    // practice // sum of n natural number
    // var n=prompt('kaha tak add karbana h');
    // if(isNaN(n)){
    //     console.log('invalid')
    // }
    // else{
    //     if(n>0){
    //      sum=0;
    //      for(i=1;i<=n;i++){
    //         sum=sum+i;  
    //      }
    //        console.log(sum);      
    //     }
    //     else{
    //         console.log('positve')
    //     }
    // }
    // practice  
    //     let n =prompt('type a number');
    //    if(isNaN(n)){
    //     console.log('invalid')
    //    }else{
    //       if(n>0){
    //         for(i=1;i<=n/2;i++){
    //             if(n%i===0){
    //                 console.log(i);
    //             }
    //             console.log(n)
    //         }
    //       }

    //    }
    // practise no prime or not
    
//  let n =prompt('type a number');
//        if(isNaN(n)){
//         console.log('invalid')
//        }
//        else{
//           if(n>0){
//           var primeno=true;
//            for( var i=2;i<=n/2;i++){
//             if(n%i === 0){
//                 primeno=false;
//                 break;
//             }
//            }
//            console.log(primeno)
//           }

//        }
// other function method
//not complete code
// let n=prompt('type a number');
// if(n>0){
//     console.log(isprime(n))
// }
// function isprime(n){
//     if(n<=1) return false;
//     if(n==2) return true;
//     if(n%2==0) return false;
//     for(i=3;i<=n;i+=2){
//         if(n%i===0) return false
//     }
//     return true;
// }
// while loop
//start
//wile(end){
// code 
//  change}
// i=0;
// while(i<=25){
//     console.log(i)
//     i++;  
// } 

// practice
// var ans=prompt("no dalo(exit for close)");
// while(ans!=='exit'){
//  ans=prompt( "no dalo(exit for close)");
// }
//  let n =prompt('type a number');
//        if(isNaN(n)){
//         console.log('invalid')
//        }else{
//           if(n>0){
//              var sum=0;
//              while(n>0){
//                 var rem=n%10;
//                 sum=sum+rem;
//               n=Math.floor(n/10);
//                 }
//                 console.log(sum)
//             }
//           }
// practise reverse a number
// let n =prompt('type a number');
//        if(isNaN(n)){
//         console.log('invalid')
//        }else{
//           if(n>0){
//             var rev=0;
//              while(n>0){
//                  var rem=n%10;
//                  rev=rev*10+rem;
//                  n=Math.floor(n/10);             
//              }
//                console.log(rev)
//                 }
//           else{
//                     console.log("code be +ve or more than zero")
//             }
//           }
// strong number fact= no

    //    let n=Number(prompt("type a number"))
    //    if(isNaN(n)){
    //     console.log('invalid')
    //    }else{
    //     if(n>0){
    //         var sum=0;
    //         var copy=n;
    //       while(n>0){
    //        var rem=(n%10);
    //         var fact=1;
    //         for(var i=1;i<=rem;i++){
    //             fact=fact*i;
    //         }
    //         sum=sum+fact;
    //        n= Math.floor(n/10);
    //       }
    //        if(copy===sum){
    //         console.log("strong number")
    //        }else{
    //         console.log("not strong")
    //        }
    //     } else{
    //         console.log("not strong number")
    //     }

    //     }
               // short version
//        let n = Number(prompt("Type a number"));
// console.log(
//   (n => [...n+""].reduce((s,d)=>s+[1,1,2,6,24,120,720,5040,40320,362880][d],0)==n)(n)
// );
// do while loop
// var i=1;
// do{
//     console.log("japan")
//     i++;
// }
// while(i<10); 
// Guess the number
// let random= Math.floor(Math.random()*100+1)
// let guess=0;
// while(guess!==random){
//     guess=Number (prompt("type any number"));
//     if(isNaN(guess) || guess<1 || guess >100 ){
//         console.console.log("try again");
//         continue;
//     } if(guess>random){
//         console.log("too high"); 
//     } else if(guess<random){
//         console.log("too low");
        
//     } else{
//         console.log("congrats ");       
//     }
// }

//pattern programming

// process.stdout.write("hello ")
// process.stdout.write("world")

// let prompt=require('prompt-sync')();

// let p=prompt("enter a number");
// process.stdout.write(p)
// let prompt=require('prompt-sync')();
// let n =prompt("enter any number")
// for(let i=1;i<n;i++){
//     for(let j=1;j<i;j++){
//        process.stdout.write("*")
       
//     } console.log();
// }

// let n = Number(prompt("enter any number"))

// for(let i=1;i<=n;i++){
//     for(let j=1;j<=i;j++){
//        process.stdout.write(j.toString())
//        // process.stdout.write(j+"")
       
//     } console.log();
// }
//practice A AB ABC ABCD
// let n = Number(prompt("enter any number"))
// for(let i=1;i<=n;i++){
//     let ascii=65    
//     for(let j=1;j<=i;j++){
//        process.stdout.write(String.fromCharCode(ascii)+"")
//         ascii++ 
//     }
//      console.log();
// }

// ARRAY DSA 🐱‍🏍

// let arr=[]
// arr.push(100,20,77,67,89);
// console.log(arr)
// console.log(arr[1])// value of index 100
// console.log(arr.pop())

 //practice  

// let arr=new Array(3) length  // 
// arr.push(10)

//practice

// let arr=new Array(5)

// for(i=0;i<arr.length;i++){
//     arr[i]= Number(prompt('enter a no'))
// }
// console.log(arr);

// practise

// let arr=[]; // () isme lenth hogi 

// for(let i=0;i<3;i++){
//   arr.push(Number(prompt('enter a no')))
// }
// console.log(arr);

// practise  sum of array element  🎂 ➕ 

// let arr =[20,50,15,70]
// let sum=0;

// for (let i=0;i<arr.length; i++){
//     sum= sum+arr[i]
// }
// console.log(sum)

// practise biggest ele of arr 😎 sin cn krdo to smallest element of array 

// let arr =[23,44,11,90,65]
// let max =arr[0]
//  for (let i=1;i<arr.length;i++){
//      if(max<arr[i]){
//          max=arr[i]
//      }
//  }
//   console.log(max)


// practise 2nd largest element of array 💖

// let arr=[12,45,6,8,36,7]
// let max=Math.max(arr[0],arr[1])
// let smax=Math.min(arr[0],arr[1])

// for(i=2;i<arr.length;i++){
//     if(max<arr[i]){
//         smax=max
//         max=arr[i]
//     }
//      else if (smax<arr[i])
//     smax=arr[i]
// }
// console.log(smax)

// practice reverse array 🤶 two pointer 

// let arr=[1,2,3,4,5]
// let temp= new Array(arr.length)
// let j=0
// for (let i=arr.length-1;i>=0;i--){
//     temp[j]=arr[i]
//     j++
// }
// console.log(temp)

// build it method 

// let arr=[1,2,3,4,5]
// console.log(arr.reverse())

// practise best two pointer approac 🎂

// let arr=[1,2,3,4,5]
// let start=0;
// let end=arr.length-1
// while(start<end){
//     let temp =arr[start]
//     arr[start]=arr[end]
//     arr[end]=temp
//     start++
//     end--
// }
// console.log(arr)
 
// swap the number -Two pointer method 🤞😉

// let arr=[0,1,0,1,1,0,0,1,0,1]
// let start=0;
// let end=0;
// while(start<arr.length){
//     if(arr[start]==0){
//   let temp=arr[start]
//   arr[start]=arr[end]
//   arr[end]=temp
//   end++
//     }
//     start++
// }
// console.log(arr);

// move to zero at end 🎶


// let arr=[0,1,0,3,12]
// let j=0;
// for(let i=0;i<arr.length;i++){
//     if(arr[i]!==0){
//         let temp=arr[i]
//         arr[i]=arr[j]
//         arr[j]=temp
//         j++
//     }
// }
//  console.log(arr)

// remove duplicate element in array 💕

// let arr=[1,2,3,4,3,2,1,7]
// let uniquearr=[]

// for(let i=0; i<arr.length;i++)
//     if(!uniquearr.includes(arr[i])){
//         uniquearr.push(arr[i])   
// }
// console.log(uniquearr)

// febinocci series 🐱‍🐉

// function febinocci(n){
//     if(n===0) return 0;
//      if(n===1) return 1;
//      return febinocci(n-1)+febinocci(n-2)
// }
// console.log(febinocci(8))

// rotate array left to right ❤🌹

// function rotate (arr,start,end) {
//     // two pointer
//     while(start<end){
//         let temp=arr[start]
//         arr[start]=arr[end]
//         arr[end]=temp
//         start++
//         end--
//     }       
// }

// let arr=[1,2,3,4,5]
// let k=2;
// k= k%arr.length

// rotate(arr, 0, k-1)        // [2,1,3,4,5]
// rotate(arr, k, arr.length-1)   // [2,1,5,4,3]
// rotate(arr, 0, arr.length-1) // [3,4,5,1,2]
// console.log(arr);

// practice 2💖
 
// let arr=[1,2,3,4,5]
// let temp =new Array(arr.length)
// let k= Number(prompt('enter a number'))
// k=k%arr.length

// for(let i=0;i<arr.length;i++){
//   temp[i]=arr[(i+k)%arr.length]
// }
//  console.log(temp);
 

// pallindrome string 💕 two pointer

// function pallindrome(str) {
//    let s=str.toLowerCase()
//    let start=0;
//    let end=s.length-1

//    while(start<end){
//     if(s[start]!==s[end]){
//         return false
//     }
//     start++
//     end--
//    }
//     return 
//     true
// }

//  console.log (pallindrome("madam"))


// frequency of string 😎  hashmap 

// function frequency(str) {
//   let freq={}
//   for(let ch of str ){
//     freq[ch]= (freq[ch]||0)+1
//   }
//     return freq
// }

// console.log(frequency("banana"));

// reverse string using two pointer ✌

// function  revstr(str) {
//      let arr=str.split("")
//      let start =0
//      let end=arr.length-1

//      while(start<end){
//         let temp=arr[start]
//         arr[start]=arr[end]
//         arr[end]=temp

//         start++
//         end--
//      }
//      return arr.join("")
// }

// console.log(revstr("banaras"));

// move element left 🎂

// let arr=[1,2,3,4,5];
// let copy =arr[0]  // 1

// for( let i=0;i<arr.length-1;i++){
//     arr[i]=arr[i+1]
// }
//  arr[arr.length-1]=copy; // 5
//  console.log(arr); // [2,3,4,5,1]

// nested loop 🐱‍👤


// for (let i=1;i<=4;i++){
//     console.log(i);
    
//  for(let j=1;j<=3;i++) {
//  console.log('jajja');
 
//  }
// }

// remove duplicate  in array 🎂

//  function removeduplicate(num){
// let j=1

// for(let i=0;i<num.length-1;i++){
//     if(num[i]!=num[j]){
//         num[j]=num[i+1]
//         j++
//     }   
// }
// return j
//  }  
//  console.log(removeduplicate([0,1,1,2,3,3,5]));

// merge sorted array 💖

// let arr1=[2,3,5]
// let arr2=[1,4,6]

// let merge= new Array(arr1+arr2)

// let i=j=k=0;

// while(i<arr1.length && j<arr2.length){
//     if(arr1[i]<arr2[j]){
//         merge[k++]= arr1[i++]
//     } 
//     else merge [k++] =arr2[j++]
// }

// while(j<arr2.length){
//     merge[k++]= arr2[j++]
// }
// while(i<arr1.length){
//     merge[k++]=arr1[i++]
// }
 
// console.log(merge)
 
// sort colors in array 🤦‍♂️

// function sortcolor(nums){
//     let i=0;
//     let j=0
//     let k=nums.length-1
//     while(i<k) {
//         if(nums[i]==0){
//             let temp=nums[i]
//             nums[i] =nums[j]
//             nums[j]=temp;
//             i++
//             j++
//         } else if(nums[i]==2){
//             let vamp=nums[i]
//             nums[i]=nums[k]
//             nums[k]=vamp
//             k--
//         } else i++
//     } return nums
// }
// console.log(sortcolor([1,1,0,1,2,0,1,0,2,1,1]));

// maximum subarray 🤶

// function maxsubarray(arr){
//     let max=-Infinity
//     let sum=0
//     for(let i=0;i<arr.length;i++){
//         sum+=arr[i]
//         max=Math.max(max,sum)
//         if(sum<0) {
//             sum=0
//         } 
//     }  return max
// }

// console.log(maxsubarray([-2,1,-3,4,-1,2,1,-5,4]));

// reverse strin💖

// function reversestr(str) {
//   let arr= new Array(str.length)

//     let end=arr.length
//   for (let i=0;i<arr.length;i++){
//       let temp=arr[i]
//       arr[i]=arr[end]
//       arr[end]=temp
//   }

//     arr=arr.join(str)
    

// }
// console.log(reversestr('banaras'));

// slindin window 3 element maxsubarray sum😁 isse 2 element k bhi kar sakte h

// function maxsubarrsum(arr,k){
//     let windowsum=0;
//     let maxsum=0;

// // first window
//     for(let i=0;i<k;i++){
//         windowsum=windowsum+arr[i]
//     }
//     maxsum=windowsum
//     // slinding window
//     for(let i=k;i<arr.length;i++){
//         windowsum=windowsum+arr[i]
//         windowsum=windowsum-arr[i-k]
//         maxsum=Math.max(maxsum,windowsum)
//     }
//     return maxsum
// }

// console.log(maxsubarrsum([2,3,5,1,2,6], 3));

// longest substring 😊

// function longestsubstr(){

// }// COMPLETE KARO

// PREFIX SUM slidin window 🐱‍🏍

// function prefixsum(arr){
// let prefix =new Array(arr.length)
// prefix[0]=arr[0];

// for(let i=1;i<arr.length;i++){
// prefix[i]=prefix[i-1]+arr[i]
// } 
// return prefix 
// }
// console.log(prefixsum([2,4,1,5,3]));

// find largest element in nexted array isse smallest b find kar 💖

// function largestele(arr){
// let max=arr[0][0];
// for(let i=0;i<arr.length;i++){
//     for(let j=0;j<arr[i].length;j++){
//         if(arr[i][j]>max){
//             max=arr[i][j]
//         }
//     }
// }return max;
// }
// console.log(largestele([[1,2,5],[3,7,8],[15,8,9]]));

// string dsa 😊🙌🀄🤷‍♀️😎

// let s='lasithmalinga'
// console.log(s.slice(2,5)); //sit
// console.log(s.slice(-2,s.length)); //ga

// reverse string by method 🐱‍🏍

// let str='mumbai'
// let rev=''
// for(let i=str.length-1;i>=0;i--){  
//     rev=rev+str.charAt(i)
// }  
// console.log(rev);

// string pallindrom with method  yt 37.00 🐱‍🐉

// let str=prompt('enter a number')
// let rev=''
// for(let i=str.length-1;i>=0;i--){  
//     rev=rev+str.charAt(i)
// }  
//  if(rev===str){
//     console.log('palindrom');  
//  }
// else {console.log('not palindrom');}
 
 
function largestel(arr){
let max=0;
let secondmax=0
for (let i=0;i<arr.length;i++){
    if(max<arr[i]){
        secondmax=max
        max=arr[i]   
    }
    
} 
return secondmax
}
console.log(largestel([1,2,8,-9,15]));




