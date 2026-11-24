# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# QR-Based Digital Catalog & Ordering System

**Project Type:** Web Application  
**Version:** 1.0.0  
**Status:** Ready for Development Planning  
**Backend:** Supabase  
**Architecture:** Guest Ordering + Seller Dashboard  
**Priority:** Mobile-first, Security-first, Reliability-first

---

# PART 1 — PRODUCT OVERVIEW

## 1.1 Product Vision

Membangun sebuah web-based digital catalog dan ordering system yang memungkinkan customer melakukan pemesanan produk secara mandiri melalui QR Code tanpa perlu membuat akun atau mengunduh aplikasi.

Customer dapat melihat katalog, memilih produk, memasukkan produk ke keranjang, melakukan checkout, membayar menggunakan QRIS fisik milik seller, dan memperoleh struk digital setelah pembayaran diverifikasi.

Di sisi lain, seller mempunyai dashboard khusus untuk mengelola produk, menerima pesanan, memverifikasi pembayaran, memproses pesanan, serta melihat laporan penjualan.

Sistem harus sederhana bagi customer, efisien bagi seller, dan memiliki fondasi teknis yang aman serta mudah dikembangkan.

## 1.2 Problem Statement

Permasalahan yang ingin diselesaikan:

1. Customer masih harus bertanya langsung mengenai produk dan harga.
2. Pencatatan pesanan secara manual berpotensi menyebabkan kesalahan.
3. Seller kesulitan mengelola pesanan ketika jumlah customer meningkat.
4. Pembayaran manual membutuhkan proses verifikasi.
5. Tidak tersedia pencatatan transaksi yang terstruktur.
6. Seller membutuhkan laporan penjualan tanpa harus menghitung transaksi secara manual.

## 1.3 Product Objectives

- Menyediakan katalog digital yang dapat diakses melalui QR Code.
- Memungkinkan customer melakukan pemesanan tanpa registrasi.
- Mempermudah seller mengelola pesanan.
- Menyediakan sistem verifikasi pembayaran manual.
- Menghasilkan struk digital setelah pembayaran dikonfirmasi.
- Menyediakan laporan transaksi dan penjualan.
- Memastikan data transaksi konsisten dan aman.
- Mengoptimalkan pengalaman penggunaan smartphone.

## 1.4 Target Users

### Customer
Pengunjung toko yang ingin melihat produk dan melakukan pemesanan.

Karakteristik:
- Tidak wajib mempunyai akun.
- Mengakses website melalui QR Code.
- Mayoritas menggunakan smartphone.
- Menginginkan proses pemesanan sederhana.
- Melakukan pembayaran menggunakan QRIS fisik.

### Seller
Pemilik atau pengelola toko yang bertanggung jawab terhadap operasional.

Karakteristik:
- Memiliki akun untuk login.
- Mengelola katalog.
- Menerima dan memproses pesanan.
- Memverifikasi pembayaran.
- Memantau laporan penjualan.

---

# PART 2 — SYSTEM SCOPE

## 2.1 User Roles

Sistem memiliki dua role utama.

| Role | Access |
|---|---|
| Guest Customer | Public catalog, cart, checkout, order tracking, receipt |
| Seller | Seller dashboard dan seluruh fitur pengelolaan toko |

### Guest Customer

Tidak membutuhkan autentikasi Supabase.

Customer dapat:
- Membuka katalog.
- Melihat detail produk.
- Memilih variasi produk jika tersedia.
- Menambahkan produk ke cart.
- Mengubah jumlah produk.
- Menghapus produk.
- Checkout.
- Memasukkan nama.
- Memasukkan nomor telepon secara opsional.
- Menambahkan catatan.
- Melihat instruksi pembayaran.
- Melihat status pesanan.
- Mengakses struk digital.

Customer tidak dapat:
- Mengakses seller dashboard.
- Mengubah harga produk.
- Mengubah status pembayaran.
- Mengubah status pesanan.
- Mengakses transaksi customer lain.
- Mengakses informasi internal seller.

### Seller

Seller wajib login menggunakan Supabase Authentication.

Seller dapat:
- Mengakses dashboard.
- Mengelola produk.
- Mengelola kategori.
- Mengelola stok.
- Melihat pesanan.
- Memverifikasi pembayaran.
- Memperbarui status pesanan.
- Melihat riwayat transaksi.
- Melihat laporan penjualan.
- Mengelola informasi toko.
- Mengatur QRIS dan notifikasi.

## 2.2 MVP Scope

### Included

- Public digital catalog.
- Guest shopping cart.
- Guest checkout.
- Product and category management.
- Inventory management.
- Order management.
- Manual QRIS payment verification.
- Order status management.
- Digital receipt.
- Order tracking menggunakan secure token.
- Seller authentication.
- Role-based authorization.
- Dashboard overview.
- Sales reports.
- WhatsApp notification handoff.
- Supabase integration.
- Responsive mobile-first UI.

### Excluded from MVP

- Payment gateway integration.
- Automatic QRIS payment verification.
- Customer account registration.
- Loyalty points.
- Discount campaign engine.
- Multi-store management.
- Delivery tracking.
- Advanced accounting.
- Subscription billing.
- Native Android/iOS applications.

---

# PART 3 — CUSTOMER EXPERIENCE

## 3.1 Customer Journey

Main workflow:

QR Scan → Catalog → Product Selection → Cart → Checkout → Payment → Seller Verification → Order Processing → Completed → Digital Receipt.

## 3.2 QR Code Entry

Customer melakukan scan QR Code yang ditempatkan di toko.

QR Code mengarahkan customer ke:

`https://domain.com/store/{store-slug}`

Requirements:

- Tidak membutuhkan login.
- QR Code memiliki URL yang stabil.
- Halaman katalog harus langsung dapat dibuka.
- Pastikan URL tidak mengandung informasi sensitif.
- Jika toko tidak aktif, tampilkan halaman store unavailable.
- QR Code dapat diunduh seller dalam format PNG.

## 3.3 Catalog Page

Menampilkan:

- Store logo.
- Store name.
- Store description.
- Store availability.
- Product categories.
- Product listing.
- Product image.
- Product name.
- Product price.
- Product availability.
- Cart indicator.

Functional requirements:

- Customer dapat memilih kategori.
- Customer dapat mencari produk.
- Customer dapat membuka detail produk.
- Customer dapat menambahkan produk ke cart.
- Produk tidak tersedia harus ditandai.
- Produk tidak tersedia tidak dapat ditambahkan ke cart.
- Perubahan katalog harus diperbarui tanpa harus melakukan deployment.

## 3.4 Product Detail

Informasi produk:

- Product image.
- Product name.
- Description.
- Price.
- Available stock.
- Product variant (jika tersedia).
- Quantity selector.
- Add to cart button.

Validations:

- Quantity minimal 1.
- Quantity tidak boleh melebihi stok.
- Harga tidak boleh ditentukan oleh frontend.
- Produk nonaktif tidak dapat dipesan.
- Perubahan stok harus divalidasi kembali saat checkout.

## 3.5 Shopping Cart

Cart menampilkan:

- Product name.
- Product image.
- Selected variant.
- Unit price.
- Quantity.
- Subtotal.
- Total quantity.
- Grand total.

Actions:

- Increase quantity.
- Decrease quantity.
- Remove item.
- Continue shopping.
- Proceed to checkout.

Cart behavior:

- Cart disimpan secara lokal menggunakan localStorage.
- Cart hanya menyimpan referensi produk, variasi, dan quantity.
- Harga yang tersimpan di client hanya untuk tampilan sementara.
- Harga final wajib dihitung ulang oleh server.
- Produk yang sudah tidak aktif harus ditandai.
- Jika stok berubah, customer harus menerima informasi perubahan.
- Cart harus tetap tersedia ketika halaman di-refresh.

## 3.6 Checkout

Checkout fields:

| Field | Required |
|---|---|
| Customer Name | Yes |
| Phone Number | No |
| Order Notes | No |
| Cart Items | Yes |

Validation:

- Nama tidak boleh kosong.
- Nama memiliki batas panjang.
- Nomor telepon divalidasi jika diisi.
- Nomor telepon tidak boleh berisi karakter yang tidak valid.
- Catatan memiliki batas karakter.
- Cart harus berisi minimal satu produk.
- Semua produk harus aktif.
- Semua quantity harus valid.
- Stok harus mencukupi.

Sebelum membuat order, tampilkan order summary:

- Customer name.
- Product list.
- Quantity.
- Unit price.
- Subtotal.
- Grand total.
- Payment method.

## 3.7 Order Creation

Server membuat order menggunakan data yang telah divalidasi.

Order ID harus unik dan mudah dibaca.

Contoh:

`ORD-20261124-0001`

Setiap order harus mempunyai:
- Internal UUID.
- Human-readable order number.
- Secure tracking token.
- Customer name.
- Optional phone.
- Order items snapshot.
- Total amount.
- Payment status.
- Order status.
- Created timestamp.
- Expiration timestamp.

PENTING:

- Jangan menggunakan order number sebagai satu-satunya authorization token.
- Gunakan secure random tracking token dengan entropy yang memadai.
- Tracking token tidak boleh mudah ditebak.
- Jangan expose informasi customer lain.
- Harga dan total dihitung server-side.
- Order creation harus atomic.

## 3.8 Payment Instructions

Payment method MVP:

`QRIS Physical — Manual Verification`

Workflow:

1. Customer menyelesaikan checkout.
2. Sistem membuat order dengan status `pending_payment`.
3. Customer diarahkan ke payment instruction page.
4. Customer mendapatkan informasi total pembayaran.
5. Customer diarahkan untuk melakukan pembayaran melalui QRIS fisik di toko.
6. Seller mengecek transaksi melalui aplikasi merchant.
7. Seller melakukan verifikasi.
8. Sistem memperbarui status pembayaran.

Payment instruction page menampilkan:

- Order number.
- Total payment.
- Payment method.
- Payment instructions.
- Store name.
- Order expiration time.
- Order tracking link.

JANGAN:

- Menganggap customer sudah membayar hanya karena menekan tombol.
- Menganggap screenshot sebagai bukti pembayaran valid.
- Mengubah status menjadi paid secara otomatis.
- Mengizinkan customer mengubah payment status.

## 3.9 Order Tracking

Customer dapat mengakses tracking menggunakan secure tracking token.

URL:

`/order/track/{secure-token}`

Informasi yang ditampilkan:

- Order number.
- Customer name.
- Order summary.
- Total.
- Payment status.
- Order status.
- Created time.
- Last updated time.

Customer hanya dapat melihat transaksi miliknya melalui token yang valid.

Jangan menampilkan:
- Informasi transaksi lain.
- Data internal seller.
- Nomor telepon lengkap.
- Internal database ID.
- Informasi sensitif.

## 3.10 Digital Receipt

Struk hanya dapat diakses ketika pembayaran berstatus `paid`.

Receipt information:

- Store name.
- Store logo.
- Store address (jika tersedia).
- Order number.
- Transaction date.
- Customer name.
- Product list.
- Quantity.
- Unit price.
- Subtotal.
- Total.
- Payment method.
- Payment verification time.
- Receipt number.

Actions:

- View receipt.
- Print receipt.
- Download receipt as PDF (optional MVP enhancement).
- Share receipt link.

Receipt harus mengambil data transaksi yang sudah tersimpan, bukan menghitung ulang berdasarkan harga produk terbaru.

---

# PART 4 — SELLER DASHBOARD

## 4.1 Seller Authentication

Authentication menggunakan Supabase Auth.

Requirements:

- Email and password login.
- Logout.
- Session persistence.
- Protected dashboard routes.
- Session validation.
- Unauthorized access handling.
- Password reset flow.

Role authorization harus dilakukan di backend melalui database policy dan trusted server-side verification.

Jangan hanya mengandalkan conditional rendering frontend.

## 4.2 Dashboard Overview

Dashboard menampilkan:

- Total orders.
- Total revenue.
- Pending payments.
- Orders processing.
- Completed orders.
- Recent orders.
- Sales overview.

Dashboard metrics harus dihitung berdasarkan data database.

Revenue hanya menghitung transaksi yang sudah terverifikasi dan tidak dibatalkan atau direfund.

Filter:
- Today.
- Last 7 days.
- Last 30 days.
- Custom date range.

## 4.3 Product Management

Seller dapat:

- Create product.
- Edit product.
- Delete/archive product.
- Update product price.
- Update description.
- Upload product image.
- Update stock.
- Set availability.
- Assign category.

Product fields:

- ID.
- Name.
- Slug.
- Description.
- Price.
- Stock.
- Category ID.
- Image URL.
- Is active.
- Created at.
- Updated at.

Requirements:

- Harga harus bernilai positif.
- Stok tidak boleh negatif.
- Produk yang pernah digunakan dalam transaksi sebaiknya diarsipkan, bukan dihapus permanen.
- Upload image menggunakan Supabase Storage.
- Batasi ukuran dan MIME type file.
- Validasi dilakukan pada client dan server.

## 4.4 Category Management

Seller dapat:

- Create category.
- Edit category.
- Reorder category.
- Activate/deactivate category.
- Archive category.

Category fields:

- ID.
- Name.
- Slug.
- Description (optional).
- Display order.
- Is active.

Kategori yang mempunyai produk aktif tidak boleh dihapus tanpa penanganan relasi.

## 4.5 Order Management

Order list menampilkan:

- Order number.
- Customer name.
- Order time.
- Total.
- Payment status.
- Order status.

Filter:

- All orders.
- Pending payment.
- Waiting verification.
- Paid.
- Processing.
- Completed.
- Cancelled.
- Expired.

Seller dapat membuka detail pesanan.

Order detail menampilkan:

- Customer information.
- Product snapshot.
- Quantity.
- Price.
- Total.
- Payment information.
- Order timeline.
- Notes.

Gunakan Supabase Realtime untuk memperbarui order list ketika ada order baru, dengan mekanisme fallback melalui refresh/refetch.

## 4.6 Payment Verification

Ini adalah salah satu fitur paling kritis.

Seller harus melakukan pengecekan melalui aplikasi merchant QRIS.

Verification checklist:

1. Transaksi ditemukan pada aplikasi merchant.
2. Nominal sesuai dengan order.
3. Transaksi belum digunakan untuk order lain.
4. Transaksi sesuai dengan waktu pembayaran.

Seller kemudian memilih:

- Confirm payment.
- Reject payment.
- Keep pending.

Saat seller mengonfirmasi:

- Validasi order masih dapat dibayar.
- Validasi belum pernah dikonfirmasi.
- Validasi status sebelumnya.
- Simpan payment verification record.
- Simpan seller ID.
- Simpan verification timestamp.
- Update payment status.
- Update order status.
- Buat audit log.
- Trigger notifikasi.
- Jalankan semua perubahan penting secara atomic.

Jangan izinkan dua seller session memproses pembayaran yang sama secara bersamaan tanpa concurrency protection.

Jika payment sudah diverifikasi, tombol konfirmasi harus tidak aktif.

## 4.7 Order Processing

Setelah pembayaran diverifikasi, seller dapat memperbarui status:

`paid → processing → completed`

Seller juga dapat membatalkan pesanan jika memenuhi aturan pembatalan.

Setiap perubahan status wajib dicatat.

Tidak boleh mengubah transaksi completed kembali menjadi pending_payment.

Untuk MVP, pembatalan setelah pembayaran harus memerlukan prosedur refund manual dan audit log.

## 4.8 Notification Management

Dashboard merupakan sumber utama notifikasi.

Tambahan:

### WhatsApp

Sediakan tombol untuk membuka WhatsApp seller dengan pesan order yang sudah diformat.

Gunakan Click-to-Chat sebagai pendekatan awal, bukan mengklaim pengiriman otomatis.

### Telegram

Telegram Bot API dapat ditambahkan sebagai integrasi opsional.

Jika menggunakan bot:

- Kirim notifikasi melalui Supabase Edge Function.
- Simpan token bot sebagai secret.
- Jangan expose token di frontend.
- Tangani kegagalan pengiriman.
- Jangan menghapus order ketika notifikasi gagal.

Notification content:

- New order.
- Order number.
- Customer name.
- Total amount.
- Product summary.
- Order detail link.

## 4.9 Sales Reports

Seller dapat melihat:

- Total transactions.
- Total revenue.
- Number of products sold.
- Best-selling products.
- Sales by date.
- Order status distribution.

Filter berdasarkan rentang tanggal.

Semua angka laporan harus berasal dari query database yang benar.

Jangan menghitung pending payment sebagai revenue.

---

# PART 5 — ORDER & PAYMENT STATE MACHINE

## 5.1 Payment Status

Gunakan enum:

- `pending`
- `verified`
- `rejected`
- `expired`
- `refunded`

## 5.2 Order Status

Gunakan enum:

- `pending_payment`
- `waiting_verification`
- `paid`
- `processing`
- `completed`
- `cancelled`
- `expired`

## 5.3 State Transitions

Normal flow:

`pending_payment → waiting_verification → paid → processing → completed`

Alternative flows:

`pending_payment → expired`

`pending_payment → cancelled`

`waiting_verification → rejected`

`waiting_verification → paid`

`paid → cancelled` hanya melalui prosedur pembatalan dan refund yang dicatat.

Tidak boleh melakukan arbitrary status updates.

Setiap transisi harus divalidasi melalui backend.

## 5.4 Payment Expiration

Order memiliki expiration timestamp.

Default expiration dapat dikonfigurasi seller.

Rekomendasi awal: 15 menit.

Namun, sistem tidak boleh menganggap order expired hanya karena frontend timer mencapai nol.

Expiration harus ditentukan berdasarkan server time.

Jika order sudah expired:
- Tidak boleh dikonfirmasi secara normal.
- Seller harus menangani pembayaran terlambat melalui prosedur khusus.
- Stok yang direservasi harus dilepas sesuai kebijakan.
- Customer mendapatkan informasi yang jelas.

Untuk MVP, gunakan scheduled job atau mekanisme server-side expiration yang andal.

---

# PART 6 — SUPABASE ARCHITECTURE

## 6.1 Technology Stack

Frontend:
- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- React Router.
- TanStack Query.
- Zustand (cart state).
- React Hook Form.
- Zod.
- Lucide React.

Backend:
- Supabase PostgreSQL.
- Supabase Auth.
- Supabase Storage.
- Supabase Realtime.
- Supabase Edge Functions.

Testing:
- Vitest.
- React Testing Library.
- Playwright.
- Database/RLS integration tests.

## 6.2 Database Schema

Database menggunakan PostgreSQL.

Gunakan UUID primary key.

### 1. profiles

Menyimpan informasi akun seller.

Fields:
- id UUID PRIMARY KEY REFERENCES auth.users.
- full_name TEXT.
- role TEXT.
- created_at TIMESTAMPTZ.
- updated_at TIMESTAMPTZ.

Role untuk MVP:
- seller.

Role tidak boleh dapat diubah sendiri oleh user melalui public update.

### 2. stores

Fields:
- id UUID PRIMARY KEY.
- name TEXT.
- slug TEXT UNIQUE.
- description TEXT.
- logo_url TEXT.
- address TEXT.
- phone TEXT.
- qris_image_url TEXT.
- is_active BOOLEAN.
- created_at TIMESTAMPTZ.
- updated_at TIMESTAMPTZ.

### 3. categories

Fields:
- id UUID PRIMARY KEY.
- store_id UUID REFERENCES stores.
- name TEXT.
- slug TEXT.
- display_order INTEGER.
- is_active BOOLEAN.
- created_at TIMESTAMPTZ.
- updated_at TIMESTAMPTZ.

### 4. products

Fields:
- id UUID PRIMARY KEY.
- store_id UUID REFERENCES stores.
- category_id UUID REFERENCES categories.
- name TEXT.
- slug TEXT.
- description TEXT.
- price BIGINT.
- stock INTEGER.
- image_url TEXT.
- is_active BOOLEAN.
- created_at TIMESTAMPTZ.
- updated_at TIMESTAMPTZ.

Money must use integer representation in IDR, never floating-point arithmetic.

### 5. product_variants

Optional for MVP, but design the schema to support it.

Fields:
- id UUID PRIMARY KEY.
- product_id UUID REFERENCES products.
- name TEXT.
- price_adjustment BIGINT.
- stock INTEGER.
- is_active BOOLEAN.

### 6. customers

Fields:
- id UUID PRIMARY KEY.
- store_id UUID REFERENCES stores.
- name TEXT.
- phone TEXT NULL.
- created_at TIMESTAMPTZ.

Only collect customer information necessary for ordering.

### 7. orders

Fields:
- id UUID PRIMARY KEY.
- store_id UUID REFERENCES stores.
- customer_id UUID REFERENCES customers.
- order_number TEXT UNIQUE.
- tracking_token_hash TEXT UNIQUE.
- subtotal BIGINT.
- total_amount BIGINT.
- payment_status TEXT.
- order_status TEXT.
- notes TEXT NULL.
- expires_at TIMESTAMPTZ.
- paid_at TIMESTAMPTZ NULL.
- completed_at TIMESTAMPTZ NULL.
- created_at TIMESTAMPTZ.
- updated_at TIMESTAMPTZ.

Do not store raw tracking tokens. Store a cryptographic hash and return the raw token only when the order is created.

### 8. order_items

Fields:
- id UUID PRIMARY KEY.
- order_id UUID REFERENCES orders.
- product_id UUID REFERENCES products.
- product_name_snapshot TEXT.
- unit_price BIGINT.
- quantity INTEGER.
- subtotal BIGINT.
- variant_name_snapshot TEXT NULL.
- created_at TIMESTAMPTZ.

Product snapshots are mandatory to preserve historical transaction data.

### 9. payments

Fields:
- id UUID PRIMARY KEY.
- order_id UUID REFERENCES orders.
- payment_method TEXT.
- amount BIGINT.
- status TEXT.
- verified_by UUID REFERENCES profiles.
- verified_at TIMESTAMPTZ NULL.
- rejection_reason TEXT NULL.
- merchant_reference TEXT NULL.
- created_at TIMESTAMPTZ.
- updated_at TIMESTAMPTZ.

Payment verification must be idempotent.

### 10. order_status_logs

Fields:
- id UUID PRIMARY KEY.
- order_id UUID REFERENCES orders.
- previous_status TEXT.
- new_status TEXT.
- changed_by UUID NULL.
- actor_type TEXT.
- note TEXT NULL.
- created_at TIMESTAMPTZ.

### 11. notifications

Fields:
- id UUID PRIMARY KEY.
- store_id UUID REFERENCES stores.
- order_id UUID REFERENCES orders.
- channel TEXT.
- event_type TEXT.
- status TEXT.
- error_message TEXT NULL.
- sent_at TIMESTAMPTZ NULL.
- created_at TIMESTAMPTZ.

### 12. store_settings

Fields:
- id UUID PRIMARY KEY.
- store_id UUID REFERENCES stores.
- setting_key TEXT.
- setting_value JSONB.
- updated_at TIMESTAMPTZ.

Sensitive credentials must never be stored as publicly readable JSON settings.

## 6.3 Database Constraints

Implement:

- Foreign keys.
- Unique constraints.
- Check constraints.
- Appropriate indexes.
- Transaction-safe order creation.
- Atomic payment verification.
- Stock validation.
- Valid status transitions.

Recommended indexes:

- products(store_id, is_active).
- products(category_id).
- orders(store_id, created_at).
- orders(order_number).
- orders(payment_status).
- orders(order_status).
- order_items(order_id).
- payments(order_id).
- order_status_logs(order_id, created_at).

Avoid unnecessary indexes that increase storage and write overhead.

## 6.4 Row Level Security (RLS)

RLS is mandatory.

Public access:
- Read active store information.
- Read active categories.
- Read active products.
- No unrestricted access to customer data.
- No unrestricted order reads.
- No unrestricted order inserts.

Seller access:
- Read and update only authorized store data.
- Manage products belonging to authorized store.
- Manage categories belonging to authorized store.
- Read orders belonging to authorized store.
- Read payments belonging to authorized store.
- Perform permitted order state transitions.

Critical:

- Enable RLS on every exposed table.
- Never use Supabase service role key in browser.
- Never trust client-provided seller ID.
- Never trust client-provided role.
- Never expose customer phone numbers through public queries.
- Never expose tracking token hashes.
- Use database functions or Edge Functions for privileged operations.

Guest order creation must use a controlled server-side endpoint or database function with restricted execution privileges.

Guest tracking must use secure token verification, not broad public SELECT policies.

## 6.5 Supabase Edge Functions

Required functions:

### create-order

Responsibilities:
- Validate input.
- Validate store.
- Validate product availability.
- Recalculate prices.
- Validate stock.
- Generate order number.
- Generate secure tracking token.
- Save customer.
- Save order.
- Save order items.
- Create payment record.
- Handle stock reservation atomically if enabled.
- Return safe order information and tracking URL.

### track-order

Responsibilities:
- Validate tracking token.
- Hash token.
- Retrieve authorized order.
- Return limited customer-facing information.
- Never return internal database information.

### verify-payment

Responsibilities:
- Authenticate seller.
- Verify seller role.
- Verify store ownership.
- Validate payment amount.
- Validate order state.
- Prevent duplicate verification.
- Save verifier ID and timestamp.
- Update payment and order status atomically.
- Write audit log.
- Trigger notification.

### update-order-status

Responsibilities:
- Authenticate seller.
- Validate store ownership.
- Validate state transition.
- Save status log.
- Update order.

### expire-orders

Responsibilities:
- Find eligible expired orders.
- Update order status.
- Release reserved stock if applicable.
- Record status history.

### send-notification

Responsibilities:
- Send authorized notification.
- Handle external service failures.
- Record notification result.
- Never affect transaction integrity.

---

# PART 7 — SECURITY REQUIREMENTS

Security is a core product requirement, not a future enhancement.

## 7.1 Payment Security

- Customer cannot mark payment as verified.
- Customer cannot change order amount.
- Customer cannot alter payment records.
- Screenshot uploads must never automatically verify payment.
- Seller must verify through merchant transaction records.
- Duplicate verification must be rejected.
- Payment confirmation must be atomic.
- All verification actions must be logged.

## 7.2 API Security

- Validate all incoming requests.
- Apply request rate limiting.
- Limit payload size.
- Validate UUIDs.
- Validate quantities.
- Sanitize user-provided text.
- Avoid exposing database errors.
- Protect against injection.
- Use secure random token generation.
- Never trust frontend calculations.

## 7.3 Authentication Security

- Protect seller routes.
- Validate sessions.
- Verify roles server-side.
- Apply RLS.
- Prevent privilege escalation.
- Do not rely on hidden dashboard navigation for authorization.

## 7.4 Customer Privacy

- Phone number is optional.
- Do not expose customer data publicly.
- Do not display full phone numbers on public tracking pages.
- Do not collect unnecessary personal information.
- Apply appropriate data retention policies.

## 7.5 Auditability

Record:
- Who verified payment.
- When payment was verified.
- Who changed order status.
- Previous status.
- New status.
- Cancellation reason.
- Refund-related actions.

Audit records must not be editable through normal seller operations.

---

# PART 8 — UI/UX REQUIREMENTS

## 8.1 Design Direction

Visual direction:

**Modern Minimalist Commerce — Clean, Functional, Editorial.**

Design principles:
- White and neutral backgrounds.
- Black and grayscale typography.
- Clear hierarchy.
- Minimal borders.
- Subtle separators.
- Consistent spacing.
- No unnecessary decoration.
- No excessive shadows.
- No unnecessary gradients.
- Avoid oversized rounded cards.
- Avoid generic AI-generated dashboard aesthetics.

The interface should feel like a real production-ready commerce application.

## 8.2 Mobile-First Requirement

Mobile is the primary design target.

Customer:
- Start at 360px viewport width.
- Support 375px, 390px, 430px.
- Responsive tablet and desktop layouts.
- No horizontal overflow.
- Large enough touch targets.
- Sticky cart access where appropriate.
- Mobile-friendly product grid.
- Bottom navigation or mobile action placement where useful.
- Checkout forms must be easy to complete.
- Payment instructions must be readable.

Seller:
- Dashboard must work on smartphones.
- Desktop sidebar may transform into mobile navigation.
- Order management must remain usable on small screens.
- Tables must transform into mobile-friendly list/card layouts.
- Critical actions must remain accessible.
- Avoid tiny buttons and dense data tables.

## 8.3 Accessibility

- Semantic HTML.
- Proper input labels.
- Keyboard navigation.
- Visible focus states.
- Appropriate color contrast.
- Meaningful button labels.
- Accessible error messages.
- Alt text for product images.
- Do not rely on color alone for order statuses.

## 8.4 Required UI States

Every important screen must support:

- Loading.
- Empty state.
- Error state.
- Success state.
- Disabled state.
- Offline/network failure state.
- Permission denied state.

No blank pages or broken layouts when data is unavailable.

## 8.5 Required Pages

### Public Customer Pages

1. `/store/:slug`
   - Store catalog.

2. `/store/:slug/product/:productSlug`
   - Product detail.

3. `/store/:slug/cart`
   - Shopping cart.

4. `/store/:slug/checkout`
   - Checkout.

5. `/order/payment/:token`
   - Payment instructions.

6. `/order/track/:token`
   - Order tracking.

7. `/order/receipt/:token`
   - Digital receipt.

### Seller Pages

1. `/seller/login`
2. `/seller/dashboard`
3. `/seller/products`
4. `/seller/products/new`
5. `/seller/products/:id/edit`
6. `/seller/categories`
7. `/seller/orders`
8. `/seller/orders/:id`
9. `/seller/reports`
10. `/seller/settings`
11. `/seller/settings/store`
12. `/seller/settings/payment`

---

# PART 9 — NON-FUNCTIONAL REQUIREMENTS

## 9.1 Performance

- Optimize image sizes.
- Lazy-load non-critical images.
- Avoid unnecessary network requests.
- Use pagination for large order lists.
- Use database indexes appropriately.
- Avoid fetching entire tables.
- Implement caching for public catalog data.
- Invalidate cache when product data changes.
- Use optimized production builds.

## 9.2 Reliability

- Failed notifications must not delete orders.
- Failed payment verification must not partially update payment data.
- Duplicate checkout requests must not create duplicate orders unintentionally.
- Failed network requests must provide retry options.
- Use transaction-safe backend operations.
- Handle stale cart data.

## 9.3 Database Capacity

Initial database storage assumption: 500 MB.

Requirements:
- Store product images in Supabase Storage, not PostgreSQL binary fields.
- Store image URLs in product records.
- Store transaction snapshots.
- Avoid storing generated PDF receipts.
- Generate receipts dynamically when requested.
- Monitor database storage usage.
- Implement pagination and retention policies where appropriate.

## 9.4 Indonesian Localization

- Default language: Bahasa Indonesia.
- Currency: IDR.
- Currency format: `Rp45.000`.
- Timezone: `Asia/Jakarta`.
- Display dates in Indonesian-friendly format.
- Store timestamps in UTC using TIMESTAMPTZ.
- Convert timestamps to local time for display.

---

# PART 10 — ERROR HANDLING

The system must handle these scenarios:

| Scenario | Expected Behavior |
|---|---|
| Product unavailable | Prevent checkout |
| Stock insufficient | Show updated availability |
| Price changed | Recalculate and request confirmation |
| Empty cart | Prevent checkout |
| Invalid customer input | Show validation errors |
| Network failure | Preserve cart and allow retry |
| Order creation failure | Do not show successful order |
| Invalid tracking token | Show safe not-found page |
| Duplicate payment verification | Reject safely |
| Expired order | Show expiration information |
| Seller session expired | Redirect to login |
| Unauthorized seller | Deny access |
| Notification failure | Keep order intact |
| Storage upload failure | Show retry option |

All error messages should be understandable to normal users.

---

# PART 11 — ACCEPTANCE CRITERIA

The MVP is not considered complete until all criteria below pass.

## Customer

- [ ] Customer can scan QR and open catalog.
- [ ] Customer can browse active products.
- [ ] Customer can search and filter products.
- [ ] Customer can add products to cart.
- [ ] Cart persists after refresh.
- [ ] Customer can update quantities.
- [ ] Customer can remove products.
- [ ] Customer can checkout without login.
- [ ] Customer can submit optional phone number.
- [ ] Server calculates correct total.
- [ ] Customer receives a unique order number.
- [ ] Customer receives a secure tracking URL.
- [ ] Customer can see payment instructions.
- [ ] Customer cannot mark payment as verified.
- [ ] Customer can track order status.
- [ ] Customer can access receipt after payment verification.

## Seller

- [ ] Seller can login.
- [ ] Seller can logout.
- [ ] Unauthorized users cannot access dashboard.
- [ ] Seller can create products.
- [ ] Seller can edit products.
- [ ] Seller can archive products.
- [ ] Seller can manage categories.
- [ ] Seller can manage stock.
- [ ] Seller receives new order information.
- [ ] Seller can verify payment.
- [ ] Duplicate payment verification is prevented.
- [ ] Seller can update order status.
- [ ] Seller can view transaction history.
- [ ] Seller can view accurate sales reports.
- [ ] Seller can generate/download store QR Code.

## Security

- [ ] RLS enabled on all exposed tables.
- [ ] Service role key never exposed to frontend.
- [ ] Public users cannot access seller records.
- [ ] Public users cannot modify prices.
- [ ] Public users cannot modify payment status.
- [ ] Customer tracking is token-protected.
- [ ] Payment verification is server-side.
- [ ] Sensitive information is not exposed in API responses.
- [ ] State transitions are validated.
- [ ] Audit logs are generated.

## UI/UX

- [ ] All customer pages are mobile-first.
- [ ] Seller dashboard works on mobile.
- [ ] No horizontal overflow at 360px.
- [ ] All forms have validation.
- [ ] All pages have loading states.
- [ ] All pages have error states.
- [ ] All pages have empty states.
- [ ] No dead buttons.
- [ ] No placeholder-only functionality in completed features.
- [ ] No console errors in production.

---

# PART 12 — DEVELOPMENT PHASES

Development must happen incrementally.

## Phase 0 — Repository and Environment Audit

- Inspect existing repository.
- Identify existing architecture.
- Inspect dependencies.
- Inspect current database.
- Inspect Supabase configuration.
- Identify missing requirements.
- Produce implementation plan.

Do not overwrite existing code without understanding its purpose.

## Phase 1 — Foundation

- Project setup.
- Folder architecture.
- Supabase client.
- Environment configuration.
- Design system.
- Routing.
- Authentication.
- Database schema.
- RLS policies.

## Phase 2 — Catalog

- Store information.
- Category management.
- Product management.
- Product image uploads.
- Public catalog.
- Product detail.

## Phase 3 — Customer Ordering

- Cart state.
- Checkout.
- Server-side order creation.
- Stock validation.
- Order tracking.
- Payment instructions.

## Phase 4 — Seller Operations

- Dashboard overview.
- Order list.
- Order detail.
- Payment verification.
- Order processing.
- Order history.

## Phase 5 — Receipt and Reporting

- Digital receipt.
- Receipt printing.
- Sales reports.
- Transaction statistics.

## Phase 6 — Notification Integration

- Dashboard notifications.
- WhatsApp handoff.
- Optional Telegram integration.
- Notification logging.

## Phase 7 — Quality Assurance

- Unit testing.
- Integration testing.
- RLS testing.
- Payment security testing.
- End-to-end testing.
- Mobile responsive testing.
- Performance audit.
- Production build verification.

---

# PART 13 — DEFINITION OF DONE

A feature is complete only when:

1. UI is implemented.
2. Business logic is implemented.
3. Database integration works.
4. Input validation works.
5. Authorization works.
6. Loading, empty, and error states exist.
7. Mobile layout has been verified.
8. Tests pass.
9. No critical console errors exist.
10. Documentation is updated.

A visually complete page without functional backend integration is NOT considered completed.

---

# PART 14 — AI CODING AGENT MASTER PROMPT

The following prompt must be used as the primary implementation instruction.

---

## ROLE

You are acting as a Senior Full-Stack Engineer, Software Architect, Database Engineer, Security Engineer, and QA Engineer.

Your responsibility is to implement the QR-Based Digital Catalog & Ordering System according to this PRD.

You must prioritize:

1. Correctness.
2. Data integrity.
3. Security.
4. Functional completeness.
5. Maintainability.
6. Mobile-first usability.
7. Performance.
8. Visual quality.

You are not being asked to produce a superficial UI prototype.

You are expected to build a functioning application with real database integration, validated business logic, secure authorization, and tested user workflows.

## 1. MANDATORY WORKING RULES

### Rule 1 — Audit Before Implementation

Before modifying anything:

- Inspect the entire repository.
- Inspect package.json.
- Inspect source architecture.
- Inspect all existing routes.
- Inspect existing components.
- Inspect database configuration.
- Inspect Supabase integration.
- Inspect environment variables.
- Inspect existing migrations.
- Inspect existing tests.
- Identify incomplete features.
- Identify duplicated logic.
- Identify architectural problems.

Do not assume the project is empty.

Do not blindly replace existing implementations.

### Rule 2 — PRD Is the Source of Truth

Use this PRD as the main product specification.

Do not silently remove requirements.

Do not simplify critical business logic without documenting the reason.

If requirements conflict, identify the conflict and propose the safest implementation.

Do not invent additional product scope that creates unnecessary complexity.

### Rule 3 — Plan Before Coding

Create an implementation plan containing:

- Existing architecture assessment.
- Requirement breakdown.
- Database changes.
- RLS implementation plan.
- Frontend architecture.
- Backend architecture.
- API/Edge Function contracts.
- Implementation phases.
- Testing strategy.
- Risks and dependencies.

Break work into small, verifiable tasks.

Do not begin large-scale implementation without understanding dependencies.

### Rule 4 — Implement Real Functionality

Every completed feature must work.

Do not create:
- Fake dashboard statistics.
- Fake products.
- Fake order records in production.
- Fake payment confirmation.
- Non-functional buttons.
- Decorative forms without submission logic.
- Placeholder API calls presented as completed integrations.

Mock data is permitted only for isolated development or testing and must never be confused with production data.

### Rule 5 — Never Sacrifice Security for Convenience

Never:
- Expose Supabase service role credentials.
- Trust frontend prices.
- Trust frontend roles.
- Trust customer payment claims.
- Allow customer-controlled payment verification.
- Expose customer records through public queries.
- Use predictable tracking tokens.
- Bypass RLS to fix a frontend issue.
- Give anonymous users unrestricted database insert permissions.

Use secure server-side operations for sensitive actions.

## 2. ARCHITECTURE REQUIREMENTS

Use:

- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- Supabase.
- React Router.
- TanStack Query.
- Zustand for cart state.
- React Hook Form.
- Zod.
- Lucide React.

Follow clean separation of concerns.

Recommended architecture:

src/
  app/
    router/
    providers/
  components/
    ui/
    shared/
    customer/
    seller/
  features/
    catalog/
    cart/
    checkout/
    orders/
    payments/
    products/
    categories/
    reports/
    authentication/
  hooks/
  lib/
    supabase/
    validation/
    formatting/
  services/
  stores/
  types/
  utils/

supabase/
  migrations/
  functions/
    create-order/
    track-order/
    verify-payment/
    update-order-status/
    expire-orders/
    send-notification/

Adapt the architecture to the actual repository where appropriate.

Do not create unnecessary abstraction layers.

Keep business logic separate from presentation components.

Avoid giant components.

Use reusable components when they genuinely improve maintainability.

## 3. DATABASE IMPLEMENTATION

Implement the database according to the PRD.

Mandatory tables:

- profiles
- stores
- categories
- products
- product_variants
- customers
- orders
- order_items
- payments
- order_status_logs
- notifications
- store_settings

Requirements:

- UUID primary keys.
- Foreign keys.
- Unique constraints.
- Appropriate indexes.
- Check constraints.
- Timestamps.
- Proper relationships.
- Transaction-safe operations.
- Historical product snapshots.

Create version-controlled SQL migrations.

Never modify production database structure manually without a corresponding migration.

Do not assume frontend TypeScript types guarantee database integrity.

## 4. RLS IMPLEMENTATION

RLS must be implemented and tested.

Create a clear authorization strategy.

Public customers:
- Read only active public catalog data.
- Cannot directly read private customer data.
- Cannot directly modify payments.
- Cannot access seller dashboard data.
- Cannot modify product records.

Authenticated seller:
- Can access only authorized store data.
- Can manage authorized products.
- Can manage authorized categories.
- Can access authorized orders.
- Can verify authorized payments.

Ensure role assignment cannot be manipulated by a normal user.

Test access using anonymous and authenticated sessions.

Do not consider RLS complete simply because policies exist. Prove the expected permissions through tests.

## 5. CRITICAL ORDER CREATION LOGIC

Implement create-order as a trusted server-side operation.

The frontend sends:

- Store identifier.
- Product identifiers.
- Variant identifiers when applicable.
- Quantities.
- Customer name.
- Optional phone number.
- Optional order notes.

The server must:

1. Validate request structure.
2. Validate store status.
3. Validate all product IDs.
4. Validate product availability.
5. Validate product stock.
6. Fetch current database prices.
7. Calculate all subtotals.
8. Calculate the final amount.
9. Validate quantity limits.
10. Generate unique order number.
11. Generate cryptographically secure tracking token.
12. Store only a hash of the tracking token.
13. Create customer record or reuse an appropriate record.
14. Create order.
15. Create order item snapshots.
16. Create payment record.
17. Handle stock reservation atomically if reservation is enabled.
18. Return a safe response.

The entire operation must be atomic.

If any step fails, no partial order should remain.

Prevent duplicate order creation through idempotency protection.

## 6. CRITICAL PAYMENT VERIFICATION LOGIC

Implement verify-payment as a trusted seller-only operation.

The server must:

1. Validate seller authentication.
2. Validate seller role.
3. Validate store ownership.
4. Validate order existence.
5. Validate payment existence.
6. Validate order state.
7. Validate payment amount.
8. Prevent duplicate verification.
9. Prevent concurrent double confirmation.
10. Update payment status.
11. Update order status.
12. Record verifier identity.
13. Record verification timestamp.
14. Create audit log.
15. Trigger notification after successful transaction.

Use an atomic database operation, such as a carefully secured PostgreSQL function or equivalent transaction-safe implementation.

Do not split critical payment updates into independent frontend requests.

Payment is considered verified only after successful seller-side confirmation.

## 7. MOBILE-FIRST UI IMPLEMENTATION

Design mobile-first.

Do not build desktop first and simply shrink it.

Prioritize:

- 360px.
- 375px.
- 390px.
- 430px.
- Tablet.
- Desktop.

Customer experience:

- Easy catalog browsing.
- Readable product cards.
- Comfortable quantity controls.
- Persistent cart access.
- Simple checkout.
- Clear payment instructions.
- Clear order tracking.

Seller experience:

- Responsive navigation.
- Compact dashboard overview.
- Easy order processing.
- Clear payment verification actions.
- Mobile-friendly product management.
- Mobile-friendly reporting.

Avoid horizontal overflow.

Test every critical workflow on a narrow viewport.

## 8. DESIGN QUALITY

Use a consistent design system.

Visual direction:

- Minimalist.
- Modern.
- Clean.
- Neutral.
- Editorial.
- Functional.

Use Tailwind CSS.

Use Lucide icons.

Avoid:
- Excessive gradients.
- Unnecessary decorative circles.
- Generic dashboard cards everywhere.
- Excessive rounded pills.
- Oversized typography.
- Unnecessary animations.
- Inconsistent spacing.
- Random colors.
- Unnecessary modal dialogs.
- Fake loading animations.

Do not prioritize appearance over usability.

Create reusable:
- Buttons.
- Inputs.
- Selects.
- Dialogs.
- Drawers.
- Toasts.
- Status badges.
- Empty states.
- Loading skeletons.
- Confirmation dialogs.

## 9. ERROR HANDLING

Every asynchronous feature must have:

- Loading state.
- Success state.
- Error state.
- Retry behavior where appropriate.

Handle:
- Network failure.
- Authentication expiration.
- Database errors.
- Invalid input.
- Permission errors.
- Expired orders.
- Product stock changes.
- Duplicate requests.
- Failed notifications.

Never silently swallow important errors.

Do not expose internal stack traces to users.

## 10. TESTING REQUIREMENTS

Write tests for critical business logic.

### Unit tests

- Price calculations.
- Quantity validation.
- Cart operations.
- Currency formatting.
- Status transition rules.
- Input schemas.

### Integration tests

- Guest order creation.
- Product stock validation.
- Payment verification.
- Duplicate verification protection.
- Order expiration.
- Seller authorization.
- Tracking token validation.

### RLS tests

Test:
- Anonymous catalog access.
- Anonymous private data denial.
- Customer tracking authorization.
- Seller store isolation.
- Unauthorized payment modification denial.
- Unauthorized product modification denial.

### E2E tests

Test complete workflows:

Workflow A:
QR entry → Browse catalog → Add to cart → Checkout → Order created.

Workflow B:
Seller login → Receive order → Verify payment → Update order → Completed.

Workflow C:
Customer opens tracking link → Sees updated status → Opens digital receipt.

Workflow D:
Customer attempts unauthorized payment verification → Request rejected.

Workflow E:
Two concurrent verification attempts → Only one succeeds.

### Responsive tests

Verify:
- No horizontal scrolling.
- No overlapping elements.
- No inaccessible buttons.
- No broken navigation.
- No clipped product information.

## 11. DEVELOPMENT EXECUTION STRATEGY

Work incrementally.

For each phase:

1. Explain the objective.
2. Identify files to create or modify.
3. Implement the feature.
4. Run relevant tests.
5. Inspect errors.
6. Fix issues.
7. Verify responsive behavior.
8. Update documentation.
9. Report completion.

Do not mark a phase complete while critical tests are failing.

Do not move to the next dependent phase while the current foundation is broken.

Use actual repository files as the source of truth.

## 12. DOCUMENTATION

Maintain:

- README.md
- ARCHITECTURE.md
- DATABASE_SCHEMA.md
- SECURITY.md
- API_DOCUMENTATION.md
- DEVELOPMENT_PROGRESS.md
- TESTING.md
- .env.example

Document:
- Installation.
- Supabase configuration.
- Environment variables.
- Database migrations.
- Edge Function deployment.
- Authentication setup.
- RLS policies.
- Testing instructions.
- Production deployment.

Never put real credentials in documentation.

## 13. FINAL QUALITY GATE

Before declaring the project complete:

- Run TypeScript checks.
- Run lint.
- Run unit tests.
- Run integration tests.
- Run E2E tests.
- Run production build.
- Inspect browser console.
- Verify Supabase requests.
- Verify RLS.
- Verify all seller permissions.
- Verify guest checkout.
- Verify payment verification.
- Verify order status transitions.
- Verify mobile responsiveness.
- Verify no critical broken functionality.

Provide an honest completion report.

Report:
- Completed features.
- Incomplete features.
- Known limitations.
- Test results.
- Security findings.
- Deployment requirements.
- Remaining risks.

Never claim something is tested if it was not actually tested.

---

# PART 15 — FIRST TASK FOR THE AI AGENT

Do not immediately start implementing the entire application.

Your first task is to:

1. Audit the complete repository.
2. Compare the existing implementation against this PRD.
3. Identify all missing requirements.
4. Identify architectural and security risks.
5. Inspect the Supabase schema and RLS policies.
6. Produce a complete implementation roadmap.
7. Break the roadmap into independently testable tasks.
8. Identify dependencies between tasks.
9. Identify any decisions that require clarification.

Create:

- `docs/IMPLEMENTATION_PLAN.md`
- `docs/ARCHITECTURE.md`
- `docs/DATABASE_SCHEMA.md`
- `docs/SECURITY.md`

After presenting the audit and implementation plan, proceed with the first safe implementation phase if the existing project and environment are sufficiently understood.

Do not rewrite the project from scratch unless the audit demonstrates that the current architecture cannot reasonably support the requirements.

**Final instruction: Build a reliable ordering system, not merely a visually attractive website. Correct business logic, secure data access, transactional consistency, and mobile usability are mandatory.**