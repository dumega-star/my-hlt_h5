import axios from 'axios';
import { Customer } from '../types/customer';

const API_URL = 'https://api.example.com/customers';

export const fetchCustomers = async (): Promise<Customer[]> => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const addCustomer = async (customer: Customer): Promise<Customer> => {
    const response = await axios.post(API_URL, customer);
    return response.data;
};