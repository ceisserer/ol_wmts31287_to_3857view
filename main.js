import './style.css';
import {Map, View} from 'ol';
import TileLayer from 'ol/layer/Tile';
import { capabilities } from './capabilities';
import { get } from "ol/proj";
import { register } from "ol/proj/proj4";
import proj4 from "proj4";
import WMTS from "ol/source/WMTS";
import { optionsFromCapabilities } from "ol/source/WMTS";
import OSM from "ol/source/OSM";
import WMTSCapabilities from "ol/format/WMTSCapabilities";

proj4.defs(
  "EPSG:31258",
  "+proj=tmerc +lat_0=0 +lon_0=13.3333333333333 +k=1 +x_0=450000 +y_0=-5000000 +ellps=bessel +towgs84=577.326,90.129,463.919,5.137,1.474,5.297,2.4232 +units=m +no_defs"
);
proj4.defs("EPSG:3857","+proj=merc +a=6378137 +b=6378137 +lat_ts=0 +lon_0=0 +x_0=0 +y_0=0 +k=1 +units=m +nadgrids=@null +wktext +no_defs +type=crs");
register(proj4);


const parser = new WMTSCapabilities();
const result = parser.read(capabilities);

const options = optionsFromCapabilities(result, {
  layer: "tilecache_ortho_83_99",
  matrixSet: "ortho_1983_1999_epsg31258",
  style: "default",
});

const map = new Map({
  target: 'map',
  layers: [
    new TileLayer({
      source: new OSM(),
      opacity: 0.5
    }),
    new TileLayer({
      source: new WMTS({
        ...options,
      }),
    })
  ],
  view: new View({
    center: [1542888.14, 5895678.26],
    zoom: 10,
    projection : "EPSG:3857"
  })
});


