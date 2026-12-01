# Commercial Bakery Inventory and Quality Management System

## System Overview

The system manages suppliers, ingredients, warehouses, inventory batches, inspectors, quality inspections, and dashboard reporting.

# Level 1 Data Flow Diagram (DFD)

```mermaid
flowchart LR
    User["Authorized User"]
    Admin["System Administrator"]

    P1["1.0\nManage Suppliers"]
    P2["2.0\nManage Ingredients"]
    P3["3.0\nManage Warehouses"]
    P4["4.0\nManage Inventory Batches"]
    P5["5.0\nManage Inspectors"]
    P6["6.0\nRecord Quality Inspections"]
    P7["7.0\nGenerate Dashboard Reports"]

    D1[("D1 Suppliers")]
    D2[("D2 Ingredients")]
    D3[("D3 Warehouses")]
    D4[("D4 Inventory Batches")]
    D5[("D5 Inspectors")]
    D6[("D6 Quality Inspections")]
    D7[("D7 Users / Sessions")]

    Admin -->|Supplier credentials| P1
    Admin -->|Warehouse information| P3
    Admin -->|Inspector details| P5
    User -->|Ingredient information| P2
    User -->|Batch transaction| P4
    User -->|Inspection result| P6
    User -->|Dashboard request| P7

    P1 -->|Supplier data| D1
    D1 -->|Supplier records| P1
    P1 -->|Supplier confirmation| Admin

    P2 -->|Ingredient data| D2
    D1 -->|Available suppliers| P2
    D2 -->|Ingredient records| P2
    P2 -->|Ingredient confirmation| User

    P3 -->|Warehouse data| D3
    D3 -->|Warehouse records| P3
    P3 -->|Warehouse confirmation| Admin

    P4 -->|Batch data| D4
    D2 -->|Ingredient records| P4
    D3 -->|Warehouse records| P4
    D4 -->|Batch records| P4
    P4 -->|Batch confirmation| User

    P5 -->|Inspector data| D5
    D5 -->|Inspector records| P5
    P5 -->|Inspector confirmation| Admin

    P6 -->|Inspection data| D6
    D4 -->|Batch records| P6
    D5 -->|Active inspector records| P6
    D6 -->|Inspection records| P6
    P6 -->|Inspection confirmation| User

    D4 -->|Batch statistics| P7
    D6 -->|Inspection statistics| P7
    D1 -->|Supplier count| P7
    D2 -->|Ingredient count| P7
    D3 -->|Warehouse count| P7
    D5 -->|Active inspector count| P7
    P7 -->|Dashboard totals and reports| User

    User <-->|Login credentials| D7
    Admin <-->|Login credentials| D7
```

## Level 1 DFD Data Description

| Flow | Data |
|---|---|
| Supplier data | Supplier name and timestamps |
| Ingredient data | Supplier, ingredient code, and ingredient name |
| Warehouse data | Warehouse name and timestamps |
| Batch data | Ingredient, warehouse, batch number, quantity, unit cost, expiry date, total value, and quality status |
| Inspector data | Full name, email, phone number, position, and status |
| Inspection data | Batch, inspector, inspector name, inspection date, quality status, and remarks |
| Dashboard data | Ingredient, batch, supplier, warehouse, inspector, expiry, inventory value, quality status, and recent-record totals |

# Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    SUPPLIERS ||--o{ INGREDIENTS : supplies
    INGREDIENTS ||--o{ INVENTORY_BATCHES : is_used_by
    WAREHOUSES ||--o{ INVENTORY_BATCHES : stores
    INVENTORY_BATCHES ||--o{ QUALITY_INSPECTIONS : receives
    INSPECTORS ||--o{ QUALITY_INSPECTIONS : conducts

    SUPPLIERS {
        bigint supplier_id PK
        varchar_150 supplier_name
        timestamp created_at
        timestamp updated_at
    }

    INGREDIENTS {
        bigint ingredient_id PK
        bigint supplier_id FK
        varchar_50 ingredient_code UK
        varchar_150 ingredient_name
        timestamp created_at
        timestamp updated_at
    }

    WAREHOUSES {
        bigint warehouse_id PK
        varchar_100 warehouse_name UK
        timestamp created_at
        timestamp updated_at
    }

    INVENTORY_BATCHES {
        bigint batch_id PK
        bigint ingredient_id FK
        bigint warehouse_id FK
        varchar_50 batch_number UK
        decimal quantity_kg
        decimal unit_cost
        date expiry_date
        decimal total_batch_value
        varchar_30 quality_status
        timestamp created_at
        timestamp updated_at
    }

    INSPECTORS {
        bigint inspector_id PK
        varchar_150 full_name
        varchar_150 email UK
        varchar_30 phone_number
        varchar_100 position
        varchar_20 status
        timestamp created_at
        timestamp updated_at
    }

    QUALITY_INSPECTIONS {
        bigint inspection_id PK
        bigint batch_id FK
        bigint inspector_id FK
        varchar_100 inspector_name
        date inspection_date
        varchar_30 quality_status
        text remarks
        timestamp created_at
        timestamp updated_at
    }

    USERS {
        bigint id PK
        varchar_255 name
        varchar_255 email UK
        timestamp email_verified_at
        varchar_255 password
        timestamp created_at
        timestamp updated_at
    }
```

## Relationship and Cardinality Description

| Parent | Relationship | Child | Cardinality | Delete behavior |
|---|---|---|---|---|
| Supplier | supplies | Ingredient | 1 to many | Prevent ingredient deletion if supplier is referenced |
| Ingredient | is used in | Inventory batch | 1 to many | Prevent ingredient deletion if a batch exists |
| Warehouse | stores | Inventory batch | 1 to many | Prevent warehouse deletion if a batch exists |
| Inventory batch | receives | Quality inspection | 1 to many | Cascade delete inspections when batch is deleted |
| Inspector | conducts | Quality inspection | 1 to many | Prevent inspector deletion if inspection is referenced |

# Key Business Rules

1. Every ingredient belongs to exactly one supplier.
2. Every inventory batch belongs to exactly one ingredient and exactly one warehouse.
3. Batch numbers and ingredient codes must be unique.
4. Warehouse names must be unique.
5. Each quality inspection belongs to exactly one inventory batch.
6. Quality inspections may reference exactly one inspector after migration backfill.
7. Batch and inspection quality statuses are represented by values such as `Passed`, `Pending`, and `Failed`.
8. Dashboard calculations include the next seven days for expiring-batch warnings.
9. An inventory batch cannot be deleted when quality inspection records exist.
10. Authenticated users can manage inventory and reporting modules.

# Importing into Google Docs

1. Open Google Docs.
2. Select **File > Import**.
3. Upload the generated `.docx` file.
4. Replace Mermaid diagram blocks with generated images if the classroom or submission system requires rendered diagrams.
