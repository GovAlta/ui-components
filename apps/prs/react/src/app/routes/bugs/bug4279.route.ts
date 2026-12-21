import { Route } from "../../route";

export const route: Route = {
  path: "bug4279",
  label: "Bug 4279: File upload card button names",
  description:
    "Every Remove button was named \"Remove\", so a list of files could not be navigated by button name. Remove and Cancel are now named after their file in the uploaded, uploading, and error states.",
  page: () => import("../../../routes/bugs/bug4279"),
};
