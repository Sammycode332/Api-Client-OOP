interface Post{
    userId: number,
    id: number,
    title:string,
    body:string
}
interface User{
    id: number
    name:string
    email:string
    phone: string
}


abstract class BaseApiClient<T> {
    protected baseUrl: string
    constructor(baseUrl: string = "https://jsonplaceholder.typicode.com") {
        this.baseUrl = baseUrl
    }
    protected abstract getEndpoint(): string

    async fetchAll(): Promise <T[]>{
        const res = await fetch(this.baseUrl + this.getEndpoint())
        return res.json();
    }
    async fetchById(id: number): Promise<T>{
        const res = await fetch(this.baseUrl + this.getEndpoint() + "/" + id)
        return res.json();
    }
    async fetchAndLog(): Promise<T[]>{
        const data = await this.fetchAll()
        const endpoint = this.getEndpoint()

        const label = endpoint.replace(/^\/|\/$/g, ''); 

        console.log(`Fetched ${data.length} ${label}`);

        return data;
    }
}

class PostClient extends BaseApiClient<Post>{
    protected getEndpoint(): string{
        return "/posts"
    }
}
class UserApiClient extends BaseApiClient<User>{
    protected getEndpoint(): string{
        return "/users"
    }
}

const runApp = async (): Promise<void> => {
    const postClient = new PostClient();
    const userApiClient = new UserApiClient();
    const posts = await postClient.fetchAll()
    console.log(`First post title: ${posts[0].title}`)

    const user = await userApiClient.fetchById(1)
    console.log(`User: ${user.name} | ${user.email}`)

    // bonus
    await postClient.fetchAndLog()
    await userApiClient.fetchAndLog()
}

runApp()

