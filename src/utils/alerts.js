import Swal from "sweetalert2";

export const confirmUpdate = async (itemName = "this record") => {
  const result = await Swal.fire({
    title: "Save Changes?",
    text: `Update "${itemName}"?`,
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#0d9488",
    cancelButtonColor: "#64748b",
    confirmButtonText: "Yes, Update",
  });
  return result.isConfirmed;
};

export const confirmDelete = async (itemName = "this record") => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: `"${itemName}" will be permanently deleted.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#64748b",
    confirmButtonText: "Yes, Delete",
  });
  return result.isConfirmed;
};

export const confirmLogout = async () => {
  const result = await Swal.fire({
    title: "Logout?",
    text: "You will be redirected to the login page.",
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#64748b",
    confirmButtonText: "Yes, Logout",
  });
  return result.isConfirmed;
};
