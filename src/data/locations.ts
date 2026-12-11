
export interface LocationData {
    id: number;
    name: string;
    type: "gunung-api" | "gempa";
    longitude: number;
    latitude: number;
    elevation: number;
    status: string;
    description: string;
}

export const locations: LocationData[] = [
    {
        id: 1,
        name: "Gunung Merapi",
        type: "gunung-api",
        longitude: 110.446,
        latitude: -7.54,
        elevation: 2968,
        status: "Aktif",
        description: "Gunung api di wilayah Jawa Tengah dan DI Yogyakarta."
    },
    {
        id: 2,
        name: "Gunung Semeru",
        type: "gunung-api",
        longitude: 112.922,
        latitude: -8.108,
        elevation: 3676,
        status: "Aktif",
        description: "Gunung api yang berada di Jawa Timur."
    },
    {
        id: 3,
        name: "Gunung Marapi",
        type: "gunung-api",
        longitude: 100.473,
        latitude: -0.381,
        elevation: 2891,
        status: "Aktif",
        description: "Gunung api yang berada di Sumatera Barat."
    },
    {
        id: 4,
        name: "Lokasi Contoh Gempa",
        type: "gempa",
        longitude: 119.8,
        latitude: -2.5,
        elevation: 0,
        status: "Data dummy",
        description: "Lokasi contoh untuk pengujian marker."
    }
];
