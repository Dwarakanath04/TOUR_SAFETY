-- Seed initial data for TourSafe application

-- Insert emergency contacts
INSERT INTO emergency_contacts (country, police, ambulance, fire) VALUES
('United States', '911', '911', '911'),
('United Kingdom', '999', '999', '999'),
('France', '17', '15', '18'),
('Germany', '110', '112', '112'),
('Japan', '110', '119', '119'),
('Australia', '000', '000', '000'),
('India', '100', '102', '101'),
('Brazil', '190', '192', '193'),
('Spain', '112', '112', '112'),
('Italy', '113', '118', '115'),
('Thailand', '191', '1669', '199'),
('Netherlands', '112', '112', '112')
ON CONFLICT (country) DO NOTHING;

-- Insert city fare rates
INSERT INTO city_fare_rates (city, country, base_fare, per_km_rate, per_min_rate, currency) VALUES
('New York', 'United States', 3.00, 2.50, 0.50, 'USD'),
('London', 'United Kingdom', 3.50, 2.20, 0.40, 'GBP'),
('Paris', 'France', 4.00, 1.80, 0.30, 'EUR'),
('Tokyo', 'Japan', 5.00, 3.00, 0.60, 'JPY'),
('Sydney', 'Australia', 3.80, 2.30, 0.45, 'AUD'),
('Dubai', 'United Arab Emirates', 3.00, 1.50, 0.30, 'AED'),
('San Francisco', 'United States', 3.50, 2.80, 0.55, 'USD'),
('Singapore', 'Singapore', 3.20, 2.00, 0.40, 'SGD'),
('Barcelona', 'Spain', 2.50, 1.50, 0.25, 'EUR'),
('Rome', 'Italy', 3.00, 1.70, 0.35, 'EUR'),
('Bangkok', 'Thailand', 1.50, 0.80, 0.15, 'THB'),
('Amsterdam', 'Netherlands', 3.20, 2.10, 0.38, 'EUR')
ON CONFLICT (city) DO NOTHING;

-- Insert sample scam reports
INSERT INTO scam_reports (location, city, country, latitude, longitude, scam_type, severity, description, report_count) VALUES
('Times Square', 'New York', 'United States', 40.7580, -73.9855, 'Overpriced Taxi', 'medium', 'Taxi drivers frequently overcharge tourists by taking longer routes', 47),
('Eiffel Tower', 'Paris', 'France', 48.8584, 2.2945, 'Ticket Scam', 'high', 'Fake ticket sellers operating near tourist entrances', 89),
('Venice Beach', 'Los Angeles', 'United States', 33.9850, -118.4695, 'Street Vendor', 'low', 'Aggressive street vendors selling counterfeit goods', 23),
('Colosseum', 'Rome', 'Italy', 41.8902, 12.4922, 'Tour Guide Scam', 'high', 'Unofficial tour guides charging excessive fees for poor quality tours', 112),
('Shibuya Crossing', 'Tokyo', 'Japan', 35.6595, 139.7004, 'ATM Skimming', 'high', 'Reported ATM card skimming devices in the area', 34),
('Copacabana Beach', 'Rio de Janeiro', 'Brazil', -22.9711, -43.1822, 'Pickpocketing', 'medium', 'High frequency of pickpocketing incidents targeting tourists', 67);

-- Insert sample community reports
INSERT INTO community_reports (user_name, location, city, country, category, title, description, likes, comment_count, verified) VALUES
('Sarah M.', 'Las Ramblas', 'Barcelona', 'Spain', 'Scam Alert', 'Fake Police Officers at Las Ramblas', 'Be aware of individuals dressed as police officers asking to see your wallet for drug inspection. These are scammers who will steal your cash.', 47, 12, TRUE),
('John D.', 'Khao San Road', 'Bangkok', 'Thailand', 'Safety Tip', 'Tuk-Tuk Drivers Offering Free Tours', 'Avoid tuk-tuk drivers offering extremely cheap or free city tours. They often take you to shops where they get commission.', 89, 23, TRUE),
('Maria G.', 'Termini Station', 'Rome', 'Italy', 'Good Experience', 'Honest Taxi Driver Near Termini', 'Took a yellow taxi from Termini to Colosseum. Driver used the meter and gave correct change. Highly recommended!', 156, 34, FALSE),
('Ahmed K.', 'Taksim Square', 'Istanbul', 'Turkey', 'Scam Alert', 'Restaurant Bill Scam in Taksim', 'Restaurant added items we did not order to the bill. Always check your receipt carefully before paying.', 72, 18, TRUE),
('Lisa T.', 'Metro Line 1', 'Paris', 'France', 'Warning', 'Pickpockets on Metro Line 1', 'Experienced organized pickpocket group on Line 1 near Louvre station. They work in teams and create distractions.', 203, 45, TRUE),
('David R.', 'Dam Square', 'Amsterdam', 'Netherlands', 'Safety Tip', 'Bike Rental Tips for Tourists', 'Always take photos of your rental bike before leaving. Some shops claim damage to charge extra fees.', 67, 15, FALSE);
