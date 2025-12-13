// Hàm xử lý nhấn Enter
function handleKeyPress(event, callback) {
  if (event.key === 'Enter' && !state.loading) {
    callback();
  }
}

// Khởi tạo ứng dụng
render();