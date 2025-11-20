<script setup lang="ts">
import { ref } from 'vue';

const apiKey = ref(localStorage.getItem('matechat_api_key') || '');
// 默认使用 OpenAI 格式接口，支持 DeepSeek/Moonshot 等国内模型
const baseUrl = ref(
  localStorage.getItem('matechat_base_url') || 'https://api.deepseek.com',
);
const modelName = ref(
  localStorage.getItem('matechat_model') || 'deepseek-chat',
);

const saveConfig = () => {
  if (!apiKey.value) return alert('请输入 API Key');
  localStorage.setItem('matechat_api_key', apiKey.value);
  localStorage.setItem('matechat_base_url', baseUrl.value);
  localStorage.setItem('matechat_model', modelName.value);
  alert('配置已保存，AI 引擎已就绪！');
  // 刷新页面以应用新配置（简单粗暴但有效）
  window.location.reload();
};
</script>

<template>
  <div class="config-panel">
    <div class="panel-header">🤖 AI 引擎配置</div>
    <div class="form-row">
      <span class="label">API 地址:</span>
      <d-input v-model="baseUrl" placeholder="例如 https://api.openai.com/v1" size="sm" />
    </div>
    <div class="form-row">
      <span class="label">模型名称:</span>
      <d-input v-model="modelName" placeholder="例如 gpt-3.5-turbo" size="sm" />
    </div>
    <div class="form-row">
      <span class="label">API Key:</span>
      <d-input v-model="apiKey" type="password" placeholder="sk-..." size="sm" />
    </div>
    <d-button variant="solid" color="primary" size="sm" @click="saveConfig" style="width: 100%; margin-top: 10px;">
      保存并重置游戏
    </d-button>
  </div>
</template>

<style scoped>
.config-panel {
  padding: 16px;
  background: #fff;
  border-bottom: 1px solid #eef0f2;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.panel-header { font-weight: bold; margin-bottom: 12px; font-size: 14px; }
.form-row { display: flex; align-items: center; margin-bottom: 8px; gap: 8px; }
.label { width: 70px; font-size: 12px; color: #666; flex-shrink: 0; }
</style>