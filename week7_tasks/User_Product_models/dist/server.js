import app from "./app.js";
import { env } from "./config/env.js";
import { db_connect } from "./config/database.js";
import "./models/User.model.js";
const startServer = async () => {
    try {
        await db_connect();
        app.listen(env.PORT, (err) => {
            if (err) {
                console.log(err);
            }
            else {
                console.log(`server running on port ${env.PORT}`);
            }
        });
    }
    catch (err) {
        console.log(`server connection failed for this port ${env.PORT}`);
        process.exit(1);
    }
};
startServer();
//# sourceMappingURL=server.js.map