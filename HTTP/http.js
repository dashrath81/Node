const http = require('http')

http.createServer((request, response) => {
    if (request.url === "/") {
        response.write("Welcome to Home Page")
    } 
    else if (request.url === "/contact") {
        response.write("Contact Page")
    } 
    else {
        response.write("404 Page Not Found")
    }

    response.end()
}).listen(3000)

console.log("Server Running on http://localhost:3000")





