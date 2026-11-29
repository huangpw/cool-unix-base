import { computed, ref, type Ref, type ComputedRef } from "vue";
// #ifndef APP
import { defineStore } from "pinia";
// #endif

type HomeState = {
	nickname: Ref<string>;
	savedNickname: Ref<string>;
	count: Ref<number>;
	enabled: Ref<boolean>;
	progress: Ref<number>;
	greeting: ComputedRef<string>;
	loadNickname: () => void;
	saveNickname: () => boolean;
	addFive: () => void;
	resetCount: () => void;
	reset: () => void;
};

const storageKey = "cool-unix-base.nickname";

function createHomeState(): HomeState {
	const nickname = ref("");
	const savedNickname = ref("");
	const count = ref<number>(0);
	const enabled = ref(true);
	const progress = ref<number>(35);
	const greeting = computed(() =>
		savedNickname.value == "" ? "你好，欢迎开始" : `你好，${savedNickname.value}`
	);

	const loadNickname = () => {
		const value = uni.getStorageSync(storageKey);
		if (typeof value == "string") {
			nickname.value = value;
			savedNickname.value = value;
		}
	};

	const saveNickname = (): boolean => {
		const value = nickname.value.trim();
		if (value == "") {
			return false;
		}
		uni.setStorageSync(storageKey, value);
		nickname.value = value;
		savedNickname.value = value;
		return true;
	};

	const addFive = () => {
		count.value = Math.min(99, count.value + 5);
	};

	const resetCount = () => {
		count.value = 0;
	};

	const reset = () => {
		uni.removeStorageSync(storageKey);
		nickname.value = "";
		savedNickname.value = "";
		count.value = 0;
		enabled.value = true;
		progress.value = 35;
	};

	return {
		nickname,
		savedNickname,
		count,
		enabled,
		progress,
		greeting,
		loadNickname: loadNickname,
		saveNickname: saveNickname,
		addFive: addFive,
		resetCount: resetCount,
		reset: reset
	};
}

// Web / 小程序使用 Pinia 管理应用状态。
// #ifndef APP
export const useHomeStore = defineStore("home", createHomeState);
// #endif

// uni-app x 原生编译器尚不支持 npm Pinia，复用同一份状态与 action。
// #ifdef APP
const nativeHomeState = createHomeState();
export function useHomeStore(): HomeState {
	return nativeHomeState;
}
// #endif
