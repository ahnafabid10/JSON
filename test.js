//--- "HEllo World" and "True" results are coming First ----///

// fetch('https://jsonplaceholder.typicode.com/todos/1')
//       .then(response => response.json())
//       .then(json => console.log(json))

//     console.log("Hello World")
//     console.log(true)

//--- "HEllo World" > "True" results are coming First-----//

// const data =() => {
//     fetch('https://jsonplaceholder.typicode.com/todos/1')
//       .then(response => response.json())
//       .then(json => console.log(json))

//     console.log("Hello World")
//     console.log(true)
// }

// data();



// ----- "hello world" > Fetch > true----//

const data =async() => {

    const res = await fetch('https://jsonplaceholder.typicode.com/todos/1')

    console.log("Hello World")
    const json = await res.json()
    console.log(json)
    console.log(true)
}

data();



