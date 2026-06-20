-- Stripe billing fields for individual subscribers

alter table profiles
  add column if not exists stripe_customer_id text unique;
