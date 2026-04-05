import { toast } from "react-toastify";

export const showSuccess=(msg)=> toast(msg)
export const showError= (msg)=> toast.error(msg);
