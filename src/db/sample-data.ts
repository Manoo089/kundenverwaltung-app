import { hashSync } from 'bcrypt-ts-edge';

const sampleData = {
  users: [
    {
      name: 'Manuel',
      email: 'manuel@example.com',
      password: hashSync('password123', 10),
    },
  ],
  customers: [
    {
      name: 'Customer Mustermann',
      email: 'customer@example.com',
      phone: '+491234567890',
      companyName: 'Mustermann GmbH',
      taxId: 'DE123456789',
      vatId: 'DE987654321',
    },
    {
      name: 'Customer NaughtyDog',
      email: 'naughtydog@example.com',
      phone: '+491234567890',
      companyName: 'NaughtyDog GmbH',
      taxId: 'DE123456789',
      vatId: 'DE987654321',
    },
  ],
};

export default sampleData;
