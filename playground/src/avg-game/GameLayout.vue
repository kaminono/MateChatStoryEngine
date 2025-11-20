<script setup lang="ts">
import { nextTick, ref, watch } from 'vue';

import logoUrl from '../assets/logo.svg';
import ConfigPanel from './components/ConfigPanel.vue';
import StoryCard from './components/StoryCard.vue';
import { useAIGameEngine } from './composables/useAIGameEngine';

// --- 引擎初始化 ---
const { currentNode, inventory, loading, handleOption } = useAIGameEngine();
const messages = ref<any[]>([]);
const inputValue = ref('');
const activeTab = ref('status'); // 左侧面板 Tab 状态

// --- 监听逻辑 ---
watch(
  currentNode,
  async (newNode) => {
    await nextTick();
    messages.value.push({
      id: Date.now(),
      role: 'admin',
      type: 'game_node',
      data: newNode,
    });
  },
  { immediate: true },
);

watch(loading, (val) => {
  if (val) {
    messages.value.push({
      id: 'loading',
      role: 'admin',
      type: 'text',
      content: '🎲 命运计算中...',
    });
  } else {
    messages.value = messages.value.filter((m) => m.id !== 'loading');
  }
});

// --- 交互处理 ---
const onSelect = (opt: any) => {
  messages.value.push({ id: Date.now(), role: 'user', content: opt.label });
  handleOption(opt);
};

const onInputSubmit = (val: string) => {
  if (!val.trim()) return;
  messages.value.push({ id: Date.now(), role: 'user', content: val });
  handleOption({ label: val }); // 支持自然语言指令
  inputValue.value = '';
};

// 快捷指令
const quickActions = [
  { icon: 'icon-refresh', text: '重置', action: 'reset' },
  { icon: 'icon-search', text: '查看状态', action: 'check_bag' },
  { icon: 'icon-help', text: '求助 AI', action: 'help' },
];

const handleQuickAction = (action: string) => {
  if (action === 'reset') {
    messages.value = [];
    handleOption({ action: 'reset' });
  } else if (action === 'check_bag') {
    activeTab.value = 'inventory'; // 切换左侧 Tab
  } else {
    onInputSubmit('如果不使用道具，我该怎么办？');
  }
};
</script>

<template>
  <div class="engine-dashboard">
    
    <aside class="dashboard-sidebar">
      <div class="brand-area">
        <img :src="logoUrl" class="brand-logo" />
        <h2 class="brand-title">Story Engine</h2>
      </div>

      <div class="sidebar-content">
        <d-tabs v-model="activeTab" type="tabs">
          
          <d-tab id="status" title="冒险状态">
            <div class="panel-inner">
              <d-card class="player-card">
                <template #content>
                  <div class="player-info">
                    <d-avatar name="Player" width="48" height="48"></d-avatar>
                    <div>
                      <div class="player-name">冒险者 No.1</div>
                      <d-tag type="success" size="sm">状态: 正常</d-tag>
                    </div>
                  </div>
                </template>
              </d-card>

              <div class="inventory-section">
                <h4 class="section-title">🎒 物品清单 ({{ inventory.length }})</h4>
                <div class="inventory-grid">
                  <div v-for="item in inventory" :key="item" class="item-slot" title="点击查看详情">
                    <div class="item-icon">📦</div>
                    <span class="item-name">{{ item }}</span>
                  </div>
                  <div v-if="inventory.length === 0" class="empty-slot">
                    背包是空的
                  </div>
                </div>
              </div>
            </div>
          </d-tab>

          <d-tab id="config" title="AI 引擎">
            <div class="panel-inner">
              <ConfigPanel />
            </div>
          </d-tab>
        </d-tabs>
      </div>
      
      <div class="sidebar-footer">
        <small>Powered by MateChat & DevUI</small>
      </div>
    </aside>

    <main class="stage-area">
      <McLayout class="matechat-override">
        
        <McHeader :logo-img="logoUrl" title="当前场景: 源码森林">
          <template #operationArea>
             <div class="stage-status">
               <span class="status-dot" :class="{ 'online': !loading }"></span>
               {{ loading ? 'AI 生成中...' : 'AI 就绪' }}
             </div>
          </template>
        </McHeader>

        <McLayoutContent class="stage-content">
          <div class="message-stream">
            <template v-for="msg in messages" :key="msg.id">
              
              <div v-if="msg.type === 'game_node'" class="story-node-wrapper">
                <StoryCard 
                  :node="msg.data" 
                  :inventory="inventory"
                  @select="onSelect"
                />
              </div>

              <McBubble
                v-else
                :content="msg.content"
                :align="msg.role === 'user' ? 'right' : 'left'"
                :loading="msg.id === 'loading'"
                :avatar-config="{ 
                  imgSrc: msg.role === 'user' 
                    ? 'https://matechat.gitcode.com/png/demo/userAvatar.svg' 
                    : logoUrl 
                }"
              ></McBubble>
            </template>
          </div>
        </McLayoutContent>

        <McLayoutSender class="stage-sender">
          <McInput 
            :value="inputValue" 
            placeholder="输入指令或与 AI 对话..." 
            :maxLength="1000"
            @change="(v: any) => inputValue = v"
            @submit="onInputSubmit"
          >
            <template #extra>
              <div class="sender-actions">
                <div class="quick-btns">
                  <d-button 
                    v-for="btn in quickActions" 
                    :key="btn.text"
                    variant="text" 
                    size="sm"
                    :icon="btn.icon"
                    @click="handleQuickAction(btn.action)"
                  >
                    {{ btn.text }}
                  </d-button>
                </div>
                <div class="char-count">{{ inputValue.length }}/1000</div>
              </div>
            </template>
          </McInput>
        </McLayoutSender>

      </McLayout>
    </main>
  </div>
</template>

<style scoped>
/* --- 整体布局 --- */
.engine-dashboard {
  display: flex;
  height: 100vh;
  width: 100%;
  background: #f0f2f5;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;
}

/* --- 左侧仪表盘 --- */
.dashboard-sidebar {
  width: 320px;
  background: #fff;
  border-right: 1px solid #eef0f2;
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 12px rgba(0,0,0,0.03);
  z-index: 10;
}

.brand-area {
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid #f6f6f6;
}
.brand-logo { width: 32px; height: 32px; }
.brand-title { font-size: 18px; font-weight: 600; color: #252b3a; margin: 0; }

.sidebar-content { flex: 1; overflow-y: auto; }
.panel-inner { padding: 16px; }

.player-card { margin-bottom: 20px; }
.player-info { display: flex; gap: 12px; align-items: center; }
.player-name { font-weight: bold; font-size: 14px; margin-bottom: 4px; }

.section-title { font-size: 13px; color: #888; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.5px; }

.inventory-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.item-slot { 
  background: #f8f9fa; 
  border: 1px solid #eee; 
  border-radius: 8px; 
  padding: 10px; 
  text-align: center; 
  cursor: pointer; 
  transition: all 0.2s; 
}
.item-slot:hover { background: #eef2ff; border-color: #5e7ce0; transform: translateY(-2px); }
.item-icon { font-size: 20px; margin-bottom: 4px; }
.item-name { font-size: 12px; color: #555; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.empty-slot { grid-column: span 3; text-align: center; color: #ccc; font-size: 12px; padding: 20px; border: 1px dashed #ddd; border-radius: 8px; }

.sidebar-footer { padding: 10px 20px; border-top: 1px solid #eee; color: #999; font-size: 12px; text-align: center; }

/* --- 右侧舞台 --- */
.stage-area { flex: 1; height: 100%; overflow: hidden; position: relative; }

/* 覆盖 MateChat 默认样式以适应全屏 */
.matechat-override { height: 100% !important; background-color: #f3f6f8; }

.stage-status { font-size: 12px; color: #666; display: flex; align-items: center; gap: 6px; }
.status-dot { width: 8px; height: 8px; background: #ccc; border-radius: 50%; }
.status-dot.online { background: #3ac295; box-shadow: 0 0 4px #3ac295; }

.stage-content { padding: 20px 40px; } /* 加宽内边距，更有电影感 */
.message-stream { display: flex; flex-direction: column; gap: 24px; max-width: 800px; margin: 0 auto; }

.story-node-wrapper { width: 100%; display: flex; justify-content: flex-start; }

/* 输入框区域定制 */
.stage-sender { background: #fff; border-top: 1px solid #eef0f2; padding: 10px 20px; }
.sender-actions { display: flex; justify-content: space-between; align-items: center; padding-top: 8px; }
.quick-btns { display: flex; gap: 8px; }
.char-count { font-size: 12px; color: #999; }
</style>