// test-rls.js
import { supabase } from "../../frontend/supabase-client.js";

// Test users — replace with actual test accounts in Supabase Auth
const testUsers = {
  customer: { email: "customer1@example.com", password: "password123" },
  seller: { email: "seller1@example.com", password: "password123" },
  admin: { email: "admin1@example.com", password: "password123" },
};

// Helper: login and return authed Supabase client
async function getClient(role) {
  const { data, error } = await supabase.auth.signInWithPassword(testUsers[role]);
  if (error) throw new Error(`[${role}] Login failed: ${error.message}`);
  console.log(`[${role}] Logged in as:`, data.user.email);

  // Create client bound to this user's session
  return createScopedClient(data.session.access_token);
}

// Create a scoped client with a given access token
function createScopedClient(access_token) {
  return supabase.auth.setSession({ access_token });
}

// Test cases per role
async function runTests() {
  for (const role of Object.keys(testUsers)) {
    console.log("\n=============================");
    console.log(`Running tests for role: ${role}`);
    console.log("=============================\n");

    const client = await getClient(role);

    // 1. Profiles
    const { data: profiles } = await client.from("profiles").select("*").limit(5);
    console.log(`[${role}] Profiles visible:`, profiles);

    // 2. Stores
    const { data: stores } = await client.from("stores").select("*").limit(5);
    console.log(`[${role}] Stores visible:`, stores);

    // 3. Products
    const { data: products } = await client.from("products").select("*").limit(5);
    console.log(`[${role}] Products visible:`, products);

    // 4. Carts
    const { data: carts } = await client.from("carts").select("id, customer_id").limit(5);
    console.log(`[${role}] Carts visible:`, carts);

    // 5. Orders
    const { data: orders } = await client.from("orders").select("id, customer_id, status").limit(5);
    console.log(`[${role}] Orders visible:`, orders);

    // 6. Payments
    const { data: payments } = await client.from("payments").select("id, order_id, customer_id, status").limit(5);
    console.log(`[${role}] Payments visible:`, payments);

    console.log("\n");
  }
}

// Run all tests
runTests().catch((err) => {
  console.error("Test run failed:", err);
});
