const accountURL = "http://localhost:3000/accounts";
const registerForm = document.getElementById("registerForm"); // Lấy form thay vì lấy nút

const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");

async function addUser(e) {
    // Ngăn chặn trang bị load lại
    e.preventDefault();

    let email = emailInput.value.trim();
    let password = passwordInput.value.trim();
    let confirmPassword = confirmPasswordInput.value.trim();
    let username = usernameInput.value.trim();

    // 1. Kiểm tra nhập đủ thông tin
    if (!email || !password || !username) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    if (username.length < 6 || username.length > 18) {
            alert("Username phải có độ dài từ 6 đến 18 ký tự!");
            return;
        }

    if (password.length < 8 || password.length > 20) {
        alert("Username phải có độ dài từ 8 đến 20 ký tự!");
        return;
    }

    // 2. Kiểm tra mật khẩu khớp nhau
    if (password !== confirmPassword) {
        alert("Mật khẩu xác nhận không khớp!");
        return;
    }

    try {
        // 3. Kiểm tra email đã tồn tại chưa
        const response = await fetch(`${accountURL}?email=${email}`);
        const response2 = await fetch(`${accountURL}?username=${username}`);
        const data = await response.json();
        const data2 = await response2.json();

        if (data.length > 0) {
            alert("Email đã được đăng ký!");
        } else if (data2.length > 0) {
            alert("Username đã được đăng ký!");
        } else {
            // 4. Gửi dữ liệu đăng ký
            const res = await fetch(accountURL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username,
                    email,
                    password,
                    role: "user"
                })
            });

            if (res.ok) {
                alert("Đăng ký thành công!");

            } else {
                alert("Có lỗi khi đăng ký!");
            }
        }
    } catch (err) {
        console.error("Lỗi:", err);
        alert("Lỗi kết nối đến server!");
    }
}

// Lắng nghe sự kiện submit của Form
registerForm.addEventListener("submit", addUser);