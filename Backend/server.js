import app from "./src/app.js"
import { connectToDb } from "./src/config/database.js";

async function startServer() {
    await connectToDb()

    const port = Number(process.env.PORT) || 3000
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`)
    })
}

startServer().catch((error) => {
    console.error("Failed to start server:", error)
    process.exit(1)
})

