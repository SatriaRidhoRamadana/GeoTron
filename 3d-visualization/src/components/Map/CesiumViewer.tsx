
import { useEffect, useRef, useState } from "react";

import {
    Viewer,
    Ion,
    Cartesian3,
    Terrain,
    Color,
    ScreenSpaceEventHandler,
    ScreenSpaceEventType,
    VerticalOrigin,
    HeightReference,
    LabelStyle
} from "cesium";

import "cesium/Build/Cesium/Widgets/widgets.css";

import {
    locations,
    type LocationData
} from "../../data/locations";

function CesiumViewer() {
    const mapRef = useRef<HTMLDivElement>(null);

    const [selectedLocation, setSelectedLocation] =
        useState<LocationData | null>(null);

    useEffect(() => {
        if (!mapRef.current) return;

        Ion.defaultAccessToken =
            import.meta.env.VITE_CESIUM_ION_TOKEN;

        const viewer = new Viewer(mapRef.current, {
            terrain: Terrain.fromWorldTerrain(),

            animation: false,
            timeline: false,
            geocoder: false,
            sceneModePicker: false,
            navigationHelpButton: true,
            baseLayerPicker: true,
            fullscreenButton: true,
            homeButton: true,

            // Hindari panel informasi bawaan Cesium
            infoBox: false,
            selectionIndicator: false
        });

        // Pengaturan terrain 3D
        viewer.scene.globe.depthTestAgainstTerrain = true;
        viewer.scene.verticalExaggeration = 1.8;

        // Membuat marker lokasi
        locations.forEach((location) => {
            const isVolcano =
                location.type === "gunung-api";

            viewer.entities.add({
                id: `location-${location.id}`,

                name: location.name,

                position: Cartesian3.fromDegrees(
                    location.longitude,
                    location.latitude
                ),

                point: {
                    pixelSize: 15,

                    color: isVolcano
                        ? Color.RED
                        : Color.ORANGE,

                    outlineColor: Color.WHITE,
                    outlineWidth: 3,

                    heightReference:
                        HeightReference.CLAMP_TO_GROUND,

                    disableDepthTestDistance:
                        Number.POSITIVE_INFINITY
                },

                label: {
                    text: location.name,
                    font: "14px sans-serif",

                    fillColor: Color.WHITE,
                    outlineColor: Color.BLACK,
                    outlineWidth: 3,

                    style: LabelStyle.FILL_AND_OUTLINE,

                    pixelOffset: new Cartesian3(0, -25, 0),

                    verticalOrigin:
                        VerticalOrigin.BOTTOM,

                    heightReference:
                        HeightReference.CLAMP_TO_GROUND,

                    disableDepthTestDistance:
                        Number.POSITIVE_INFINITY
                }
            });
        });

        // Fokus kamera untuk menguji relief Gunung Merapi
        viewer.camera.flyTo({
            destination: Cartesian3.fromDegrees(
                110.446,
                -7.54,
                45000
            ),

            orientation: {
                heading: 0,
                pitch: -30 * Math.PI / 180,
                roll: 0
            },

            duration: 3
        });

        // Event ketika marker diklik
        const handler = new ScreenSpaceEventHandler(
            viewer.scene.canvas
        );

        handler.setInputAction((movement: { position: any }) => {
            const picked = viewer.scene.pick(
                movement.position
            );

            const pickedId = picked?.id?.id;

            const location = locations.find(
                (item) =>
                    `location-${item.id}` === pickedId
            );

            // Tampilkan informasi lokasi
            // Klik area kosong untuk menutup panel
            setSelectedLocation(location ?? null);

        }, ScreenSpaceEventType.LEFT_CLICK);

        return () => {
            handler.destroy();

            if (!viewer.isDestroyed()) {
                viewer.destroy();
            }
        };

    }, []);

    return (
        <div
            style={{
                width: "100%",
                height: "100vh",
                position: "relative",
                overflow: "hidden"
            }}
        >
            <div
                ref={mapRef}
                style={{
                    width: "100%",
                    height: "100%"
                }}
            />

            {/* Panel informasi lokasi */}
            {selectedLocation && (
                <div
                    style={{
                        position: "absolute",
                        top: "20px",
                        right: "20px",
                        width: "300px",
                        padding: "20px",
                        background: "#101827",
                        color: "white",
                        border: "1px solid #334155",
                        borderRadius: "12px",
                        boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
                        zIndex: 10
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                        }}
                    >
                        <h3 style={{ margin: 0 }}>
                            Informasi Lokasi
                        </h3>

                        <button
                            onClick={() =>
                                setSelectedLocation(null)
                            }
                            style={{
                                background: "transparent",
                                color: "white",
                                border: "none",
                                fontSize: "22px",
                                cursor: "pointer"
                            }}
                        >
                            ×
                        </button>
                    </div>

                    <hr style={{ borderColor: "#334155" }} />

                    <h2 style={{ fontSize: "20px" }}>
                        {selectedLocation.name}
                    </h2>

                    <p>
                        <strong>Jenis:</strong>{" "}
                        {selectedLocation.type}
                    </p>

                    <p>
                        <strong>Status:</strong>{" "}
                        {selectedLocation.status}
                    </p>

                    <p>
                        <strong>Latitude:</strong>{" "}
                        {selectedLocation.latitude}
                    </p>

                    <p>
                        <strong>Longitude:</strong>{" "}
                        {selectedLocation.longitude}
                    </p>

                    <p>
                        <strong>Elevasi:</strong>{" "}
                        {selectedLocation.elevation} mdpl
                    </p>

                    <p style={{ lineHeight: 1.6 }}>
                        {selectedLocation.description}
                    </p>

                    <small style={{ color: "#94a3b8" }}>
                        Data demonstrasi GeoTwin
                    </small>
                </div>
            )}
        </div>
    );
}

export default CesiumViewer;
