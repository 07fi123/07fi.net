import HelloWorld from './helloWorld.mdx'

const posts = () => {
    return [
        {
            "title": "Hello World",
            "slug": "hello-world",
            "post": HelloWorld,
            "image":"https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
        },
    ];
}

const Posts = posts()

export default Posts;
