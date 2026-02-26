export type OrderStatus = 'PENDING' | 'TICKETED' | 'REFUNDING' | 'CHANGING' | 'CANCELLED';
export type PaymentStatus = 'UNPAID' | 'PARTIAL' | 'PAID' | 'REFUNDED';
export type ItineraryType = 'ONE_WAY' | 'ROUND_TRIP' | 'MULTI_City';
export type ReceiptStatus = 'NOT_ISSUED' | 'ISSUED' | 'MAILED';
export type OrderSource = 'WEB' | 'APP' | 'API' | 'OFFLINE';

export interface Order {
    id: string; // 订单编号
    pnr: string; // PNR
    clientName: string; // 客户名称
    pax: string[]; // 乘机人 (List of names)
    status: OrderStatus; // 订单状态
    settlementPrice: number; // 销售结算价 (cents)
    paymentStatus: PaymentStatus; // 收款状态
    itineraryType: ItineraryType; // 行程类型
    airline: string; // 航司 (Code)
    route: string; // 行程 (e.g. SHA-PEK)
    flightNo?: string; // 航班号
    departureDate: string; // 起飞日期 (YYYY-MM-DD HH:mm)
    supplierOfficeId: string; // 供应商/OFFICE号
    agent: string; // 客服
    bookingTime: string; // 预订时间 (YYYY-MM-DD HH:mm:ss)
    booker: string; // 客户预订人
    receiptStatus: ReceiptStatus; // 行程单状态
    source: OrderSource; // 订单来源
    ticketNo?: string;
    // Backwards compatibility or mapped fields
    // Keeping minimal legacy fields if other code relies on them, but trying to move to new structure.
    // However, the mock service currently returns objects matching the OLD interface, so I need to update the mock service immediately after this.
}
