export interface Timing {
    name: string;
    flag: number;
    openingTime: string;
}

export interface DepotTimings {
    regulars: Timing[];
    specials: unknown[];
    isOpen: number;
}

export interface Depot {
    id: string;
    depotId: number;
    name: string;
    mobile: string;
    postCode: string;
    address1: string;
    address2: string;
    address3: string;
    latitude: string;
    longitude: string;
    bried: string;
    timings: DepotTimings;
}

export interface LatLng {
    lat: number;
    lng: number;
}