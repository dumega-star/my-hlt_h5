export interface Quote {
    supplier: string;
    cabin: string;
    price: number; // cents
    policy: string;
    rebate: number; // e.g. 0.05
}

export interface Flight {
    id: string;
    carrier: string;
    flightNo: string;
    from: string;
    to: string;
    depart: string; // ISO-like string
    arrive: string;
    duration: number; // minutes
    quotes: Quote[];
}
