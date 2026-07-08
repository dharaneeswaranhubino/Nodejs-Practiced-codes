// const isHalwaAvailable = true;
const isHalwaAvailable = false;

const waitingQueue = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isHalwaAvailable) {
        resolve("Buy 1/2Kg Halwa");
      } else {
        reject("Halwa Finished");
      }
    }, 3000);
  });
};

// PROMISE
// const buyHalwa =()=>{
//     waitingQueue()
//     .then((res)=>{
//         console.log(res);

//     })
//     .catch((err)=>{
//         console.log(err);

//     })
//     .finally(()=>{
//         console.log("Go Home");

//     })
// }

// Without ASYNC/AWAIT ===---> this below function print this "Promise { <pending> }" in the terminal because the settimeout 
//                              not finished the 3s. So it in the pending state. that why it does not wait untill the 3s and 
//                              print the pending state.
// const buyHalwa = ()=>{
//     let result = waitingQueue();
//     console.log(result);
// }

// With ASYNC/AWAIT (without try/catch) ====----> without try/catch and if the reject(false) is executed then the terminal threw the 
//                              error insted of our error message. thats why we using the try and catch methods
// const buyHalwa = async ()=>{
//     let result = await waitingQueue();
//     console.log(result);
// }

//  With ASYNC/AWAIT (with try/catch for error handling)
const buyHalwa = async ()=>{
    try{
        let result = await waitingQueue();
        console.log(result);
    }catch(err){
        console.log(err);
    }
}
buyHalwa();
