import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || '';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const ADMIN_EMAIL = 'admin@gmail.com';
const ADMIN_PASSWORD = 'admin123456'; // Change this to a secure password

if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('❌ Error: Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables');
  console.error('Set these in your .env.local or pass them as environment variables');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

async function seedAdmin() {
  try {
    console.log(`🔄 Creating admin user: ${ADMIN_EMAIL}`);

    // Create user
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true,
    });

    if (authError) {
      // Check if user already exists
      if (authError.message.includes('already registered')) {
        console.log(`✅ User ${ADMIN_EMAIL} already exists`);
        
        // Get existing user
        const { data: users, error: listError } = await supabase.auth.admin.listUsers();
        if (listError) throw listError;
        
        const existingUser = users?.users.find(u => u.email === ADMIN_EMAIL);
        if (!existingUser) throw new Error('Could not find existing user');
        
        // Make sure admin role exists
        const { error: roleError } = await supabase
          .from('user_roles')
          .insert({
            user_id: existingUser.id,
            role: 'admin',
          })
          .select()
          .single();

        if (roleError && !roleError.message.includes('duplicate')) {
          throw roleError;
        }
        
        console.log(`✅ Admin role set for ${ADMIN_EMAIL}`);
      } else {
        throw authError;
      }
    } else {
      if (!authData.user) throw new Error('Failed to create user');
      
      console.log(`✅ User created: ${authData.user.id}`);

      // Create admin role
      const { error: roleError } = await supabase
        .from('user_roles')
        .insert({
          user_id: authData.user.id,
          role: 'admin',
        })
        .select()
        .single();

      if (roleError) throw roleError;
      
      console.log(`✅ Admin role set for ${ADMIN_EMAIL}`);
    }

    console.log('\n✨ Admin setup complete!');
    console.log(`📧 Email: ${ADMIN_EMAIL}`);
    console.log(`🔑 Password: ${ADMIN_PASSWORD}`);
    console.log('\n⚠️  IMPORTANT: Change the password after first login!');
    console.log('Login at: http://localhost:5173/auth (or your app URL)');

  } catch (error) {
    console.error('❌ Error:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

seedAdmin();
