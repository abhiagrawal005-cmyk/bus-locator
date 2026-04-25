import { u as ue } from "./busService-3V0pOdMT.js";
function toastSuccess(message, description) {
  ue.success(message, {
    description,
    duration: 5e3
  });
}
function toastError(message, description) {
  ue.error(message, {
    description,
    duration: 5e3
  });
}
function toastWarning(message, description) {
  ue.warning(message, {
    description,
    duration: 5e3
  });
}
export {
  toastError as a,
  toastWarning as b,
  toastSuccess as t
};
