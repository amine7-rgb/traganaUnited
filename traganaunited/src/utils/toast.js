import { toast } from 'react-toastify';

export const successToast = (msg, options = {}) => toast.success(`✔ ${msg}`, options);

export const errorToast = (msg, options = {}) => toast.error(`✖ ${msg}`, options);

export const infoToast = (msg, options = {}) => toast.info(`ℹ ${msg}`, options);
