<script setup>
defineOptions({ inheritAttrs: false });

import { inject } from "vue";

const props = defineProps({
	row: {},
	column: {},
	onaction: { type: Function },
});

const api = inject("gantt-store");
</script>

<template>
	<component
		v-if="column._cell"
		:is="column._cell"
		:row="row"
		:column="column"
		:onaction="onaction"
		:api="api"
	/>
</template>
