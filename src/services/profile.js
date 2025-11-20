const { default: useAccountStore } = require("@/stores/useAccountStore");

export const token = useAccountStore.getState().token;
