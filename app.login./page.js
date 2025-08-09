// app/login/page.js
import { createClient } from '../../lib/supabase-client';

export default function Login() {
  const handleLogin = async () => {
    const supabase = createClient();
    const email = document.getElementById('email').value;
    if (!email) {
      alert('Please enter your email');
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: 'temp-password-auto-generated'
    });
    if (error) alert(error.message);
    else window.location.href = '/chat';
  };

  return (
    <div className="flex flex-col items-center mt-20">
      <h1 className="text-4xl text-green-500 mb-6">🔐 Enter Lisa’s World</h1>
      <input
        id="email"
        type="email"
        placeholder="you@desire.com"
        className="p-3 mb-4 bg-gray-900 border border-green-500 w-80"
      />
      <button
        onClick={handleLogin}
        className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-full font-bold"
      >
        🔓 Unlock Lisa
      </button>
    </div>
  );
}