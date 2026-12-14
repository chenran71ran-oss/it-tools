<script setup lang="ts">
import { stringify as stringifyToml } from 'iarna-toml-esm';
import { parse as parseYaml } from 'yaml';
import { withDefaultOnError } from '../../utils/defaults';
import type { UseValidationRule } from '@/composable/validation';

const { t } = useI18n();
const convertYamlToToml = (value: string) => [stringifyToml(parseYaml(value))].flat().join('\n').trim();

const transformer = (value: string) => value.trim() === '' ? '' : withDefaultOnError(() => convertYamlToToml(value), '');

const rules: UseValidationRule<string>[] = [
  {
    validator: (v: string) => v === '' || parseYaml(v),
    get message() { return t('common.invalid', { format: 'YAML' }) },
  },
];
</script>

<template>
  <format-transformer
    :input-label="t('common.input', { format: 'YAML' })"
    :input-placeholder="t('common.paste', { format: 'YAML' })"
    :output-label="t('common.converted', { format: 'TOML' })"
    output-language="toml"
    :input-validation-rules="rules"
    :transformer="transformer"
  />
</template>
