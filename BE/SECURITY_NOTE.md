# ⚠️ Security Note / Lưu ý Bảo mật

## Current Configuration / Cấu hình hiện tại

**Passwords are stored in PLAIN TEXT (no hashing)**  
**Mật khẩu được lưu dưới dạng VĂN BẢN THUẦN (không mã hóa)**

This is done for **DEVELOPMENT/TESTING ONLY**!  
Điều này chỉ dành cho **PHÁT TRIỂN/THỬ NGHIỆM**!

## ⛔ DO NOT USE IN PRODUCTION / KHÔNG DÙNG CHO PRODUCTION

**Current setup:**

```python
def get_password_hash(password: str) -> str:
    return password  # Just returns plain text!

def verify_password(plain_password: str, stored_password: str) -> bool:
    return plain_password == stored_password  # Simple comparison
```

## 🔒 For Production, Use Password Hashing / Cho Production, dùng mã hóa

### Option 1: Use bcrypt (Recommended)

1. Install dependencies:

```bash
pip install passlib[bcrypt]
```

2. Update `app/utils/security.py`:

```python
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)
```

### Option 2: Use Argon2 (More secure)

1. Install dependencies:

```bash
pip install passlib[argon2]
```

2. Update `app/utils/security.py`:

```python
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["argon2"], deprecated="auto")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)
```

## Why Plain Text is Bad / Tại sao văn bản thuần không tốt

1. **Security breach**: If database is compromised, all passwords are exposed  
   **Vi phạm bảo mật**: Nếu database bị xâm nhập, tất cả mật khẩu bị lộ

2. **No password rotation**: Can't tell when password was last changed  
   **Không xoay vòng mật khẩu**: Không biết khi nào mật khẩu được đổi

3. **Compliance issues**: Violates most security standards (GDPR, PCI-DSS, etc.)  
   **Vi phạm tuân thủ**: Vi phạm hầu hết tiêu chuẩn bảo mật

4. **User trust**: Users expect their passwords to be protected  
   **Lòng tin người dùng**: Người dùng mong đợi mật khẩu được bảo vệ

## Current Status / Trạng thái hiện tại

✅ **Good for**: Local development, testing, demos  
✅ **Tốt cho**: Phát triển local, testing, demos

❌ **Bad for**: Production, public deployment, real users  
❌ **Không tốt cho**: Production, triển khai công khai, người dùng thật

## Migration Path / Lộ trình chuyển đổi

When ready for production / Khi sẵn sàng cho production:

1. Update `requirements.txt` with password hashing library
2. Update `app/utils/security.py` with proper hashing
3. Migrate existing passwords (create migration script)
4. Test authentication flow
5. Deploy!

---

**Remember**: This simplified version is ONLY for development convenience!  
**Nhớ nhé**: Phiên bản đơn giản này CHỈ để thuận tiện phát triển!

🔐 Always use proper password hashing in production! 🔐
