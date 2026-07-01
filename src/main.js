import "./assets/main.css";

import { createApp } from "vue";

import { WagmiPlugin, createConfig, http } from "wagmi";
import { VueQueryPlugin } from "@tanstack/vue-query";

import App from "./App.vue";
import router from "./router";

const opnTestnet = {
  id: 984,
  name: "OPN Testnet",
  nativeCurrency: {
    name: "IOPN",
    symbol: "IOPN",
    decimals: 18,
    rpcUrls: {
      default: { http: ["https://testnet.rpc.iopn.tech"] },
    },
    blockExplorers: {
      default: { name: "OPNScan", url: "https://Testnet.iopn.tech" }, // Explorer එකක් තියෙනවා නම් මෙතනට දාන්න පුළුවන්
    },
  },
};

const config = createConfig({
  chains: [opnTestnet],
  transports: {
    [arcTestnet.id]: http(),
  },
});

const app = createApp(App);

app.use(WagmiPlugin, { config });
app.use(VueQueryPlugin);

app.use(router);

app.mount("#app");
