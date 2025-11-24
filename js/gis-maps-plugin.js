/**
 * Custom GIS Maps Plugin
 * A powerful plugin for embedding interactive maps with GIS features
 * Built on Leaflet.js
 */

(function(window) {
    'use strict';

    /**
     * GISMap Constructor
     * @param {string} containerId - The ID of the container element
     * @param {Object} options - Configuration options
     */
    function GISMap(containerId, options) {
        this.containerId = containerId;
        this.options = Object.assign({
            center: [51.505, -0.09],
            zoom: 13,
            minZoom: 2,
            maxZoom: 18,
            scrollWheelZoom: true,
            fullscreenControl: true,
            searchControl: false,
            layerControl: true,
            drawingTools: false,
            measureTools: false,
            tileLayer: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }, options);

        this.map = null;
        this.markers = [];
        this.layers = {};
        this.init();
    }

    /**
     * Initialize the map
     */
    GISMap.prototype.init = function() {
        // Create the map
        this.map = L.map(this.containerId, {
            center: this.options.center,
            zoom: this.options.zoom,
            minZoom: this.options.minZoom,
            maxZoom: this.options.maxZoom,
            scrollWheelZoom: this.options.scrollWheelZoom
        });

        // Add base tile layer
        this.addTileLayer();

        // Add controls
        if (this.options.fullscreenControl) {
            this.addFullscreenControl();
        }

        if (this.options.layerControl) {
            this.setupLayerControl();
        }

        if (this.options.measureTools) {
            this.addMeasureTools();
        }

        return this;
    };

    /**
     * Add tile layer to map
     */
    GISMap.prototype.addTileLayer = function(url, attribution) {
        const tileUrl = url || this.options.tileLayer;
        const tileAttribution = attribution || this.options.attribution;

        L.tileLayer(tileUrl, {
            attribution: tileAttribution,
            maxZoom: this.options.maxZoom
        }).addTo(this.map);

        return this;
    };

    /**
     * Add a marker to the map
     * @param {Array} coords - [latitude, longitude]
     * @param {Object} options - Marker options (title, popup, icon, etc.)
     */
    GISMap.prototype.addMarker = function(coords, options) {
        options = options || {};

        const markerOptions = {};
        if (options.icon) {
            markerOptions.icon = this.createCustomIcon(options.icon);
        }

        const marker = L.marker(coords, markerOptions);

        if (options.popup) {
            marker.bindPopup(options.popup);
        }

        if (options.tooltip) {
            marker.bindTooltip(options.tooltip);
        }

        marker.addTo(this.map);
        this.markers.push(marker);

        return marker;
    };

    /**
     * Add multiple markers from an array
     * @param {Array} markersData - Array of marker data [{coords, options}, ...]
     */
    GISMap.prototype.addMarkers = function(markersData) {
        markersData.forEach(function(data) {
            this.addMarker(data.coords, data.options);
        }, this);

        return this;
    };

    /**
     * Create a custom icon
     * @param {Object} iconOptions - Icon configuration
     */
    GISMap.prototype.createCustomIcon = function(iconOptions) {
        const defaults = {
            iconUrl: iconOptions.url,
            iconSize: iconOptions.size || [25, 41],
            iconAnchor: iconOptions.anchor || [12, 41],
            popupAnchor: iconOptions.popupAnchor || [1, -34],
            shadowUrl: iconOptions.shadowUrl,
            shadowSize: iconOptions.shadowSize || [41, 41]
        };

        return L.icon(defaults);
    };

    /**
     * Add a polygon to the map
     * @param {Array} coords - Array of [lat, lng] coordinates
     * @param {Object} options - Polygon styling options
     */
    GISMap.prototype.addPolygon = function(coords, options) {
        options = options || {};

        const polygon = L.polygon(coords, {
            color: options.color || '#3388ff',
            fillColor: options.fillColor || '#3388ff',
            fillOpacity: options.fillOpacity || 0.2,
            weight: options.weight || 3
        });

        if (options.popup) {
            polygon.bindPopup(options.popup);
        }

        polygon.addTo(this.map);
        return polygon;
    };

    /**
     * Add a polyline to the map
     * @param {Array} coords - Array of [lat, lng] coordinates
     * @param {Object} options - Polyline styling options
     */
    GISMap.prototype.addPolyline = function(coords, options) {
        options = options || {};

        const polyline = L.polyline(coords, {
            color: options.color || '#3388ff',
            weight: options.weight || 3,
            opacity: options.opacity || 0.7
        });

        if (options.popup) {
            polyline.bindPopup(options.popup);
        }

        polyline.addTo(this.map);
        return polyline;
    };

    /**
     * Add a circle to the map
     * @param {Array} center - [latitude, longitude]
     * @param {Number} radius - Radius in meters
     * @param {Object} options - Circle styling options
     */
    GISMap.prototype.addCircle = function(center, radius, options) {
        options = options || {};

        const circle = L.circle(center, {
            radius: radius,
            color: options.color || '#3388ff',
            fillColor: options.fillColor || '#3388ff',
            fillOpacity: options.fillOpacity || 0.2,
            weight: options.weight || 3
        });

        if (options.popup) {
            circle.bindPopup(options.popup);
        }

        circle.addTo(this.map);
        return circle;
    };

    /**
     * Add GeoJSON data to the map
     * @param {Object} geojsonData - GeoJSON data object
     * @param {Object} options - Styling and interaction options
     */
    GISMap.prototype.addGeoJSON = function(geojsonData, options) {
        options = options || {};

        const geojsonLayer = L.geoJSON(geojsonData, {
            style: options.style,
            onEachFeature: options.onEachFeature,
            pointToLayer: options.pointToLayer
        });

        geojsonLayer.addTo(this.map);
        return geojsonLayer;
    };

    /**
     * Load GeoJSON from URL
     * @param {string} url - URL to GeoJSON file
     * @param {Object} options - Styling and interaction options
     */
    GISMap.prototype.loadGeoJSON = function(url, options) {
        const self = this;

        fetch(url)
            .then(function(response) {
                return response.json();
            })
            .then(function(data) {
                self.addGeoJSON(data, options);
            })
            .catch(function(error) {
                console.error('Error loading GeoJSON:', error);
            });

        return this;
    };

    /**
     * Set map view to specific coordinates and zoom
     * @param {Array} coords - [latitude, longitude]
     * @param {Number} zoom - Zoom level
     */
    GISMap.prototype.setView = function(coords, zoom) {
        this.map.setView(coords, zoom);
        return this;
    };

    /**
     * Fit map bounds to show all markers
     */
    GISMap.prototype.fitBounds = function() {
        if (this.markers.length > 0) {
            const group = L.featureGroup(this.markers);
            this.map.fitBounds(group.getBounds().pad(0.1));
        }
        return this;
    };

    /**
     * Add fullscreen control
     */
    GISMap.prototype.addFullscreenControl = function() {
        const fullscreenBtn = L.control({position: 'topright'});
        const self = this;

        fullscreenBtn.onAdd = function() {
            const div = L.DomUtil.create('div', 'leaflet-bar leaflet-control');
            div.innerHTML = '<a href="#" class="fullscreen-control" title="Fullscreen">⛶</a>';

            L.DomEvent.on(div, 'click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                self.toggleFullscreen();
            });

            return div;
        };

        fullscreenBtn.addTo(this.map);
        return this;
    };

    /**
     * Toggle fullscreen mode
     */
    GISMap.prototype.toggleFullscreen = function() {
        const container = document.getElementById(this.containerId);

        if (!document.fullscreenElement) {
            container.requestFullscreen().catch(function(err) {
                console.error('Error attempting to enable fullscreen:', err);
            });
        } else {
            document.exitFullscreen();
        }

        const self = this;
        setTimeout(function() {
            self.map.invalidateSize();
        }, 100);

        return this;
    };

    /**
     * Setup layer control for multiple layers
     */
    GISMap.prototype.setupLayerControl = function() {
        const baseMaps = {
            "Street Map": L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors'
            }),
            "Satellite": L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
                attribution: 'Tiles &copy; Esri'
            }),
            "Terrain": L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenTopoMap contributors'
            })
        };

        this.layerControl = L.control.layers(baseMaps, this.layers).addTo(this.map);
        return this;
    };

    /**
     * Add measure tools
     */
    GISMap.prototype.addMeasureTools = function() {
        const measureBtn = L.control({position: 'topleft'});
        const self = this;

        measureBtn.onAdd = function() {
            const div = L.DomUtil.create('div', 'leaflet-bar leaflet-control');
            div.innerHTML = '<a href="#" class="measure-control" title="Measure Distance">📏</a>';

            L.DomEvent.on(div, 'click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                self.startMeasuring();
            });

            return div;
        };

        measureBtn.addTo(this.map);
        return this;
    };

    /**
     * Start measuring tool
     */
    GISMap.prototype.startMeasuring = function() {
        console.log('Measuring tool activated. Click on map to measure distances.');

        const points = [];
        let polyline = null;
        const self = this;

        function onMapClick(e) {
            points.push(e.latlng);

            if (points.length === 1) {
                L.marker(e.latlng).addTo(self.map);
            } else {
                if (polyline) {
                    self.map.removeLayer(polyline);
                }

                polyline = L.polyline(points, {color: 'red', weight: 2, dashArray: '5, 10'}).addTo(self.map);

                const distance = 0;
                for (let i = 0; i < points.length - 1; i++) {
                    distance += points[i].distanceTo(points[i + 1]);
                }

                const distanceKm = (distance / 1000).toFixed(2);
                L.marker(e.latlng)
                    .bindPopup('Distance: ' + distanceKm + ' km')
                    .addTo(self.map)
                    .openPopup();
            }
        }

        self.map.on('click', onMapClick);

        setTimeout(function() {
            self.map.off('click', onMapClick);
        }, 30000);

        return this;
    };

    /**
     * Add custom layer
     * @param {string} name - Layer name
     * @param {Object} layer - Leaflet layer object
     */
    GISMap.prototype.addLayer = function(name, layer) {
        this.layers[name] = layer;
        layer.addTo(this.map);

        if (this.layerControl) {
            this.layerControl.addOverlay(layer, name);
        }

        return this;
    };

    /**
     * Remove all markers from the map
     */
    GISMap.prototype.clearMarkers = function() {
        this.markers.forEach(function(marker) {
            this.map.removeLayer(marker);
        }, this);
        this.markers = [];
        return this;
    };

    /**
     * Get the Leaflet map instance
     */
    GISMap.prototype.getMap = function() {
        return this.map;
    };

    // Expose to global scope
    window.GISMap = GISMap;

})(window);
