# Hướng dẫn tính năng Quản lý FAQ (FAQ / Tutorial / About Us)
### Phân tích luồng & hướng dẫn sử dụng — Admin Panel

---

## Mục lục

1. [Tổng quan](#1-tổng-quan)
2. [Kiến trúc & luồng dữ liệu](#2-kiến-trúc--luồng-dữ-liệu)
3. [Cấu trúc file liên quan](#3-cấu-trúc-file-liên-quan)
4. [Data model](#4-data-model)
5. [Hướng dẫn sử dụng từng tính năng](#5-hướng-dẫn-sử-dụng-từng-tính-năng)
6. [API reference](#6-api-reference)
7. [Câu hỏi thường gặp (FAQ)](#7-câu-hỏi-thường-gặp-faq)
8. [Giới hạn hiện tại / lưu ý khi nhập liệu](#8-giới-hạn-hiện-tại--lưu-ý-khi-nhập-liệu)

---

## 1. Tổng quan

Tính năng **Quản lý FAQ** nằm trong `features/admin`, cho phép admin quản trị (CRUD) nội dung dùng chung một model `Faq` nhưng chia làm 3 loại (`type`), hiển thị bằng 3 tab riêng:

| Loại (`FaqType`) | Label UI | Mục đích |
| --- | --- | --- |
| `FAQ` | FAQ | Câu hỏi thường gặp |
| `TUTORIAL` | Tutorial | Bài hướng dẫn sử dụng |
| `ABOUT_US` | About Us | Nội dung giới thiệu |

Vì dùng chung 1 model + 1 form, tạo/sửa 3 loại này đều thao tác trên cùng một màn hình `FaqForm`, chỉ khác giá trị field `type`.

> **Lưu ý phạm vi:** đây hiện là tính năng **quản trị nội dung (admin-only)**. Trong codebase chưa có trang public để người dùng cuối xem/đọc FAQ — `viewCount`, `ratingCount`, `averageRating` là các field chỉ-đọc hiển thị trong bảng quản lý, không có UI nào trong repo này tăng/ghi các giá trị đó (khả năng được cập nhật bởi client khác hoặc backend).

---

## 2. Kiến trúc & luồng dữ liệu

```
┌───────────────────────────────────────────────────────────────────┐
│  src/app/(admin)/admin/faqs/...                                    │
│  (route mỏng, chỉ dynamic-import page component, ssr: false)       │
└───────────────────────────────┬────────────────────────────────────┘
                                 │
                                 ▼
┌───────────────────────────────────────────────────────────────────┐
│  features/admin/components/pages/                                  │
│  ├─ admin-faq-management-page.tsx   (danh sách + tab + search)     │
│  └─ admin-faq-form-page.tsx         (tạo mới / chỉnh sửa)          │
└───────────────────────────────┬────────────────────────────────────┘
                                 │ dùng
                                 ▼
┌───────────────────────────────────────────────────────────────────┐
│  features/admin/hooks/                                             │
│  ├─ queries/use-faqs.ts          → useFaqsByType(type)             │
│  ├─ queries/use-faq-detail.ts    → useFaqDetail(faqId)             │
│  └─ mutations/use-faq-mutations.ts → useCreateFaq / useUpdateFaq / │
│                                       useDeleteFaq                 │
│  (TanStack Query — cache key: adminKeys.faqs.*)                    │
└───────────────────────────────┬────────────────────────────────────┘
                                 │ gọi
                                 ▼
┌───────────────────────────────────────────────────────────────────┐
│  services/admin/admin-faq-api.ts                                   │
│  getFaqs / getFaqsByType / getFaqById / createFaq / updateFaq /    │
│  deleteFaq  →  apiGet/apiPost/apiPut/apiDelete (non-throw)          │
└───────────────────────────────┬────────────────────────────────────┘
                                 │
                                 ▼ HTTP  /faq, /faq/type/{type}, /faq/{id}
                          Backend API
```

**Luồng tạo/sửa FAQ chi tiết:**

```
User mở form → FaqForm (react-hook-form + zodResolver(faqSchema))
   → nhập Tên / Mô tả / Loại / Nội dung (EditorRoot - Tiptap rich text, preset "minimal")
   → submit → onSubmit(payload: FaqPayload)
        ├─ Tạo mới → useCreateFaq().mutateAsync(payload)
        │      → invalidate adminKeys.faqs.byType(payload.type)
        └─ Chỉnh sửa → useUpdateFaq().mutateAsync({ faqId, payload, oldType })
               → invalidate detail(faqId), byType(type mới)
               → nếu đổi loại: invalidate luôn byType(type cũ)
               → invalidate faqs.all
   → thành công (statusCode < 400 && có data) → router.push(FAQS?type=payload.type)
   → thất bại → toast lỗi, ở lại form
```

`useDeleteFaq(type)` xóa xong sẽ **cập nhật cache trực tiếp** (`setQueryData` filter bỏ item) rồi mới `invalidateQueries` — giúp bảng biến mất ngay không cần chờ refetch.

---

## 3. Cấu trúc file liên quan

| File | Vai trò |
| --- | --- |
| `src/shared/types/faq.ts` | Type `FaqType`, `FaqResponse`, `FaqPayload` |
| `src/services/admin/admin-faq-api.ts` | Gọi API `/faq` (get/getByType/getById/create/update/delete) |
| `src/services/admin/admin.key.ts` | `adminKeys.faqs.*` — query key cho TanStack Query |
| `src/features/admin/config/faq-config.ts` | Danh sách loại FAQ, label, empty-text, helper `isFaqType/getFaqTypeLabel` |
| `src/features/admin/schemas/faq-schema.ts` | Zod schema validate form (tên, nội dung không rỗng sau khi strip HTML) |
| `src/features/admin/hooks/queries/use-faqs.ts` | Hook lấy danh sách theo loại |
| `src/features/admin/hooks/queries/use-faq-detail.ts` | Hook lấy chi tiết 1 FAQ theo id |
| `src/features/admin/hooks/mutations/use-faq-mutations.ts` | Hook create/update/delete |
| `src/features/admin/components/organisms/faq-form.tsx` | Form dùng chung cho tạo & sửa |
| `src/features/admin/components/molecules/faq-delete-dialog.tsx` | Dialog xác nhận xóa |
| `src/features/admin/components/pages/admin-faq-management-page.tsx` | Trang danh sách (tab + search + table) |
| `src/features/admin/components/pages/admin-faq-form-page.tsx` | Trang tạo/sửa (wrap `FaqForm`) |
| `src/app/(admin)/admin/faqs/page.tsx` | Route danh sách |
| `src/app/(admin)/admin/faqs/create/page.tsx` | Route tạo mới |
| `src/app/(admin)/admin/faqs/[faqId]/edit/page.tsx` | Route chỉnh sửa |
| `src/shared/config/routes.ts` | `ROUTES.ADMIN.FAQS / FAQ_CREATE(type) / FAQ_EDIT(faqId)` |
| `src/shared/config/admin-nav-route.tsx` | Mục "Quản lý FAQ" trong sidebar admin |

---

## 4. Data model

```ts
type FaqType = "FAQ" | "TUTORIAL" | "ABOUT_US";

interface FaqResponse {
  id: string;
  name: string;
  description?: string | null;
  content: string;          // HTML từ rich text editor
  type: FaqType;
  attachmentId?: string | null;
  viewCount: number;        // chỉ đọc, hiển thị trong bảng
  ratingCount: number;      // chỉ đọc
  averageRating: number;    // chỉ đọc
}

interface FaqPayload {      // dùng khi tạo/sửa
  name: string;
  description?: string | null;
  content: string;
  type: FaqType;
  attachmentId?: string | null;
}
```

Validate (`faqSchema`):
- `name`: bắt buộc, không để trống (đã `trim`).
- `content`: bắt buộc — được coi là hợp lệ chỉ khi còn nội dung **sau khi strip hết thẻ HTML** (tránh case chỉ có `<p></p>` rỗng).
- `type`: phải thuộc `FAQ_TYPE_VALUES`.
- `description`, `attachmentId`: optional.

---

## 5. Hướng dẫn sử dụng từng tính năng

### 5.1 Xem danh sách FAQ theo loại

1. Vào sidebar admin → **Quản lý FAQ** (`/admin/faqs`).
2. Trang mặc định mở tab `FAQ` (`DEFAULT_FAQ_TYPE`). Chuyển tab để xem `Tutorial` / `About Us` — URL đổi theo `?type=...` nên có thể chia sẻ link trực tiếp tới 1 tab.
3. Bảng hiển thị: Tên, Mô tả, Loại, Lượt xem, Số đánh giá, Điểm TB, Hành động (Sửa/Xóa). Bảng dùng virtualized table (`react-virtuoso`) nên load nhanh kể cả danh sách dài.
4. Nếu API lỗi → bảng hiện "Không thể tải dữ liệu FAQ"; nếu danh sách rỗng → hiện empty-text riêng theo từng loại (vd "Không có FAQ nào").

### 5.2 Tìm kiếm trong danh sách

- Gõ vào ô "Tìm kiếm FAQ" ở góc phải — lọc **client-side, tức thời**, không gọi API.
- Cách match: gộp `name + description + type + viewCount + ratingCount + averageRating` thành 1 chuỗi lowercase rồi kiểm tra `includes`.
- Đổi tab sẽ tự xóa từ khóa tìm kiếm đang nhập.

### 5.3 Tạo mới FAQ / Tutorial / About Us

1. Ở trang danh sách, đang đứng tab nào bấm nút **"Thêm"** sẽ tạo FAQ mặc định thuộc loại đó (query `?type=` được truyền sẵn qua route).
2. Điền form:
   - **Tên** (bắt buộc)
   - **Mô tả** (tuỳ chọn, textarea ngắn)
   - **Loại** (select — có thể đổi khác với loại mặc định lúc bấm "Thêm")
   - **Nội dung** (rich text editor — bôi đen để hiện toolbar nổi, hỗ trợ định dạng cơ bản)
3. Bấm **Lưu**. Thành công → toast báo + tự điều hướng về danh sách đúng tab của `type` vừa chọn. Thất bại → toast lỗi, dữ liệu form giữ nguyên để sửa lại.

### 5.4 Chỉnh sửa FAQ

1. Từ danh sách, bấm icon bút chì trên dòng cần sửa → vào `/admin/faqs/{faqId}/edit`.
2. Trang tự gọi `useFaqDetail(faqId)` để tải dữ liệu hiện có và đổ vào form (kể cả nội dung rich text).
3. Đang tải → hiện "Đang tải FAQ...". Lỗi hoặc không tìm thấy → hiện thông báo "Không thể tải FAQ" kèm nút quay lại danh sách.
4. Sửa xong bấm **Lưu**:
   - Nếu **không đổi loại**: chỉ tab hiện tại được refresh.
   - Nếu **đổi loại** (vd từ `FAQ` sang `Tutorial`): hệ thống tự invalidate cache của cả loại cũ lẫn loại mới, nên item sẽ "biến mất" khỏi tab cũ và "xuất hiện" ở tab mới mà không cần F5.

### 5.5 Xóa FAQ

1. Bấm icon thùng rác trên dòng cần xóa → hiện dialog xác nhận, có nêu rõ tên FAQ sắp xóa và cảnh báo "không thể hoàn tác" (xóa luôn dữ liệu lượt xem/đánh giá liên quan).
2. Xác nhận **Xóa** → gọi API xóa; item được gỡ khỏi bảng ngay lập tức (optimistic-style qua `setQueryData`), không cần chờ load lại trang.

---

## 6. API reference

| Hành động | Hook | Service function | Endpoint |
| --- | --- | --- | --- |
| Danh sách tất cả loại | *(không có hook riêng, `getFaqs` tồn tại nhưng chưa được dùng ở UI)* | `getFaqs()` | `GET /faq` |
| Danh sách theo loại | `useFaqsByType(type)` | `getFaqsByType(type)` | `GET /faq/type/{type}` |
| Chi tiết 1 FAQ | `useFaqDetail(faqId)` | `getFaqById(id)` | `GET /faq/{id}` |
| Tạo mới | `useCreateFaq()` | `createFaq(payload)` | `POST /faq` |
| Cập nhật | `useUpdateFaq()` | `updateFaq(id, payload)` | `PUT /faq/{id}` |
| Xóa | `useDeleteFaq(type)` | `deleteFaq(id)` | `DELETE /faq/{id}` |

Tất cả đi qua `apiService` non-throw: response luôn trả về `ApiResponse<T> | null`; UI coi `statusCode >= 400` hoặc thiếu `data` là case lỗi.

---

## 7. Câu hỏi thường gặp (FAQ)

**Q: Tôi muốn thêm dữ liệu cho cả 3 loại (FAQ, Tutorial, About Us) thì làm ở đâu?**
A: Cùng một chỗ — `/admin/faqs`. Không có 3 màn hình riêng; chỉ cần chọn đúng **Loại** trong form khi tạo/sửa. Bấm nút "Thêm" ở tab nào thì loại mặc định sẽ tự set theo tab đó, nhưng vẫn đổi được trong form trước khi lưu.

**Q: Nhập xong nội dung nhưng bấm Lưu báo lỗi "Nội dung không được để trống" dù tôi thấy có chữ?**
A: Validate strip hết thẻ HTML trước khi kiểm tra rỗng. Nếu editor chỉ còn thẻ rỗng kiểu `<p></p>` hoặc toàn khoảng trắng/`&nbsp;` thì vẫn bị coi là rỗng — cần gõ nội dung thật vào editor.

**Q: Có giới hạn độ dài cho Tên hay Mô tả không?**
A: Hiện schema chỉ bắt buộc `name` không rỗng, không giới hạn số ký tự tối đa ở frontend. Nếu backend có giới hạn riêng, lỗi sẽ trả về qua `response.message` và hiển thị toast.

**Q: Đổi Loại của một FAQ đã có sẵn thì dữ liệu cũ (lượt xem, đánh giá) có mất không?**
A: Không, đây là update trên cùng 1 bản ghi (`PUT /faq/{id}`), chỉ đổi field `type`. `viewCount`/`ratingCount`/`averageRating` do backend quản lý, không bị reset bởi thao tác sửa ở FE.

**Q: Có upload được ảnh/file đính kèm khi tạo FAQ không?**
A: Model có field `attachmentId` nhưng **form hiện tại chưa có UI chọn/upload file** — field này luôn được gửi là `null`. Nếu cần đính kèm, phải bổ sung UI upload (liên quan tới flow upload attachment chung của hệ thống) trước.

**Q: Lượt xem (viewCount) / Số đánh giá (ratingCount) / Điểm trung bình lấy từ đâu, có thể sửa tay không?**
A: Đây là field chỉ-đọc trả về từ backend, hiển thị trong bảng quản lý để tham khảo. Trong repo này không có form hoặc action nào để admin chỉnh sửa trực tiếp các số liệu đó.

**Q: Người dùng cuối (không phải admin) xem FAQ ở đâu trên web?**
A: Hiện repo **chưa có trang public** hiển thị nội dung FAQ/Tutorial/About Us cho người dùng — chỉ có màn quản trị nội bộ. Nếu cần trang hiển thị công khai, đó là việc cần làm thêm (feature mới), không nằm trong phạm vi `features/admin` hiện tại.

**Q: Tìm kiếm trong danh sách có gọi API không, có tìm được cả FAQ ở tab khác không?**
A: Không gọi API — tìm kiếm chỉ lọc trên dữ liệu đã tải của **tab đang mở**. Muốn tìm ở loại khác phải chuyển tab trước.

**Q: Xóa nhầm FAQ có khôi phục lại được không?**
A: Không — dialog xóa đã cảnh báo rõ đây là hành động không thể hoàn tác và sẽ xóa kèm dữ liệu lượt xem/đánh giá liên quan. Cần thao tác cẩn thận, đặc biệt khi đang "làm dữ liệu" hàng loạt.

**Q: Muốn nhập nhiều FAQ cùng lúc (bulk import) có hỗ trợ không?**
A: Chưa — hiện chỉ có form tạo từng cái một (`POST /faq` từng lần qua UI). Nhập số lượng lớn cần thao tác thủ công lặp lại hoặc bổ sung tính năng import riêng (không có sẵn trong code hiện tại).

---

## 8. Giới hạn hiện tại / lưu ý khi nhập liệu

- **Không có trang public hiển thị FAQ** cho end-user — chỉ có trang quản trị.
- **Chưa hỗ trợ upload attachment** dù model đã có field `attachmentId`.
- **Không có bulk import/export** — tạo dữ liệu phải làm từng FAQ một qua form.
- `getFaqs()` (lấy tất cả, không phân loại) đã có ở service nhưng **chưa được dùng** ở bất kỳ hook/UI nào — nếu cần dùng phải tự viết hook mới.
- Tìm kiếm trong danh sách là **client-side theo tab hiện tại**, không phải full-text search từ backend.
