<template>
  <div id="app">
    <p class="hint">
      Drag or resize either box: edges snap to the other box and to the
      container (reference lines show while snapping).
    </p>
    <div>
      x:{{ x }} <button @click="x += 10">+</button><button @click="x -= 10">-</button>
      y:{{ y }} <button @click="y += 10">+</button><button @click="y -= 10">-</button>
      w:{{ w }} <button @click="w += 10">+</button><button @click="w -= 10">-</button>
      h:{{ h }} <button @click="h += 10">+</button><button @click="h -= 10">-</button>
      active:{{ active }}
    </div>
    <div class="parent">
      <DraggableContainer>
        <Vue3DraggableResizable
          :initW="120"
          :initH="90"
          v-model:x="x"
          v-model:y="y"
          v-model:w="w"
          v-model:h="h"
          v-model:active="active"
          :parent="true"
          class="box box-a"
        >
          A: drag / resize me
        </Vue3DraggableResizable>
        <Vue3DraggableResizable
          :initW="120"
          :initH="90"
          :x="320"
          :y="180"
          :parent="true"
          class="box box-b"
        >
          B: snap target
        </Vue3DraggableResizable>
      </DraggableContainer>
    </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue'
import Vue3DraggableResizable from './components/Vue3DraggableResizable'
import DraggableContainer from './components/DraggableContainer'

export default defineComponent({
  components: { DraggableContainer, Vue3DraggableResizable },
  data() {
    return { x: 40, y: 40, w: 120, h: 90, active: false }
  }
})
</script>

<style scoped>
.hint {
  margin-bottom: 8px;
  color: #555;
}
.parent {
  width: 560px;
  max-width: 100%;
  height: 360px;
  position: relative;
  border: 1px solid #000;
  user-select: none;
  margin-top: 8px;
  background: #fafafa;
}
.box {
  border: 1px solid #999;
  padding: 6px;
  font-size: 13px;
}
.box-a {
  background: rgba(64, 158, 255, 0.18);
}
.box-b {
  background: rgba(103, 194, 58, 0.18);
}
</style>
