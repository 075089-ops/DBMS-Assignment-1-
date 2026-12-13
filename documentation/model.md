# Data model
Members 1:N Issues; Books 1:N embedded issue lines. Each issue references one member and embeds book IDs and quantities. Unique logical IDs are indexed; MongoDB generates _id. References avoid duplicating catalogue details. MongoDB does not enforce foreign keys automatically.
