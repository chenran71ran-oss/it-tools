<script setup lang="ts">
import { parse as parseToml } from 'iarna-toml-esm';
import { withDefaultOnError } from '../../utils/defaults';
import { isValidToml } from './toml.services';
import type { UseValidationRule } from '@/composable/validation';

const { t } = useI18n();
const transformer = (value: string) => value === '' ? '' : withDefaultOnError(() => JSON.stringify(parseToml(value), null, 3), '');

const rules: UseValidationRule<string>[] = [
  {
    validator: isValidToml,
    get message() { return t('common.invalid', { format: 'TOML' }) },
  },
];
</script>

<template>
  <format-transformer
    :input-label="t('common.input', { format: 'TOML' })"
    :input-placeholder="t('common.paste', { format: 'TOML' })"
    :output-label="t('common.converted', { format: 'JSON' })"
    output-language="json"
    :input-validation-rules="rules"
    :transformer="transformer"
  />
</template>
