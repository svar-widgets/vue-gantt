<script setup>
defineOptions({ inheritAttrs: false });

import { inject } from "vue";

const props = defineProps({
	row: {},
	column: {},
	cell: {},
	onaction: { type: Function },
});

const api = inject("gantt-store");
</script>

<template>
	<component
		v-if="cell._cell"
		:is="cell._cell"
		:api="api"
		:row="row"
		:column="column"
		:cell="cell"
		:onaction="onaction"
	/>
</template>
