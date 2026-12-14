<script setup lang="ts">
import JSON5 from 'json5';
import { convertArrayToCsv } from './json-to-csv.service';
import type { UseValidationRule } from '@/composable/validation';
import { withDefaultOnError } from '@/utils/defaults';

const { t } = useI18n();
function transformer(value: string) {
  return withDefaultOnError(() => {
    if (value === '') {
      return '';
    }
    return convertArrayToCsv({ array: JSON5.parse(value) });
  }, '');
}

const rules: UseValidationRule<string>[] = [
  {
    validator: (v: string) => v === '' || JSON5.parse(v),
    get message() { return t('common.invalid', { format: 'JSON' }) },
  },
];
</script>

<template>
  <format-transformer
    :input-label="t('common.input', { format: 'JSON' })"
    :input-placeholder="t('common.paste', { format: 'JSON' })"
    :output-label="t('common.converted', { format: 'CSV' })"
    :input-validation-rules="rules"
    :transformer="transformer"
  />
</template>
