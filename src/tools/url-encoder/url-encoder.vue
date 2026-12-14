<script setup lang="ts">
import { useCopy } from '@/composable/copy';
import { useValidation } from '@/composable/validation';
import { isNotThrowing } from '@/utils/boolean';
import { withDefaultOnError } from '@/utils/defaults';

const { t } = useI18n();
const encodeInput = ref('Hello world :)');
const encodeOutput = computed(() => withDefaultOnError(() => encodeURIComponent(encodeInput.value), ''));

const encodedValidation = useValidation({
  source: encodeInput,
  rules: [
    {
      validator: value => isNotThrowing(() => encodeURIComponent(value)),
      get message() { return t('tools.url-encoder.invalid') },
    },
  ],
});

const { copy: copyEncoded } = useCopy({ source: encodeOutput });

const decodeInput = ref('Hello%20world%20%3A)');
const decodeOutput = computed(() => withDefaultOnError(() => decodeURIComponent(decodeInput.value), ''));

const decodeValidation = useValidation({
  source: decodeInput,
  rules: [
    {
      validator: value => isNotThrowing(() => decodeURIComponent(value)),
      get message() { return t('tools.url-encoder.invalid') },
    },
  ],
});

const { copy: copyDecoded } = useCopy({ source: decodeOutput });
</script>

<template>
  <c-card :title="$t('tools.url-encoder.encode')">
    <c-input-text
      v-model:value="encodeInput"
      :label="$t('tools.url-encoder.source')"
      :validation="encodedValidation"
      multiline
      autosize
      :placeholder="$t('tools.url-encoder.encodeHint')"
      rows="2"
      mb-3
    />

    <c-input-text
      :label="$t('tools.url-encoder.encoded')"
      :value="encodeOutput"
      multiline
      autosize
      readonly
      :placeholder="$t('tools.url-encoder.encodedHint')"
      rows="2"
      mb-3
    />

    <div flex justify-center>
      <c-button @click="copyEncoded()">
        {{ $t('common.copy') }}
      </c-button>
    </div>
  </c-card>
  <c-card :title="$t('tools.url-encoder.decode')">
    <c-input-text
      v-model:value="decodeInput"
      :label="$t('tools.url-encoder.decodeSource')"
      :validation="decodeValidation"
      multiline
      autosize
      :placeholder="$t('tools.url-encoder.decodeHint')"
      rows="2"
      mb-3
    />

    <c-input-text
      :label="$t('tools.url-encoder.decoded')"
      :value="decodeOutput"
      multiline
      autosize
      readonly
      :placeholder="$t('tools.url-encoder.decodedHint')"
      rows="2"
      mb-3
    />

    <div flex justify-center>
      <c-button @click="copyDecoded()">
        {{ $t('common.copy') }}
      </c-button>
    </div>
  </c-card>
</template>
