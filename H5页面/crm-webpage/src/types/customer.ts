export interface Customer {
    id: number;
    name: string;
    email: string;
    phone: string;
    address: string;
}

export interface CustomerListProps {
    customers: Customer[];
    onCustomerSelect: (customer: Customer) => void;
}