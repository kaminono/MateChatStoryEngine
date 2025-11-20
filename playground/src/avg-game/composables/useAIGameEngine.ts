import { ref } from 'vue';

export function useAIGameEngine() {
  const inventory = ref<string[]>([]);
  const loading = ref(false);

  // 初始状态：冷启动节点
  const currentNode = ref<any>({
    content:
      '【系统】连接建立。这里是 MateChat 虚拟实境。你可以配置上方的 AI Key 开启无限冒险，或者直接开始探索。',
    options: [
      { label: '开始探索 (需配置Key)', action: 'start' },
      { label: '检查背包', action: 'check_bag' },
    ],
  });

  // 核心：调用 AI
  const fetchAIStory = async (userAction: string) => {
    const apiKey = localStorage.getItem('matechat_api_key');
    const baseUrl = localStorage.getItem('matechat_base_url');
    const model = localStorage.getItem('matechat_model') || 'gpt-3.5-turbo';

    if (!apiKey) {
      currentNode.value = {
        content: '⚠️ 错误：未检测到 API Key，无法生成剧情。请在上方配置。',
        options: [{ label: '我已配置，重试', action: 'retry' }],
      };
      return;
    }

    loading.value = true;

    // Prompt 优化：强制 JSON 结构
    const systemPrompt = `
      你是一个文字冒险游戏的 DM。
      当前玩家背包: [${inventory.value.join(', ')}]。
      玩家操作: "${userAction}"。
      
      请继续生成剧情，必须严格返回以下 JSON 格式 (不要用 markdown code block)：
      {
        "content": "剧情描述(50字左右)",
        "image": "可选项，根据剧情生成一张 https://picsum.photos/300/150?random=数字 的图片链接",
        "options": [
          { "label": "选项1", "action": "简短意图" },
          { "label": "选项2", "action": "简短意图" }
        ],
        "loot": "如果获得物品则填物品名，否则null"
      }
    `;

    try {
      const res = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: model,
          messages: [{ role: 'system', content: systemPrompt }],
          temperature: 0.7,
        }),
      });

      if (!res.ok) throw new Error(`API Error: ${res.status}`);

      const data = await res.json();
      let rawContent = data.choices[0].message.content;

      // 清洗 markdown 标记，防止 AI 输出 ```json ... ```
      rawContent = rawContent
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim();

      const storyData = JSON.parse(rawContent);

      // 处理掉落物
      if (storyData.loot && !inventory.value.includes(storyData.loot)) {
        inventory.value.push(storyData.loot);
        storyData.content += ` (你获得了: ${storyData.loot})`;
      }

      currentNode.value = storyData;
    } catch (e) {
      console.error(e);
      currentNode.value = {
        content: `🌌 信号干扰: ${e instanceof Error ? e.message : '未知错误'}`,
        options: [{ label: '重试', action: 'retry' }],
      };
    } finally {
      loading.value = false;
    }
  };

  const handleOption = (opt: any) => {
    if (opt.action === 'check_bag') {
      alert(
        `背包物品: ${inventory.value.length ? inventory.value.join(', ') : '空'}`,
      );
      return;
    }
    // 将用户的选项 label 作为 Prompt 发送
    fetchAIStory(opt.label);
  };

  return { currentNode, inventory, loading, handleOption };
}
