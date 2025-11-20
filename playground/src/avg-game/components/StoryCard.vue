<script setup lang="ts">
// 定义接口以保证类型安全
interface StoryOption {
  label: string;
  action?: string; // 传给 AI 的动作指令
  req?: string; // 道具需求
}

interface StoryNode {
  content: string;
  image?: string;
  options: StoryOption[];
}

const props = defineProps<{
  node: StoryNode;
  inventory: string[];
}>();

const emit = defineEmits(['select']);

const isDisabled = (opt: StoryOption) => {
  if (!opt.req) return false;
  return !props.inventory.includes(opt.req);
};
</script>

<template>
  <div class="card-wrapper">
    <d-card shadow="hover" class="story-card">
      <template #header v-if="node.image">
        <img :src="node.image" class="card-image" />
      </template>
      <template #content>
        <div class="story-content">{{ node.content }}</div>
        <div class="options-list">
          <d-button
            v-for="(opt, i) in node.options"
            :key="i"
            :disabled="isDisabled(opt)"
            variant="solid"
            color="primary"
            size="sm"
            @click="emit('select', opt)"
          >
            {{ opt.label }}
            <span v-if="isDisabled(opt)" class="lock-tip">(需 {{ opt.req }})</span>
          </d-button>
        </div>
      </template>
    </d-card>
  </div>
</template>

<style scoped>
.card-wrapper { max-width: 100%; margin-top: 8px; }
.card-image { width: 100%; height: 140px; object-fit: cover; border-radius: 4px 4px 0 0; }
.story-content { font-size: 14px; line-height: 1.5; color: #252b3a; margin-bottom: 12px; }
.options-list { display: flex; flex-wrap: wrap; gap: 8px; }
.lock-tip { font-size: 12px; margin-left: 4px; opacity: 0.7; }
</style>