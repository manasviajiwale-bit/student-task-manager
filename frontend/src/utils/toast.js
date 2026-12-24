import { toast } from "react-toastify";

export const getToastErrorMessage = (error, fallback = "Something went wrong.") => {
  if (error?.response?.status === 401) {
    return "Your session expired. Please sign in again.";
  }

  const responseMessage = error?.response?.data?.message;
  if (typeof responseMessage === "string" && responseMessage.trim()) {
    return responseMessage;
  }
  if (error?.response) {
    return fallback;
  }
  if (error?.request || error?.code === "ERR_NETWORK") {
    return "Network error. Check your connection and try again.";
  }
  return error?.message || fallback;
};

const withToastId = (message, toastId) => ({
  toastId: toastId || message,
});

export const notifySuccess = (message, toastId) =>
  toast.success(message, withToastId(message, toastId));

export const notifyError = (error, fallback, toastId) => {
  if (error?.response?.status === 401) return;

  const message =
    typeof error === "string"
      ? error
      : getToastErrorMessage(error, fallback);
  return toast.error(message, withToastId(message, toastId));
};

export const notifyInfo = (message, toastId) =>
  toast.info(message, withToastId(message, toastId));

export const notifyPromise = (
  promise,
  { pending, success, error = "Unable to complete the request.", toastId }
) =>
  toast.promise(
    promise,
    {
      pending,
      success,
      error: {
        render({ data }) {
          return getToastErrorMessage(data, error);
        },
      },
    },
    { toastId: toastId || pending }
  );
