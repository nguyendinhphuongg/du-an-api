// Quản lý state toàn cục
const state = {
  isLogin: true,
  showPassword: false,
  showConfirmPassword: false,
  loading: false,
  message: { type: '', text: '' },
  loginData: { username: '', password: '' },
  registerData: { username: '', email: '', password: '', confirmPassword: '' }
};

// Các hàm cập nhật state
function updateLoginData(field, value) {
  state.loginData[field] = value;
}

function updateRegisterData(field, value) {
  state.registerData[field] = value;
}

function toggleForm() {
  state.isLogin = !state.isLogin;
  state.message = { type: '', text: '' };
  render();
}

function togglePassword() {
  state.showPassword = !state.showPassword;
  render();
}

function toggleConfirmPassword() {
  state.showConfirmPassword = !state.showConfirmPassword;
  render();
}