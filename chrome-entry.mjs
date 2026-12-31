import * as __orig from "./index.mjs";
import { wrapPluginModule } from "./wrap-chrome-oauth.mjs";
const __wrapped = wrapPluginModule(__orig, { namespace: "agentrouter" });
export const AgentRouterAuthPlugin = __wrapped["AgentRouterAuthPlugin"];
export const _internal = __wrapped["_internal"];
if (typeof __wrapped.default === "function") { /* handled below */ }
export default __wrapped.default;
