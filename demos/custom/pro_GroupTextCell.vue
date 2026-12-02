<script setup>
defineOptions({ inheritAttrs: false });

import { inject, computed } from "vue";
import { subscribeLater } from "@svar-ui/lib-vue";

const props = defineProps({
	row: {},
	api: {},
});

const _ = inject("wx-i18n").getGroup("gantt");
const groupBy = subscribeLater(() => props.api?.getReactiveState()?.groupBy);
const $groupBy = computed(() => groupBy().value);

const isGroup = computed(() => $groupBy.value?.field && props.row.$group);

const groupValue = computed(() => {
	if (!isGroup.value) return undefined;
	const priorityMap = { 1: "low", 2: "medium", 3: "high" };
	let value = props.row.$groupValue;
	if (value && $groupBy.value.field === "priority") {
		value = priorityMap[value];
	}
	return value;
});
</script>

<template>
	<template v-if="isGroup">
		<template v-if="row.$groupValue === '$ungrouped'">
			{{ _("Ungrouped") }}
		</template>
		<div v-else class="group">
			{{ $groupBy.field }}: {{ groupValue }}
		</div>
	</template>
	<template v-else>
		{{ row.text }}
	</template>
</template>

<style scoped>
.group {
	text-transform: capitalize;
}
</style>
