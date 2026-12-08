import "dotenv/config";
import express from "express";
import cors from "cors";
import bookingsRoutes from "./routes/bookings.route.js";
import classTypesRoutes from "./routes/classTypes.route.js";
import instructorsRoutes from "./routes/instructors.route.js";
import membersRoutes from "./routes/members.route.js";
import sessionsRoutes from "./routes/sessions.route.js";
import errorhandler from "./errorhandling/errorhandler.js";

const app = express();
app.use(cors()); // Gør det muligt for frontend at hente data fra backend i browseren.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/bookings", bookingsRoutes); // sender alle requests med /bookings, videre til bookingsRoutes
app.use("/classTypes", classTypesRoutes); // sender alle requests med /classTypes, videre til classTypesRoutes
app.use("/instructors", instructorsRoutes); // sender alle requests med /instructors, videre til studentsRoutes
app.use("/members", membersRoutes); // sender alle requests med /members, videre til coursesRoutes
app.use("/sessions", sessionsRoutes); // sender alle requests med /sessions, videre til coursesRoutes

app.use(errorhandler);
app.listen(3000, () => {
  console.log("Server kører på http://localhost:3000");
});
