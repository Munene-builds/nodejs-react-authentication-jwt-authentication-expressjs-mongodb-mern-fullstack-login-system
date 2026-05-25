import { MailtrapClient } from "mailtrap";
import dotenv from "dotenv";

dotenv.config();



export const mailtrapClient = new MailtrapClient({
  token: "45c07d7e26f3c6a2830533251e8d8c06",
});

export const sender = {
  email: "hello@demomailtrap.co",
  name: "Hunter John",
};
