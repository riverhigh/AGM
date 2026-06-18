-- Seed users
INSERT INTO users (id, full_name, phone, email, password_hash, user_type, state, trust_score, is_verified) VALUES
('b2a9f4c3-e8a4-4f05-8e77-90c74f5d2b70', 'Jane Doe', '08000000001', 'jane@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'customer', 'Abuja (FCT)', 'gold', true),
('3f58a5ea-5d6a-4d2c-88c9-0a256a621db3', 'John Smith', '08000000002', 'john@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'customer', 'Lagos', 'bronze', false),
('6e2f170c-25a8-441f-a39c-bc1d52ef89c7', 'Chukwuemeka Obi', '08012345678', 'chukwuemeka@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'artisan', 'Abuja (FCT)', 'gold', true),
('e9d7c082-9f1c-4b53-a5f1-3d7f0b2f5b80', 'Fatima Aliyu', '08012345679', 'fatima@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'artisan', 'Abuja (FCT)', 'platinum', true),
('1b8b8c2c-8e41-4b13-bb1e-1f8d428c0b5c', 'Biodun Adeyemi', '08012345680', 'biodun@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'artisan', 'Abuja (FCT)', 'gold', true),
('a4c68d18-3a1b-4f93-b6d4-81d3f5b08051', 'Amaka Eze', '08012345681', 'amaka@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'artisan', 'Abuja (FCT)', 'silver', true),
('f2e184bc-2a5b-4c07-93d2-45a7b0a3c91d', 'Musa Ibrahim', '08012345682', 'musa@example.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'artisan', 'Abuja (FCT)', 'silver', true)
ON CONFLICT DO NOTHING;

-- Seed artisans
INSERT INTO artisans (id, bio, service_category, service_name, skills, base_price, location, completed_jobs, rating, reviews_count, is_available) VALUES
('6e2f170c-25a8-441f-a39c-bc1d52ef89c7', 'Licensed electrician with 8 years experience. Specializing in residential and commercial electrical installations, repairs, and maintenance.', 'home', 'Electrician', '{"Wiring", "Installation", "Repairs", "Solar Panels"}', '₦8,000', 'Wuse 2, Abuja', 342, 4.9, 127, true),
('e9d7c082-9f1c-4b53-a5f1-3d7f0b2f5b80', 'Professional hair stylist trained in Lagos and London. Specializing in natural hair, braids, and protective styles.', 'personal', 'Hair Stylist', '{"Natural Hair", "Braiding", "Relaxer", "Weaves"}', '₦15,000', 'Garki, Abuja', 215, 4.8, 89, true),
('1b8b8c2c-8e41-4b13-bb1e-1f8d428c0b5c', 'Award-winning photographer with 10 years of experience. Weddings, events, portraits, and corporate shoots.', 'events', 'Photographer', '{"Wedding", "Events", "Portrait", "Corporate"}', '₦80,000', 'Maitama, Abuja', 178, 5.0, 64, false),
('a4c68d18-3a1b-4f93-b6d4-81d3f5b08051', 'Professional caterer serving authentic Nigerian cuisine. From intimate family dinners to corporate events for 1000+ guests.', 'events', 'Caterer', '{"Nigerian Cuisine", "Continental", "Small Chops", "Cocktails"}', '₦2,500/plate', 'Asokoro, Abuja', 489, 4.7, 203, true),
('f2e184bc-2a5b-4c07-93d2-45a7b0a3c91d', 'Expert mechanic specializing in Japanese and European cars. Mobile services available — I come to you.', 'automotive', 'Mechanic', '{"Engine Repair", "Diagnostics", "Suspension", "AC Systems"}', '₦5,000', 'Kubwa, Abuja', 621, 4.6, 156, true)
ON CONFLICT DO NOTHING;

-- Seed bookings
INSERT INTO bookings (id, customer_id, artisan_id, scheduled_date, scheduled_time, job_note, status, amount) VALUES
('b2a9f4c3-e8a4-4f05-8e77-90c74f5d2b71', 'b2a9f4c3-e8a4-4f05-8e77-90c74f5d2b70', '6e2f170c-25a8-441f-a39c-bc1d52ef89c7', '2023-10-10', '10:00 AM', 'Fix living room lights', 'completed', 8000),
('b2a9f4c3-e8a4-4f05-8e77-90c74f5d2b72', '3f58a5ea-5d6a-4d2c-88c9-0a256a621db3', 'e9d7c082-9f1c-4b53-a5f1-3d7f0b2f5b80', '2023-11-15', '14:00 PM', 'Hair braiding', 'completed', 15000)
ON CONFLICT DO NOTHING;

-- Seed reviews
INSERT INTO reviews (booking_id, customer_id, artisan_id, rating, comment) VALUES
('b2a9f4c3-e8a4-4f05-8e77-90c74f5d2b71', 'b2a9f4c3-e8a4-4f05-8e77-90c74f5d2b70', '6e2f170c-25a8-441f-a39c-bc1d52ef89c7', 5, 'Excellent work! Very professional and on time. Fixed all our wiring issues.'),
('b2a9f4c3-e8a4-4f05-8e77-90c74f5d2b72', '3f58a5ea-5d6a-4d2c-88c9-0a256a621db3', 'e9d7c082-9f1c-4b53-a5f1-3d7f0b2f5b80', 4, 'Good job overall. Came a bit late but the quality was great.')
ON CONFLICT DO NOTHING;
