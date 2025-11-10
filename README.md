# 資源再利用管理資訊系統 (RMS)
## Resource Recycling Management System

A web-based application for managing resource recycling, reuse, and tracking throughout the resource lifecycle.

![Main Interface](https://github.com/user-attachments/assets/9345a3a1-afc0-4a76-894a-16dfdee208be)

## Features

- **Resource Management**: Create, read, update, and delete resources
- **Category Organization**: Organize resources by categories (Electronics, Furniture, Materials, Equipment, etc.)
- **Status Tracking**: Track resource status (Available, In Use, Maintenance, Disposed)
- **Quantity Management**: Monitor resource quantities and units
- **Location Tracking**: Track where resources are stored
- **Transaction History**: Record resource movements and transactions
- **Real-time Statistics**: View dashboard with total, available, and in-use resources
- **Bilingual Interface**: Chinese and English labels

## Technology Stack

- **Backend**: Node.js with Express
- **Database**: SQLite3
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **API**: RESTful API architecture

## Installation

1. Clone the repository:
```bash
git clone https://github.com/nicoletsai0603/rms.git
cd rms
```

2. Install dependencies:
```bash
npm install
```

3. Start the application:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## API Endpoints

### Resources

- `GET /api/resources` - Get all resources
- `GET /api/resources/:id` - Get a specific resource
- `POST /api/resources` - Create a new resource
- `PUT /api/resources/:id` - Update a resource
- `DELETE /api/resources/:id` - Delete a resource

### Transactions

- `GET /api/resources/:id/transactions` - Get all transactions for a resource
- `POST /api/resources/:id/transactions` - Create a new transaction

## Database Schema

### Resources Table
- `id`: Primary key
- `name`: Resource name
- `category`: Resource category
- `quantity`: Current quantity
- `unit`: Unit of measurement
- `status`: Current status
- `location`: Storage location
- `description`: Resource description
- `created_at`: Creation timestamp
- `updated_at`: Last update timestamp

### Transactions Table
- `id`: Primary key
- `resource_id`: Foreign key to resources
- `type`: Transaction type (in/out)
- `quantity`: Transaction quantity
- `note`: Transaction notes
- `created_at`: Creation timestamp

## Usage

### Adding a Resource

1. Click the "新增資源 (Add Resource)" button
2. Fill in the required fields:
   - Name
   - Category
   - Quantity
   - Unit
   - Status
3. Optionally add location and description
4. Click "儲存 (Save)"

![Add Resource Modal](https://github.com/user-attachments/assets/226de352-058d-4167-8c29-93beca2c90eb)

### Editing a Resource

1. Click the "編輯 (Edit)" button on any resource row
2. Update the fields as needed
3. Click "儲存 (Save)"

### Deleting a Resource

1. Click the "刪除 (Delete)" button on any resource row
2. Confirm the deletion

## License

ISC
