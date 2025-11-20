<template>
  <Prompt
    class="p10"
    :title="prompts.title"
    :color="prompts.color"
    :icon="prompts.icon"
    :list="prompts.list"
    :direction="ListDirection.Horizontal"
    @itemClick="onItemClick($event)"
  ></Prompt>
  <Prompt
    class="p10"
    :title="prompts.title"
    :color="prompts.color"
    :icon="prompts.icon"
    :list="prompts.list"
    :direction="ListDirection.Vertical"
    @itemClick="onItemClick($event)"
  ></Prompt>
  <Prompt
    class="p10"
    :title="promptsSub.title"
    :color="promptsSub.color"
    :icon="promptsSub.icon"
    :list="promptsSub.list"
    :direction="ListDirection.Horizontal"
    @itemClick="onItemClick($event)"
  ></Prompt>
  <Prompt class="p10" :list="listText" :direction="ListDirection.Horizontal" @itemClick="onItemClick($event)"></Prompt>
  <Prompt class="p10" :list="listIcon" :direction="ListDirection.Horizontal" @itemClick="onItemClick($event)"></Prompt>
  <Prompt class="p10" :list="listDesc" :direction="ListDirection.Horizontal" @itemClick="onItemClick($event)"></Prompt>
</template>

<script setup lang="ts">
import Prompt from '@matechat/core/Prompt/Prompt.vue';
import { ListDirection } from '@matechat/core/List';
import type { Prompt as PromptType } from '@matechat/core/Prompt/prompt-types';

const prompts = {
  title: 'Inspirational Sparks and Marvelous Tips',
  icon: 'like',
  color: 'rgb(24, 144, 255)',
  direction: 'horizontal',
  list: [
    {
      value: '1',
      label: 'Ignite Your Creativity',
      icon: 'icon-info-o',
      color: 'rgb(255, 215, 0)',
      desc: 'Got any sparks for a new project?',
    },
    {
      value: '2',
      label: 'Uncover Background Info',
      icon: 'icon-star',
      color: 'rgb(255, 215, 0)',
      desc: 'Help me understand the background of this topic.',
    },
  ],
};

const promptsSub = {
  title: 'Inspirational Sparks and Marvelous Tips',
  icon: 'like',
  color: 'rgb(24, 144, 255)',
  direction: 'horizontal',
  list: [
    {
      value: '1',
      label: 'Ignite Your Creativity',
      icon: 'icon-info-o',
      color: 'rgb(255, 215, 0)',
      subList: [
        {
          value: '1',
          label: 'Ignite Your Creativity',
          icon: 'icon-info-o',
          color: 'rgb(255, 215, 0)',
          desc: 'Got any sparks for a new project?',
        },
        {
          value: '2',
          label: 'Uncover Background Info',
          icon: 'icon-star',
          color: 'rgb(255, 215, 0)',
          desc: 'Help me understand the background of this topic.',
        },
      ],
    },
    {
      value: '2',
      label: 'Uncover Background Info',
      icon: 'icon-star',
      color: 'rgb(255, 215, 0)',
      subList: [
        {
          value: '1',
          label: 'Ignite Your Creativity',
          icon: 'icon-info-o',
          color: 'rgb(255, 215, 0)',
          desc: 'Got any sparks for a new project?',
        },
        {
          value: '2',
          label: 'Uncover Background Info',
          icon: 'icon-star',
          color: 'rgb(255, 215, 0)',
          desc: 'Help me understand the background of this topic.',
        },
      ],
    },
  ],
};

const listText = [
  {
    value: '1',
    label: 'Ignite Your Creativity',
  },
  {
    value: '2',
    label: 'Ignite Your XXX',
  },
];

const listIcon: PromptType[] = [
  {
    value: '1',
    label: 'Info Icon',
    iconConfig: {
      name: 'icon-info-o',
      color: 'rgb(255, 215, 0)',
    },
  },
  {
    value: '2',
    label: 'Star Icon',
    iconConfig: {
      name: 'icon-star',
      color: 'rgb(255, 215, 0)',
    },
  },
];

const listDesc: PromptType[] = [
  {
    value: '1',
    label: 'Icon Info',
    desc: 'icon-info-o',
  },
  {
    value: '2',
    label: 'Star',
    desc: 'icon-star',
  },
];

function onItemClick(item: PromptType) {
  console.log(item);
}
</script>

<style scoped lang="scss">
@use 'devui-theme/styles-var/devui-var.scss' as *;

.p10 {
  padding: 10px;
}
</style>
