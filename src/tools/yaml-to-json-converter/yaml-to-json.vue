<script setup lang="ts">
import { parse as parseYaml } from 'yaml';
import type { UseValidationRule } from '@/composable/validation';
import { isNotThrowing } from '@/utils/boolean';
import { withDefaultOnError } from '@/utils/defaults';

const { t } = useI18n();
function transformer(value: string) {
  return withDefaultOnError(() => {
    const obj = parseYaml(value, { merge: true });
    return obj ? JSON.stringify(obj, null, 3) : '';
  }, '');
}

const rules: UseValidationRule<string>[] = [
  {
    validator: (value: string) => isNotThrowing(() => parseYaml(value)),
    get message() { return t('common.invalid', { format: 'YAML' }) },
  },
];
</script>

<template>
  <format-transformer
    :input-label="t('common.input', { format: 'YAML' })"
    :input-placeholder="t('common.paste', { format: 'YAML' })"
    :output-label="t('common.converted', { format: 'JSON' })"
    output-language="json"
    :input-validation-rules="rules"
    :transformer="transformer"
  />
</template>
