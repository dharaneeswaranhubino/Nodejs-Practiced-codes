import app from "./app.js";
import { db_connection } from "./config/database.js";
import { env } from "./config/env.js";
import { setupAssociations } from "./models/associations.js";

const startServer = async () => {
  try {
    await db_connection();
    setupAssociations();
    // console.log(env.DB_PASSWORD);

    app.listen(env.PORT, (err) => {
      if (err) {
        console.log("err: ", err);
      } else {
        console.log(`server running on port ${env.PORT}`);
      }
    });
  } catch (err) {
    console.log(`server connection failed for this port ${env.PORT}`);
    process.exit(1);
  }
};
startServer();


//TEST FLOW 
// 1. register
// 2. login
// 3. copy tokens
// 4. call protected route
// 5. wait / expire token (or fake)
// 6. call refresh
// 7. use new token
// 8. logout
// 9. try refresh again → should FAIL
// https://chatgpt.com/s/t_69c1f4309994819185f592a68115b16a

