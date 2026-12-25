<template>
  <div class="ratio ratio-16x9 mb-4">
    <div ref="mapRef" class="map"></div>
  </div>
</template>

<script setup lang="ts">
import { type Ref, onMounted, ref } from "vue";
import type { StationMetadata } from "./openapi";
import {
  AttributionControl,
  CircleMarker,
  LayersControl,
  MaplairMap,
  ScaleControl,
  TileLayer,
} from "maplair";
import "maplair/styles.css";

const props = defineProps<{
  dataset: string;
  stations: StationMetadata[];
}>();

const mapRef = ref(null) as Ref<HTMLElement | null>;

onMounted(() => {
  setupMap();
});

function setupMap() {
  const map = new MaplairMap(mapRef.value!, {
    attributionControl: false,
  }).fitWorld();
  new ScaleControl({ metric: true, imperial: false }).addTo(map);
  new AttributionControl({ prefix: false }).addTo(map);
  new LayersControl({
    "basemap.at": basemap(),
    "basemap.at HiDPI": basemap("bmaphidpi", "normal", "jpeg").addTo(map),
    "basemap.at Gelände": basemap("bmapgelaende", "grau", "jpeg"),
    "basemap.at Grau": basemap("bmapgrau"),
    "basemap.at Orthofoto": basemap("bmaporthofoto30cm", "normal", "jpeg"),
    OpenStreetMap: osm(),
  }).addTo(map);
  const latlngs = props.stations
    .filter(
      (station) =>
        station.lat > 47 &&
        station.lat < 50 &&
        station.lon > 9 &&
        station.lon < 18,
    )
    .map((station) =>
      new CircleMarker(
        { lat: station.lat, lng: station.lon },
        { color: "#702065", fillColor: "#702065", radius: 8 },
      )
        .bindTooltip(
          `${station.name} (${station.altitude}&thinsp;m&thinsp;ü.A.)`,
        )
        .on("click", () => {
          window.location.href = `/${props.dataset}/station/?station=${station.id}`;
        })
        .addTo(map)
        .getLatLng(),
    );
  map.fitBounds(latlngs);
}

function basemap(variant = "geolandbasemap", type = "normal", format = "png") {
  return new TileLayer(
    "https://mapsneu.wien.gv.at/basemap/{variant}/{type}/google3857/{z}/{y}/{x}.{format}",
    {
      maxZoom: 24,
      maxNativeZoom: 19,
      attribution:
        'Datenquelle: <a href="https://www.basemap.at">basemap.at</a>',
      bounds: [
        [46.35877, 8.782379],
        [49.037872, 17.189532],
      ],
      variant,
      type,
      format,
    },
  );
}

function osm() {
  return new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 24,
    maxNativeZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  });
}
</script>
