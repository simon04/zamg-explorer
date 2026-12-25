<template>
  <h2>{{ props.datasets.length }} Datasets</h2>
  <table class="table">
    <tr v-for="[dataset, k] in datasets">
      <th>
        {{ dataset }}
        <template v-if="hasPages(dataset)">
          <a
            class="ms-2 btn btn-sm btn-outline-secondary"
            :href="href(dataset, 'stations')"
          >
            Stationen
          </a>
          <a
            class="ms-2 btn btn-sm btn-outline-secondary"
            :href="href(dataset, 'parameters')"
          >
            Parameter
          </a>
        </template>
      </th>
      <td>{{ k.type }}</td>
      <td>{{ k.mode }}</td>
      <td>{{ k.response_formats.join(", ") }}</td>
    </tr>
  </table>
</template>

<script setup lang="ts">
import { HISTORICAL_DATASETS, type Dataset } from "./openapi";

const props = defineProps<{
  datasets: [string, Dataset][];
}>();

const prefix = "/station/historical/";

function hasPages(key: string): boolean {
  return (
    key.startsWith(prefix) &&
    HISTORICAL_DATASETS.includes(key.slice(prefix.length))
  );
}

function href(key: string, page: string): string {
  const dataset = key.slice(prefix.length);
  return `/${dataset}/${page}/`;
}
</script>
