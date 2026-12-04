# ⚡ Bing Auto Search — Tự động làm nhiệm vụ Microsoft Rewards (v2.4.0)

Tiện ích mở rộng (**Manifest V3**) dành cho **Microsoft Edge** và **Google Chrome** giúp tự động hoàn thành trọn bộ nhiệm vụ kiếm điểm **Microsoft Rewards** hằng ngày: từ tìm kiếm PC/Mobile giả lập thao tác thật, Daily Set, Quest, **Explore on Bing**, **Check-In chuẩn App iOS (`SAIOS`) + nhận thẻ thưởng App (`Sapphire`)**, **Đọc báo đúng quota còn thiếu (`SAAndroid`)**, **Visual Search siêu tốc qua `/images/kblob` (`bcid` thật)**, **tự bật Bảo vệ Streak & kích hoạt Perk x2 Search**, cho đến tự nhận điểm thưởng chờ (*Ready to claim*).

---

## 📥 Tải về nhanh (File `.zip` cài đặt ngay)

👉 **[Bấm vào đây để tải `Bing-Auto-Search-v2.4.0.zip` (Bản mới nhất)](https://github.com/longbtran-dev/bing-auto-search/releases/latest/download/Bing-Auto-Search-v2.4.0.zip)**

*(Hoặc bạn cũng có thể bấm trực tiếp vào tệp [`Bing-Auto-Search-v2.4.0.zip`](./Bing-Auto-Search-v2.4.0.zip) ngay trong danh sách file của repo rồi chọn **Download raw file**).*

---

## 🆕 Điểm mới trong bản `v2.4.0`
1. **Check-In chuẩn kênh `SAIOS` + Quét thẻ thưởng ẩn trên App (`Sapphire`) + Đọc báo thông minh (`SAAndroid`)**:
   - Chuyển sang giao thức `SAIOS` (`type: 103`, `BingSapphire/startapp`), kiểm tra trước `last_updated` trong ngày để không gửi POST thừa, đồng thời quét thêm các thẻ thưởng ẩn `sapphire` trên mobile.
   - Đọc báo (*Read to Earn*) tự kiểm tra chính xác `pointprogress / pointmax` (`0~30đ`): nếu đã đủ `30/30đ` sẽ bỏ qua ngay trong `<0.5s`, nếu đọc dở chỉ đọc đúng số bài còn thiếu.
2. **Visual Search thế hệ mới qua `/images/kblob` (`bcid` thật) + Kích hoạt Streak (`activityType = 714`)**:
   - Tự kích hoạt `visualsearch_streak_activation_v2` trên `/earn` qua Next.js Server Action (`714`).
   - Tự lấy ảnh nền Bing mới mỗi ngày, gửi lên `/images/kblob` để sinh mã `bcid` thật và báo cáo trực tiếp qua `/rewardsapp/reportActivity` không cần nhập link/file ảnh thủ công (vẫn giữ chế độ mở tab trình duyệt làm dự phòng).
3. **Hoàn thành trọn vẹn thẻ `"Explore on Bing"` (`SearchOnBing`)**:
   - Tự động kích hoạt thẻ trên `/earn` rồi tìm kiếm tối đa 3 từ khóa khớp đúng chủ đề (từ bộ 48 chủ đề tích hợp sẵn trong `explore_queries.js` kèm tham số `&cg=`) thay vì chỉ mở link thẻ.
4. **Tự động bật `Streak Protection` & kích hoạt `Perk nhân đôi điểm Search (2x)`**:
   - Trước mỗi phiên chạy, tự kiểm tra nếu **Bảo vệ Streak** đang bị tắt (mà vẫn còn ngày bảo vệ `> 0`) sẽ tự gạt bật lại `[true]`, đồng thời tự kích hoạt sự kiện **2x Search Points** nếu tài khoản được tặng.

---

## ✨ Tính năng nổi bật

### 1. Chạy Full Combo hoặc Chạy lẻ 1-Click từng tính năng
Ngay khi mở Popup tiện ích, toàn bộ các tính năng được tách thành **10 nút chạy lẻ độc lập (1-Click)** kèm trạng thái trực tiếp (`✅ Đã xong`, `⏳ Đang chạy`, `❌ Lỗi`). Nếu có mục nào bị lỗi mạng hoặc sót điểm, chỉ cần **1 click** vào đúng mục đó để chạy lại mà không phải chạy lại từ đầu:

| Nút 1-Click | Chức năng chi tiết |
| :--- | :--- |
| **📅 Check-In** | Tự lấy OAuth Token, điểm danh hằng ngày chuẩn kênh `SAIOS` (`type: 103`) và nhận thêm các thẻ thưởng App (`sapphire`). |
| **📰 Đọc báo** | Kiểm tra tiến độ `pointprogress/pointmax` (`30đ`) trên kênh `SAAndroid` và tự động đọc đúng số bài báo còn thiếu. |
| **🎁 Daily Set** | Tự động quét và hoàn thành toàn bộ thẻ **Daily Set** & **More Activities** trong ngày, tự đóng các tab phụ sau khi nhận điểm. |
| **🎯 Làm Quest** | Quét trang `/earn`, tự động bấm tuần tự vào các mốc nhiệm vụ **Quest / Punchcard** đã mở khóa (`1/5 → 2/5 → ...`) và bỏ qua các mốc đang khóa. |
| **🧭 Explore Bing** | Kích hoạt thẻ **Explore on Bing** và tự tìm kiếm từ khóa khớp đúng chủ đề (48 chủ đề) kèm tham số `cg` cho đến khi nhận điểm. |
| **📷 Visual Search** | Sinh `bcid` thật từ ảnh nền Bing qua `/images/kblob` + báo cáo `/rewardsapp/reportActivity` để hoàn thành **Visual Search Streak** (+5đ/ngày & mốc 7 ngày). |
| **🛡️ Streak & Perk** | Tự động bật **Bảo vệ chuỗi ngày (Streak Protection)** nếu đang tắt và kích hoạt **Perk x2 điểm Search** nếu có. |
| **💰 Claim Điểm** | Tự động kiểm tra mục **Ready to claim** trên Dashboard và nhận điểm thưởng chờ. |
| **💻 Search PC** | Chạy riêng phần tìm kiếm máy tính (tự tính số lượt còn thiếu nếu trong ngày đã tìm kiếm dở). |
| **📱 Search Mobile** | Tự động giả lập cấu hình phần cứng & trình duyệt iPhone Safari để chạy riêng phần tìm kiếm điện thoại. |

### 2. Tương thích hoàn toàn với Microsoft Edge & Chrome
- Vượt qua giới hạn chặn `executeScript` trên trang `rewards.bing.com` của Microsoft Edge bằng cơ chế đọc dữ liệu RSC/Flyout kết hợp Server Action.
- Kho hơn **100.000+ tổ hợp từ khóa** tiếng Việt & tiếng Anh tự nhiên, không trùng lặp.
- Giả lập gõ từng ký tự, di chuyển chuột theo đường cong Bézier và cuộn trang đọc bài tự nhiên để hạn chế tối đa cảnh báo tìm kiếm bất thường.

---

## 🛠️ Hướng dẫn cài đặt (Chỉ mất 1 phút)

### Bước 1: Tải và giải nén
1. Tải tệp **[`Bing-Auto-Search-v2.4.0.zip`](https://github.com/longbtran-dev/bing-auto-search/releases/latest/download/Bing-Auto-Search-v2.4.0.zip)** về máy tính.
2. Nhấp chuột phải vào file `.zip` vừa tải → chọn **Extract All...** (*Giải nén tất cả*) hoặc **Extract to Bing-Auto-Search-v2.4.0\** ra một thư mục cố định trên máy (không xóa thư mục này sau khi cài).

---

### Bước 2A: Cài đặt trên **Microsoft Edge** *(Khuyên dùng)*
1. Mở trình duyệt **Microsoft Edge**, nhập địa chỉ sau vào thanh URL rồi nhấn `Enter`:
   ```text
   edge://extensions
   ```
2. Ở cột menu bên trái (hoặc góc phải), bật công tắc **Chế độ nhà phát triển** (*Developer mode*).
3. Nhấn nút **Tải tiện ích đã giải nén** (*Load unpacked*) ở góc trên.
4. Chọn đúng thư mục vừa giải nén ở Bước 1 (thư mục mà bên trong có chứa tệp `manifest.json`) → bấm **Select Folder**.
5. Nhấn vào biểu tượng mảnh ghép 🧩 trên thanh công cụ trình duyệt và **Ghim (Pin)** tiện ích **Bing Auto Search** ra ngoài để tiện bấm.

---

### Bước 2B: Cài đặt trên **Google Chrome / Brave / Cốc Cốc**
1. Mở trình duyệt, nhập địa chỉ sau vào thanh URL rồi nhấn `Enter`:
   ```text
   chrome://extensions
   ```
2. Bật công tắc **Chế độ dành cho nhà phát triển** (*Developer mode*) ở góc trên bên phải.
3. Nhấn nút **Tải tiện ích đã giải nén** (*Load unpacked*) ở góc trên bên trái.
4. Chọn thư mục vừa giải nén ở Bước 1 (có chứa tệp `manifest.json`) → bấm **Select Folder**.
5. Ghim biểu tượng **Bing Auto Search** lên thanh công cụ.

---

## 🚀 Hướng dẫn sử dụng

1. **Đăng nhập tài khoản Microsoft**:
   - Trước khi chạy lần đầu, hãy truy cập [https://www.bing.com](https://www.bing.com) và [https://rewards.bing.com](https://rewards.bing.com), đảm bảo tài khoản Microsoft của bạn đã đăng nhập sẵn trên trình duyệt.
2. **Kiểm tra nhanh trạng thái trong ngày**:
   - Mở Popup tiện ích lên, tiện ích sẽ tự động quét nhanh tiến độ hiện tại trên Microsoft Rewards (số điểm Search PC/Mobile đã đạt, thẻ Daily Set còn lại, trạng thái Visual Search, điểm chờ Claim). Bạn có thể bấm nút **`↻ Kiểm tra`** bất cứ lúc nào để làm mới.
3. **Cách 1 — Chạy tự động toàn bộ (Full Combo)**:
   - Chọn các mục bạn muốn chạy tự động ở phần **Tùy chọn (Khi bấm Chạy tất cả)** bên dưới.
   - Bấm nút lớn **`▶ Chạy tất cả (Theo tùy chọn)`**. Tiện ích sẽ lần lượt thực hiện: *Bảo vệ Streak & Perk x2 → Daily Set → Làm Quest → Explore on Bing → Visual Search → Check-In (`SAIOS` + thẻ App) → Đọc báo (`SAAndroid`) → Tìm kiếm PC → Tìm kiếm Mobile → Claim điểm*.
4. **Cách 2 — Chạy lẻ 1-Click hoặc Chạy lại mục bị lỗi**:
   - Nếu sau khi chạy xong có mục nào báo viền đỏ (`❌`) hoặc vàng (`⚠️`), hoặc bạn chỉ muốn làm riêng 1 nhiệm vụ cụ thể (ví dụ chỉ muốn **Đọc báo** hoặc chỉ **Search Mobile**), hãy bấm trực tiếp vào ô tương ứng trong lưới **⚡ Chạy lẻ từng tính năng (1-Click)**.
   - Trong lúc bất kỳ tác vụ nào đang chạy, bạn đều có thể bấm nút màu đỏ **`⏹ Dừng...`** để ngắt ngay lập tức.

---

## ⚙️ Giải thích các cài đặt quan trọng

- **Số lần tìm kiếm & Số lần Mobile**: Số lượt tìm kiếm mỗi phiên (mặc định tài khoản Level 2 là `30` lượt PC = 90 điểm và `20` lượt Mobile = 60 điểm). Khi chạy lẻ `Search PC` hoặc `Search Mobile`, tool sẽ tự tính số lượt còn thiếu trong ngày để không chạy dư.
- **Delay tìm kiếm & Đóng tab sau (giây)**: Khoảng thời gian nghỉ ngẫu nhiên giữa các lượt tìm kiếm. Nên giữ mức mặc định (`7~12s` nghỉ và `3~6s` đọc trang, hoặc tăng cao hơn nếu tài khoản đang bị giới hạn Cooldown 15 phút).
- **Kiểu tìm**:
  - `⌨️ Nhập chữ` *(Khuyên dùng)*: Giả lập chuột và gõ từng phím trực tiếp vào ô tìm kiếm Bing.
  - `⚡ Tìm thẳng`: Mở trực tiếp URL tìm kiếm (nhanh hơn nhưng kém tự nhiên hơn).
- **Hiển thị**:
  - `👁 Xem tab`: Mở tab trực tiếp để quan sát.
  - `🔇 Chạy nền`: Mở tab tìm kiếm ở nền để bạn vẫn làm việc khác trên tab hiện tại.
- **Smart Mode (`🛡️`)**: Khi bật, nếu phát hiện tài khoản mới tạo dưới 3 ngày tuổi sẽ tự động giảm nhẹ số lượt tìm kiếm và tạm bỏ qua Check-In/Đọc báo để bảo vệ tài khoản mới.
- **Farm Mode (`🤖`)**: Dành riêng cho hệ thống chạy tự động nhiều profile (tự khởi chạy khi mở trình duyệt và tự đóng cửa sổ khi hoàn tất). **Người dùng thông thường hãy để ở chế độ `Thường`**.

---

## ❓ Câu hỏi thường gặp & Xử lý lỗi (FAQ)

**1. Khi chạy xuất hiện thanh thông báo `"Bing Auto Search started debugging this browser"` ở đầu trình duyệt là gì?**
- Đây là cơ chế hoàn toàn bình thường của trình duyệt khi tiện ích sử dụng quyền `chrome.debugger` để gõ phím thật vào ô tìm kiếm và gửi yêu cầu nhận điểm Quest/Claim trên Edge. **Tuyệt đối không bấm nút `Cancel` / `Hủy`** trên thanh đó trong lúc tiện ích đang chạy; thanh này sẽ tự tắt ngay khi gõ xong từ khóa.

**2. Check-In hoặc Đọc báo báo `❌ Lỗi Token` thì làm sao?**
- Nguyên nhân thường do phiên đăng nhập `login.live.com` hết hạn hoặc mạng chập chờn. Hãy mở một tab vào [https://rewards.bing.com](https://rewards.bing.com) kiểm tra xem đã đăng nhập chưa, sau đó mở lại tiện ích và bấm **1 click** vào nút `📅 Check-In` hoặc `📰 Đọc báo` để chạy lại.

**3. Visual Search báo `⚠️ Chưa xong (0/1)`?**
- Đôi khi máy chủ Microsoft đồng bộ chậm vài giây hoặc chặn lượt tải ảnh đầu tiên. Hãy bấm lại nút `📷 Visual Search` thêm 1 lần để tiện ích thử cả hai phương thức (dán URL ảnh & tải file ảnh).

**4. Cách cập nhật khi có phiên bản mới?**
- Tải file `.zip` phiên bản mới về, giải nén đè vào thư mục cũ, sau đó mở `edge://extensions` (hoặc `chrome://extensions`) và nhấn nút **Tải lại (`↻` Reload)** ở thẻ tiện ích **Bing Auto Search**.

---

## 📄 Giấy phép

Dự án được chia sẻ công khai nhằm mục đích học tập và tự động hóa cá nhân. Vui lòng sử dụng với tốc độ delay hợp lý để đảm bảo an toàn cho tài khoản Microsoft Rewards của bạn.
