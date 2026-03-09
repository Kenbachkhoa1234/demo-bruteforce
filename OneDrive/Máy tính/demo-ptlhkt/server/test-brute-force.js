async function testRateLimit() {
  console.log("🚀 Bắt đầu mô phỏng Brute Force (Thử đăng nhập liên tục)...\n");
  
  for (let i = 1; i <= 6; i++) {
    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'admin', password: `wrongpassword${i}` })
      });
      
      const data = await response.json();
      
      console.log(`Lần thử ${i} - Mã trạng thái HTTP: ${response.status}`);
      console.log(`Kết quả: ${data.message || data}\n`);
      
    } catch (error) {
      console.log(`Lần thử ${i} - Lỗi: ${error.message}\n`);
    }
    
    // Đợi 100ms giữa các lần request
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  console.log("🏁 Kiểm tra hoàn tất!");
}

testRateLimit();
