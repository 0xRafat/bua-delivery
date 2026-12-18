# BUA Delivery

A food delivery web application built with Spring Boot and Angular. Browse restaurants,
build a cart, place an order and track it through to delivery.

## Stack

- Spring Boot 4.0.8, Java 17, Spring Data JPA, Spring Security
- Angular 14.2, TypeScript 4.7
- MySQL 8

## Structure

```
delivery-backend/     REST API on port 8080
delivery-frontend/    Angular app on port 4200
```

The backend follows a layered structure: controller, service (interface + implementation),
repository, model. Entities use plain integer foreign keys rather than JPA relationships.

## Database

The application expects a MySQL schema named `cs` and a user with rights on it.
Hibernate creates the four tables on first run (`ddl-auto=update`).

```sql
CREATE DATABASE cs;
CREATE USER 'taskapi'@'localhost' IDENTIFIED BY 'your-password';
GRANT ALL PRIVILEGES ON cs.* TO 'taskapi'@'localhost';
```

Seed some data once the tables exist:

```sql
USE cs;

INSERT INTO restaurants (name, category, delivery_fee) VALUES
 ('Pizza Corner','Pizza',25),
 ('Shawarma House','Shawarma',20),
 ('Burger Lab','Burgers',30);

INSERT INTO food_items (name, price, restaurant_id) VALUES
 ('Margherita Pizza',165,1),
 ('Pepperoni Pizza',195,1),
 ('Garlic Bread',60,1),
 ('Chicken Shawarma',85,2),
 ('Beef Shawarma',110,2),
 ('Fries',45,2),
 ('Classic Burger',130,3),
 ('Cheese Burger',150,3),
 ('Onion Rings',55,3);
```

Optionally add the foreign keys:

```sql
ALTER TABLE food_items ADD CONSTRAINT fk_food_restaurant
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id);
ALTER TABLE orders ADD CONSTRAINT fk_order_restaurant
    FOREIGN KEY (restaurant_id) REFERENCES restaurants(id);
ALTER TABLE order_items ADD CONSTRAINT fk_orderitem_order
    FOREIGN KEY (order_id) REFERENCES orders(id);
ALTER TABLE order_items ADD CONSTRAINT fk_orderitem_food
    FOREIGN KEY (food_item_id) REFERENCES food_items(id);
```

## Configuration

The database password is read from an environment variable, so it is not stored in the
repository. Set it before starting the backend:

```powershell
$env:DB_PASSWORD = "your-password"
```

To set it permanently on Windows:

```powershell
setx DB_PASSWORD "your-password"
```

`setx` only applies to terminals opened afterwards. IntelliJ reads environment
variables once, when it starts, so quit and reopen it rather than just restarting
the run configuration. Alternatively set `DB_PASSWORD` in the Environment variables
field of the run configuration itself.

If the variable is missing, Spring does not report a configuration error. It passes
the unresolved placeholder through as the password and MySQL answers
`Access denied for user ... (using password: YES)`, which looks like a wrong password.

## Running

Backend:

```powershell
cd delivery-backend
.\mvnw.cmd spring-boot:run
```

Frontend (requires Node 16 and Angular CLI 14):

```powershell
cd delivery-frontend
npm install
ng serve -o
```

## Accounts

Two in-memory accounts are defined in `SecurityConfig`. They are demo credentials for a
local build and are not connected to any real service.

| Username | Password | Role | Can |
|---|---|---|---|
| customer | 123456789 | USER | browse, order, track |
| manager | 123456789 | ADMIN | the above, plus advance order status |

## API

| Method | Path |
|---|---|
| GET | /auth/me |
| GET | /restaurant/get-restaurants |
| GET | /restaurant/get-restaurant-by-id/{id} |
| GET | /food/get-food-by-restaurant/{restaurantId} |
| POST | /order/create |
| GET | /order/get-order-by-id/{id} |
| GET | /order/get-order-items/{orderId} |
| PATCH | /order/update-status/{id}?status= |

All endpoints require HTTP Basic authentication. `/order/update-status` requires ADMIN.

## Postman

`postman/bua-delivery.postman_collection.json` covers every endpoint plus role and
authentication checks. Import it with File > Import in Postman.

Switch accounts by editing the `username` and `password` collection variables. Running
the Orders folder in order creates an order and reuses its id for the requests that
follow. Run the whole collection with the Collection Runner.
