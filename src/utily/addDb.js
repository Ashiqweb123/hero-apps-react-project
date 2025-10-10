import { ToastContainer, toast } from "react-toastify";
const getInstall = () => {
  const storeAppStr = localStorage.getItem("installed");

  if (storeAppStr === null || storeAppStr === "undefined") {
    return [];
  }
  try {
    const storeAppCollection = JSON.parse(storeAppStr);
    return storeAppCollection;
  } catch (e) {
    console.error("Error parsing JSON from localStorage:", e);
    return [];
  }
};
const addApp = (id) => {
  const storeApp = getInstall();
  if (storeApp.includes(id)) {
    toast.warning("😒 Sorry!!! This App is here");
  } else {
    storeApp.push(id);
    const AppData = JSON.stringify(storeApp);

    localStorage.setItem("installed", AppData);
    toast.success("😍 App install successfully");
  }
};

export { addApp, getInstall };
