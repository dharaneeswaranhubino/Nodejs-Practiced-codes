import app from "./app.js";
import { env } from "./config/env.js";
import { connectDb } from "./config/database.js";
import "./models/task.model.js"


const startServer = async () => {
    try {
        await connectDb();
        app.listen(env.PORT, (err) => {
            if (err) {
                console.log(err);

            } else {
                console.log(`Server running on port ${env.PORT}`);

            }
        })
    } catch (err) {
        console.log(`Server connection failed with ${err}`);
        process.exit(1);
    }
}
startServer();