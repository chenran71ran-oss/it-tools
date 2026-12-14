<script setup lang="ts">
import { stringify } from 'yaml';
import JSON5 from 'json5';
import type { UseValidationRule } from '@/composable/validation';
import { isNotThrowing } from '@/utils/boolean';
import { withDefaultOnError } from '@/utils/defaults';

const { t } = useI18n();
const transformer = (value: string) => withDefaultOnError(() => stringify(JSON5.parse(value)), '');

const rules: UseValidationRule<string>[] = [
  {
    validator: (value: string) => value === '' || isNotThrowing(() => stringify(JSON5.parse(value))),
    get message() { return t('common.invalid', { format: 'JSON' }) },
  },
];
</script>

<template>
  <format-transformer
    :input-label="t('common.input', { format: 'JSON' })"
    :input-placeholder="t('common.paste', { format: 'JSON' })"
    :output-label="t('common.converted', { format: 'YAML' })"
    output-language="yaml"
    :input-validation-rules="rules"
    :transformer="transformer"
  />
</template>
