# ts-api-client-oop
 
A TypeScript project demonstrating core OOP principles — abstract classes, generics, interfaces, and Promise\<T\> — by building a reusable API client system that fetches real data from a REST API.
 
---
 
## Concepts Covered
 
- **Abstraction** — abstract classes and methods that define *what* must exist without specifying *how*
- **Inheritance** — child classes extending a base client and inheriting shared behavior
- **Encapsulation** — `protected` properties and methods that hide internal logic
- **Generics** — `BaseApiClient<T>` that works with any data type
- **Interfaces** — typed blueprints for API response shapes (`Post`, `User`)
- **Promise\<T\>** — async functions that return typed data from real HTTP requests
---
 
## Project Structure
 
```
src/
  postFetcher.ts       # Post + comment fetcher (enriched post exercise)
  apiClient.ts         # Abstract BaseApiClient with PostClient and UserClient
```
 
---
 
## How It Works
 
```
BaseApiClient<T>  (abstract)
├── fetchAll()         → fetches all records → Promise<T[]>
├── fetchById(id)      → fetches one record  → Promise<T>
├── fetchAndLog()      → fetches all + logs count
└── getEndpoint()      → abstract — each child provides its own URL path
 
PostClient extends BaseApiClient<Post>
└── getEndpoint() → "/posts"
 
UserApiClient extends BaseApiClient<User>
└── getEndpoint() → "/users"
```
 
---
 
## Getting Started
 
### Prerequisites
- [Deno](https://deno.land/) installed
### Run
 
```bash
deno run --allow-net src/apiClient.ts
```
 
### Expected Output
 
```
First post title: sunt aut facere repellat provident occaecati...
User: Leanne Graham | Sincere@april.biz
Fetched 100 posts
Fetched 10 users
```
 
---
 
## API Used
 
[JSONPlaceholder](https://jsonplaceholder.typicode.com) — a free fake REST API for testing and prototyping.
 
| Endpoint | Description |
|---|---|
| `/posts` | Returns 100 posts |
| `/posts/:id` | Returns a single post |
| `/users` | Returns 10 users |
| `/users/:id` | Returns a single user |
 
---
 
## Key Code Example
 
```typescript
abstract class BaseApiClient<T> {
  protected baseUrl: string
 
  constructor(baseUrl: string = "https://jsonplaceholder.typicode.com") {
    this.baseUrl = baseUrl
  }
 
  protected abstract getEndpoint(): string
 
  async fetchAll(): Promise<T[]> {
    const res = await fetch(this.baseUrl + this.getEndpoint())
    return res.json()
  }
 
  async fetchById(id: number): Promise<T> {
    const res = await fetch(this.baseUrl + this.getEndpoint() + "/" + id)
    return res.json()
  }
}
 
class PostClient extends BaseApiClient<Post> {
  protected getEndpoint(): string {
    return "/posts"
  }
}
```
 
---
 
## Author
 
Built as part of a TypeScript + OOP learning exercise at **Nithub HatchDev**.