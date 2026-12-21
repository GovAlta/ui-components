import { Bug4279Route } from "../../../routes/bugs/bug4279";
import type { PrRouteDefinition } from "../../route-manifest";

export default {
  type: "bug",
  id: "bug4279",
  path: "bugs/bug4279",
  component: Bug4279Route.element.type,
  title: "Bug 4279: File upload card button names",
} satisfies PrRouteDefinition;
