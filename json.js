fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => console.log(json))
      

    const loadPost = () =>{
        const url = 'https://jsonplaceholder.typicode.com/posts';

        fetch(url)
        .then(res => res.json())
        .then(json => displayPost(json))
    }

    const displayPost = (posts) => {
        console.log(posts)
    }