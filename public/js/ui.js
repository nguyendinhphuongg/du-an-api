// Render giao diện chính
function render() {
  const root = document.getElementById('root');
  root.innerHTML = `
    <div class="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500 flex items-center justify-center p-4">
      <div class="w-full max-w-md">
        <div class="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div class="bg-gradient-to-r from-purple-600 to-pink-600 p-8 text-white text-center">
            <div class="w-20 h-20 bg-white rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg class="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
              </svg>
            </div>
            <h1 class="text-3xl font-bold mb-2">${state.isLogin ? 'Đăng Nhập' : 'Đăng Ký'}</h1>
            <p class="text-purple-100">${state.isLogin ? 'Chào mừng bạn quay trở lại!' : 'Tạo tài khoản mới'}</p>
          </div>

          ${state.message.text ? `
            <div class="mx-6 mt-6 p-4 rounded-lg flex items-center gap-3 fade-in ${
              state.message.type === 'success' 
                ? 'bg-green-50 text-green-800 border border-green-200' 
                : 'bg-red-50 text-red-800 border border-red-200'
            }">
              <span class="text-sm font-medium">${state.message.text}</span>
            </div>
          ` : ''}

          <div class="p-8">
            ${state.isLogin ? renderLoginForm() : renderRegisterForm()}

            <div class="mt-6 text-center">
              <button onclick="toggleForm()" class="text-purple-600 hover:text-purple-800 font-medium transition" ${state.loading ? 'disabled' : ''}>
                ${state.isLogin ? 'Chưa có tài khoản? Đăng ký ngay' : 'Đã có tài khoản? Đăng nhập'}
              </button>
            </div>
          </div>
        </div>

        <div class="mt-6 bg-white/90 backdrop-blur rounded-lg p-4 text-sm text-gray-700">
          <p class="font-semibold mb-2">✅ Kết nối với API Backend</p>
          <p class="mb-1">Server: <span class="font-mono bg-gray-100 px-2 py-1 rounded text-xs">http://localhost:5000</span></p>
          <p>Trạng thái: <span class="text-green-600 font-semibold">Đang kết nối</span></p>
        </div>
      </div>
    </div>
  `;
}

// Render form đăng nhập
function renderLoginForm() {
  return `
    <div class="space-y-6">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Tên đăng nhập</label>
        <input
          type="text"
          id="login-username"
          value="${state.loginData.username}"
          oninput="updateLoginData('username', this.value)"
          onkeypress="handleKeyPress(event, handleLogin)"
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
          placeholder="Nhập tên đăng nhập"
          ${state.loading ? 'disabled' : ''}
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Mật khẩu</label>
        <div class="relative">
          <input
            type="${state.showPassword ? 'text' : 'password'}"
            id="login-password"
            value="${state.loginData.password}"
            oninput="updateLoginData('password', this.value)"
            onkeypress="handleKeyPress(event, handleLogin)"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
            placeholder="Nhập mật khẩu"
            ${state.loading ? 'disabled' : ''}
          />
          <button
            type="button"
            onclick="togglePassword()"
            class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            ${state.loading ? 'disabled' : ''}
          >
            ${state.showPassword ? '👁️' : '👁️‍🗨️'}
          </button>
        </div>
      </div>

      <button
        onclick="handleLogin()"
        class="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        ${state.loading ? 'disabled' : ''}
      >
        ${state.loading ? 'Đang xử lý...' : 'Đăng Nhập'}
      </button>
    </div>
  `;
}

// Render form đăng ký
function renderRegisterForm() {
  return `
    <div class="space-y-5">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Tên đăng nhập</label>
        <input
          type="text"
          value="${state.registerData.username}"
          oninput="updateRegisterData('username', this.value)"
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
          placeholder="Nhập tên đăng nhập"
          ${state.loading ? 'disabled' : ''}
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
        <input
          type="email"
          value="${state.registerData.email}"
          oninput="updateRegisterData('email', this.value)"
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
          placeholder="email@example.com"
          ${state.loading ? 'disabled' : ''}
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Mật khẩu</label>
        <div class="relative">
          <input
            type="${state.showPassword ? 'text' : 'password'}"
            value="${state.registerData.password}"
            oninput="updateRegisterData('password', this.value)"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
            placeholder="Nhập mật khẩu"
            ${state.loading ? 'disabled' : ''}
          />
          <button
            type="button"
            onclick="togglePassword()"
            class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            ${state.loading ? 'disabled' : ''}
          >
            ${state.showPassword ? '👁️' : '👁️‍🗨️'}
          </button>
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Xác nhận mật khẩu</label>
        <div class="relative">
          <input
            type="${state.showConfirmPassword ? 'text' : 'password'}"
            value="${state.registerData.confirmPassword}"
            oninput="updateRegisterData('confirmPassword', this.value)"
            onkeypress="handleKeyPress(event, handleRegister)"
            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
            placeholder="Nhập lại mật khẩu"
            ${state.loading ? 'disabled' : ''}
          />
          <button
            type="button"
            onclick="toggleConfirmPassword()"
            class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            ${state.loading ? 'disabled' : ''}
          >
            ${state.showConfirmPassword ? '👁️' : '👁️‍🗨️'}
          </button>
        </div>
      </div>

      <button
        onclick="handleRegister()"
        class="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition duration-200 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        ${state.loading ? 'disabled' : ''}
      >
        ${state.loading ? 'Đang xử lý...' : 'Đăng Ký'}
      </button>
    </div>
  `;
}