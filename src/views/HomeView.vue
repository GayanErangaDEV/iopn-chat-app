<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import CryptoJS from "crypto-js";
import { generatePrivateKey } from "viem/accounts";

const router = useRouter();
const showOpenInput = ref(false);
const aesKey = ref("");
const createPassword = ref("");
const showCreateInput = ref(false);
const statusMessage = ref("");

// 1. අලුත් Locker එකක් සෑදීම
const handleCreateLocker = () => {
    if (!createPassword.value) {
        statusMessage.value = "කරුණාකර රහස් Password එකක් ලබාදෙන්න.";
        return;
    }

    // අලුත්ම Private Key එකක් generate කිරීම (Viem මඟින්)
    const newPrivateKey = generatePrivateKey();

    // ඒ Private Key එක user ගේ password එකෙන් Encrypt කිරීම
    const encryptedKey = CryptoJS.AES.encrypt(
        newPrivateKey,
        createPassword.value,
    ).toString();

    // Browser එකේ ආරක්ෂිතව save කිරීම
    localStorage.setItem("encrypted_wallet", encryptedKey);

    statusMessage.value =
        "Locker එක සාර්ථකව සෑදුවා! දැන් Open Locker මඟින් එය විවෘත කරන්න.";
    showCreateInput.value = false;
    createPassword.value = "";
};

// 2. Locker එක විවෘත කිරීම
const handleOpenLocker = () => {
    if (!aesKey.value) {
        statusMessage.value = "කරුණාකර AES Key එක ඇතුළත් කරන්න.";
        return;
    }

    const encryptedData = localStorage.getItem("encrypted_wallet");
    if (!encryptedData) {
        statusMessage.value =
            "සෑදූ Locker එකක් හමුනොවුණි. පළමුව Locker එකක් සාදන්න.";
        return;
    }

    try {
        // Decrypt කර බැලීම
        const bytes = CryptoJS.AES.decrypt(encryptedData, aesKey.value);
        const decryptedPrivateKey = bytes.toString(CryptoJS.enc.Utf8);

        if (!decryptedPrivateKey || !decryptedPrivateKey.startsWith("0x")) {
            statusMessage.value = "වැරදි AES Key එකක්! නැවත උත්සාහ කරන්න.";
            return;
        }

        // සාර්ථක නම් Private Key එක temporary session එකේ තබාගෙන Locker පිටුවට යෑම
        sessionStorage.setItem("active_private_key", decryptedPrivateKey);
        router.push("/locker");
    } catch (e) {
        statusMessage.value = "Locker එක විවෘත කිරීමට නොහැක. Key එක වැරදියි.";
    }
};
</script>

<template>
    <div class="crypto-card">
        <h2>Arc Wallet Locker</h2>
        <p class="subtitle">ඔයාගේ කාසි ආරක්ෂිතව සඟවා තබන්න</p>

        <div v-if="statusMessage" class="status-box">{{ statusMessage }}</div>

        <div class="button-group-vertical">
            <!-- Create Locker Section -->
            <button
                @click="
                    showCreateInput = !showCreateInput;
                    showOpenInput = false;
                "
                class="btn btn-secondary"
            >
                + Create New Locker
            </button>

            <div v-if="showCreateInput" class="input-panel">
                <input
                    v-model="createPassword"
                    type="password"
                    placeholder="Set AES Password for new locker"
                />
                <button @click="handleCreateLocker" class="btn btn-primary">
                    Confirm & Create
                </button>
            </div>

            <!-- Open Locker Section -->
            <button
                @click="
                    showOpenInput = !showOpenInput;
                    showCreateInput = false;
                "
                class="btn btn-primary"
            >
                🔑 Open Your Locker
            </button>

            <div v-if="showOpenInput" class="input-panel">
                <label>Enter your AES Key to unlock:</label>
                <input
                    v-model="aesKey"
                    type="password"
                    placeholder="Enter AES Key..."
                />
                <button @click="handleOpenLocker" class="btn btn-success-btn">
                    Open Locker
                </button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.button-group-vertical {
    display: flex;
    flex-direction: column;
    gap: 15px;
    margin-top: 20px;
}
.input-panel {
    background: var(--bg-input);
    padding: 15px;
    border-radius: 8px;
    border: 1px solid var(--color-border);
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.status-box {
    background: rgba(29, 114, 254, 0.1);
    border-left: 4px solid var(--color-primary);
    padding: 10px;
    font-size: 13px;
    margin-bottom: 15px;
    border-radius: 4px;
}
.btn-success-btn {
    background-color: var(--color-success);
    color: #000;
    font-weight: bold;
}
</style>
