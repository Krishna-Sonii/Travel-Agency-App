import { type RouteConfig, route ,layout } from "@react-router/dev/routes";

export default [
  layout("routes/admin/admin_layout.jsx",[
    route("dashboard","routes/admin/dashboard.tsx"),
])
] satisfies RouteConfig;    