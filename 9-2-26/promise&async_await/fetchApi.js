async function getData() {
  const url = "https://jsonplaceholder.typicode.com/posts/1";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result = await response.json();
    for(let key in result){
      console.log("key : ",key);
    }
    console.log(result);
    console.log("res");
    
  } catch (error) {
    console.error(error.message);
  }
}
getData();

// console.log(fetch("https://jsonplaceholder.typicode.com/posts/1"));
// fetch("https://jsonplaceholder.typicode.com/posts")
// .then((res)=>res.json())
// .then(data => console.log(data))
// .catch((err)=>{
//     console.log(err);
    
// })
