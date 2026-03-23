import Swal from 'sweetalert2';

export const showSuccess = (title: string, text: string) => {
  return Swal.fire({
    icon: 'success',
    title,
    text,
    confirmButtonText: 'Aceptar'
  });
};

export const showError = (title: string, text: string) => {
  return Swal.fire({
    icon: 'error',
    title,
    text,
    confirmButtonText: 'Aceptar'
  });
};

export const showConfirm = (title: string, text: string) => {
  return Swal.fire({
    icon: 'warning',
    title,
    text,
    showCancelButton: true,
    confirmButtonText: 'Sí, continuar',
    cancelButtonText: 'Cancelar'
  });
};
