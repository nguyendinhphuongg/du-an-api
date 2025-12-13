// Cấu hình API
const API_URL = 'http://localhost:5000/api/auth';

// Hàm đăng nhập
async function handleLogin() {
  if (!state.loginData.username || !state.loginData.password) {
    state.message = { type: 'error', text: 'Vui lòng điền đầy đủ thông tin!' };
    render();
    return;
  }

  state.loading = true;
  state.message = { type: '', text: '' };
  render();

  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state.loginData)
    });

    const data = await response.json();

    if (response.ok) {
      state.message = { type: 'success', text: data.message || 'Đăng nhập thành công!' };
      state.loginData = { username: '', password: '' };
      console.log('Token:', data.token);
    } else {
      state.message = { type: 'error', text: data.message || 'Đăng nhập thất bại!' };
    }
  } catch (error) {
    state.message = { type: 'error', text: 'Không thể kết nối đến server!' };
    console.error('Error:', error);
  } finally {
    state.loading = false;
    render();
  }
}

// Hàm đăng ký
async function handleRegister() {
  const { username, email, password, confirmPassword } = state.registerData;

  if (!username || !email || !password || !confirmPassword) {
    state.message = { type: 'error', text: 'Vui lòng điền đầy đủ thông tin!' };
    render();
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    state.message = { type: 'error', text: 'Email không hợp lệ!' };
    render();
    return;
  }

  if (password !== confirmPassword) {
    state.message = { type: 'error', text: 'Mật khẩu xác nhận không khớp!' };
    render();
    return;
  }

  state.loading = true;
  state.message = { type: '', text: '' };
  render();

  try {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state.registerData)
    });

    const data = await response.json();

    if (response.ok) {
      state.message = { type: 'success', text: data.message || 'Đăng ký thành công!' };
      state.registerData = { username: '', email: '', password: '', confirmPassword: '' };
      setTimeout(() => {
        state.isLogin = true;
        state.message = { type: '', text: '' };
        render();
      }, 2000);
    } else {
      state.message = { type: 'error', text: data.message || 'Đăng ký thất bại!' };
    }
  } catch (error) {
    state.message = { type: 'error', text: 'Không thể kết nối đến server!' };
    console.error('Error:', error);
  } finally {
    state.loading = false;
    render();
  }
}