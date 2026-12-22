USE event_hub_db;
INSERT IGNORE INTO roles(name) VALUES ('customer'),('organizer'),('admin'),('staff');
INSERT IGNORE INTO categories(name,slug) VALUES ('Music','music'),('Comedy','comedy'),('Sports','sports'),('Dining','dining'),('Workshops','workshops'),('Nightlife','nightlife');
INSERT IGNORE INTO cities(name,state) VALUES ('Hyderabad','Telangana'),('Bengaluru','Karnataka'),('Mumbai','Maharashtra'),('Chennai','Tamil Nadu'),('Delhi','Delhi'),('Pune','Maharashtra'),('Khammam','Telangana');
