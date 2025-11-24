# Custom GIS Maps Plugin Guide

A powerful and flexible GIS mapping plugin for Jekyll websites, built on Leaflet.js.

## Features

- 🗺️ **Interactive Maps** - Pan, zoom, and interact with map elements
- 📍 **Multiple Markers** - Add single or multiple markers with custom icons
- 🔷 **Shapes & Polygons** - Draw polygons, polylines, and circles
- 📊 **GeoJSON Support** - Load and display GeoJSON data
- 🎛️ **Layer Control** - Switch between different base maps (Street, Satellite, Terrain)
- 🖥️ **Fullscreen Mode** - View maps in fullscreen
- 📏 **Measure Tools** - Calculate distances between points
- 📱 **Responsive Design** - Works on all devices and screen sizes
- 💬 **Custom Popups & Tooltips** - Rich content in popups
- ⚡ **Easy Integration** - Simple Jekyll include for quick embedding

## Installation

The plugin is already integrated into your Jekyll site. The following files have been added:

- `/js/gis-maps-plugin.js` - Main plugin JavaScript
- `/css/gis-maps.css` - Plugin styles
- `/_includes/gis-map.html` - Jekyll include for easy embedding
- `/maps-demo.html` - Live demo page

Dependencies (Leaflet.js) are loaded from CDN in `_includes/head.html`.

## Quick Start

### Method 1: Using Jekyll Include (Easiest)

Add this to any page or post:

```liquid
{% include gis-map.html
   id="myMap"
   height="500px"
   center="[40.7128, -74.0060]"
   zoom="12"
%}
```

### Method 2: Using JavaScript Directly

Add a container to your HTML:

```html
<div class="gis-map-container">
    <div id="myMap" class="gis-map"></div>
</div>
```

Initialize the map with JavaScript:

```javascript
var map = new GISMap('myMap', {
    center: [40.7128, -74.0060],
    zoom: 12
});
```

## Configuration Options

### Jekyll Include Parameters

| Parameter | Default | Description |
|-----------|---------|-------------|
| `id` | "gisMap" | Unique ID for the map container |
| `height` | "500px" | Height of the map container |
| `center` | [51.505, -0.09] | Map center coordinates [lat, lng] |
| `zoom` | 13 | Initial zoom level (1-18) |
| `scrollWheelZoom` | true | Enable/disable scroll wheel zoom |
| `fullscreenControl` | true | Show fullscreen button |
| `layerControl` | true | Show layer switcher |
| `measureTools` | false | Enable distance measurement tools |
| `markers` | null | JSON array of markers to add |
| `geojson_url` | null | URL to GeoJSON file to load |
| `fit_bounds` | false | Auto-fit map to show all markers |

### JavaScript Configuration Options

```javascript
var map = new GISMap('mapId', {
    center: [51.505, -0.09],        // Map center [lat, lng]
    zoom: 13,                        // Zoom level
    minZoom: 2,                      // Minimum zoom level
    maxZoom: 18,                     // Maximum zoom level
    scrollWheelZoom: true,           // Enable scroll wheel zoom
    fullscreenControl: true,         // Show fullscreen button
    layerControl: true,              // Show layer switcher
    measureTools: false,             // Enable measure tools
    tileLayer: 'https://...',        // Custom tile layer URL
    attribution: '© Contributors'    // Map attribution
});
```

## Usage Examples

### Adding Markers

**Single Marker:**

```javascript
map.addMarker([40.7128, -74.0060], {
    popup: '<b>New York City</b><br>The Big Apple',
    tooltip: 'NYC'
});
```

**Multiple Markers:**

```javascript
var markers = [
    {
        coords: [40.7128, -74.0060],
        options: {popup: 'New York City'}
    },
    {
        coords: [34.0522, -118.2437],
        options: {popup: 'Los Angeles'}
    }
];

map.addMarkers(markers);
```

**Custom Icon:**

```javascript
map.addMarker([40.7128, -74.0060], {
    popup: 'Custom marker',
    icon: {
        url: '/img/custom-marker.png',
        size: [32, 32],
        anchor: [16, 32]
    }
});
```

### Adding Shapes

**Polygon:**

```javascript
map.addPolygon([
    [40.7128, -74.0060],
    [40.7228, -74.0060],
    [40.7228, -73.9960],
    [40.7128, -73.9960]
], {
    color: '#ff0000',
    fillColor: '#ff0000',
    fillOpacity: 0.3,
    popup: 'Custom Area'
});
```

**Polyline:**

```javascript
map.addPolyline([
    [40.7128, -74.0060],
    [40.7489, -73.9680],
    [40.7829, -73.9654]
], {
    color: '#0000ff',
    weight: 4,
    popup: 'Route'
});
```

**Circle:**

```javascript
map.addCircle([40.7128, -74.0060], 1000, {
    color: '#00ff00',
    fillOpacity: 0.2,
    popup: '1km radius'
});
```

### Working with GeoJSON

**Load from URL:**

```javascript
map.loadGeoJSON('/data/regions.geojson', {
    style: function(feature) {
        return {
            color: feature.properties.color,
            weight: 2
        };
    },
    onEachFeature: function(feature, layer) {
        if (feature.properties && feature.properties.name) {
            layer.bindPopup(feature.properties.name);
        }
    }
});
```

**Add GeoJSON directly:**

```javascript
var geojsonData = {
    "type": "FeatureCollection",
    "features": [...]
};

map.addGeoJSON(geojsonData);
```

### Map Controls

**Fit Bounds:**

```javascript
// Automatically adjust view to show all markers
map.fitBounds();
```

**Set View:**

```javascript
// Set specific view
map.setView([40.7128, -74.0060], 15);
```

**Clear Markers:**

```javascript
// Remove all markers
map.clearMarkers();
```

**Access Leaflet Instance:**

```javascript
// Get raw Leaflet map for advanced usage
var leafletMap = map.getMap();
```

## Advanced Features

### Using Layer Control

The layer control allows users to switch between different base maps:

- **Street Map** - Standard OpenStreetMap
- **Satellite** - Satellite imagery from ESRI
- **Terrain** - Topographic map from OpenTopoMap

### Measure Tool

Enable the measure tool to allow distance calculations:

```javascript
var map = new GISMap('myMap', {
    measureTools: true
});
```

Users click the 📏 button and then click points on the map to measure distances.

### Fullscreen Mode

Click the ⛶ button to enter fullscreen mode. Press ESC to exit.

### Custom Layers

Add your own overlay layers:

```javascript
var customLayer = L.layerGroup([...]);
map.addLayer('My Layer', customLayer);
```

## Styling

The plugin includes comprehensive CSS styling with:

- Responsive breakpoints for mobile devices
- Dark mode support (automatic based on system preferences)
- Custom popup and tooltip styles
- Print-friendly styles
- Accessibility improvements

### Custom Styling

Override default styles in your CSS:

```css
.gis-map-container {
    border-radius: 12px;
    box-shadow: 0 8px 16px rgba(0,0,0,0.2);
}

.leaflet-popup-content-wrapper {
    background: #f0f0f0;
}
```

### Size Classes

Use predefined size classes:

```html
<div class="gis-map-container small">...</div>
<div class="gis-map-container large">...</div>
<div class="gis-map-container fullheight">...</div>
```

## Examples in Posts/Pages

### Example 1: Simple Map

```liquid
---
layout: post
title: "My Location"
---

Check out my location on the map:

{% include gis-map.html
   id="locationMap"
   center="[40.7128, -74.0060]"
   zoom="15"
   height="400px"
%}
```

### Example 2: Multiple Locations

```liquid
{% include gis-map.html
   id="citiesMap"
   center="[39.8283, -98.5795]"
   zoom="4"
   height="600px"
   markers='[
      {"coords": [40.7128, -74.0060], "options": {"popup": "NYC"}},
      {"coords": [34.0522, -118.2437], "options": {"popup": "LA"}}
   ]'
   fit_bounds=true
%}
```

### Example 3: With All Features

```liquid
{% include gis-map.html
   id="fullMap"
   center="[51.505, -0.09]"
   zoom="12"
   height="700px"
   layerControl=true
   measureTools=true
   fullscreenControl=true
%}

<script>
// Access the map instance
var myMap = window.map_fullMap;

// Add custom markers
myMap.addMarker([51.505, -0.09], {
    popup: '<h3>London</h3><p>Capital of England</p>'
});
</script>
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Demo

Visit the [Maps Demo Page](/maps-demo.html) to see all features in action.

## Troubleshooting

### Map not displaying

1. Check browser console for errors
2. Ensure container has a defined height
3. Verify Leaflet.js is loaded before the plugin

### Markers not showing

1. Check coordinate format [latitude, longitude]
2. Verify coordinates are valid numbers
3. Check zoom level is appropriate

### Fullscreen not working

1. Fullscreen API requires user interaction
2. Some browsers restrict fullscreen on iframes
3. Check browser permissions

## License

This plugin uses Leaflet.js which is licensed under BSD-2-Clause.

## Support

For issues or questions:
1. Check the [demo page](/maps-demo.html)
2. Review this guide
3. Check Leaflet.js documentation: https://leafletjs.com/

## Credits

- Built on [Leaflet.js](https://leafletjs.com/)
- Map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- Satellite imagery © [Esri](https://www.esri.com/)
- Terrain data © [OpenTopoMap](https://opentopomap.org/)
