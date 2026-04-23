import { toast } from 'react-toastify';

const baseConfig = {
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  className: 'premium-toast',
};

export const successToast = (msg) =>
  toast.success(msg, {
    ...baseConfig,
    className: 'premium-toast premium-toast--success',
  });

export const errorToast = (msg) =>
  toast.error(msg, {
    ...baseConfig,
    className: 'premium-toast premium-toast--error',
  });

export const infoToast = (msg) =>
  toast.info(msg, {
    ...baseConfig,
    className: 'premium-toast premium-toast--info',
  });
