const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/BusMap-iSQDDoeR.js","assets/index-DjnQsS75.js","assets/index-CZBuHzfO.css","assets/BusMap-Bvr-Ab8i.css"])))=>i.map(i=>d[i]);
import { j as jsxRuntimeExports, r as reactExports, h as LoadingSpinner, _ as __vitePreload } from "./index-DjnQsS75.js";
const BusMap = reactExports.lazy(
  () => __vitePreload(() => import("./BusMap-iSQDDoeR.js"), true ? __vite__mapDeps([0,1,2,3]) : void 0).then((m) => ({ default: m.BusMap }))
);
function MapWrapper(props) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    reactExports.Suspense,
    {
      fallback: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex h-full min-h-[300px] w-full items-center justify-center rounded-lg bg-muted/30",
          "data-ocid": "map.loading_state",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { label: "Loading map…", size: "md" })
        }
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(BusMap, { ...props })
    }
  );
}
export {
  MapWrapper as M
};
