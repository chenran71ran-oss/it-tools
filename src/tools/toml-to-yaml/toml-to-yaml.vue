<script setup lang="ts">
import { parse as parseToml } from 'iarna-toml-esm';
import { stringify as stringifyToYaml } from 'yaml';
import { withDefaultOnError } from '../../utils/defaults';
import { isValidToml } from '../toml-to-json/toml.services';
import type { UseValidationRule } from '@/composable/validation';

const { t } = useI18n();
const transformer = (value: string) => value.trim() === '' ? '' : withDefaultOnError(() => stringifyToYaml(parseToml(value)), '');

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
    :output-label="t('common.converted', { format: 'YAML' })"
    output-language="yaml"
    :input-validation-rules="rules"
    :transformer="transformer"
  />
</template>
