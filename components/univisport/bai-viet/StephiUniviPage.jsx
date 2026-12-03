import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import SiloRelatedPosts from '../SiloRelatedPosts';
import ContactForm from '../../header/ContactForm';
import ArticleImageGallery from '../../common/ArticleImageGallery';
import FabricCatalogView from '../chat-lieu-vai/FabricCatalogView';
import UniviOrderProcess from '../order-process/UniviOrderProcess';
import GymMockupCollection from '../gym/GymMockupCollection';

/*
 * Pillar /dong-phuc-stephi (MẪU 25/11/2026 — khung giống /dong-phuc-jumping-trampoline, trang thường, không lưới sản phẩm).
 * StephiHero (H1 duy nhất) → StephiUniviPage.
 *
 * ⚠ NỘI DUNG LÀ BẢN NHÁP. Các đoạn "[Nội dung tạm]" cần mô tả đúng đặc thù môn Stephi.
 * Chưa có ảnh riêng: các khung ảnh đang để image: null / mảng rỗng → không hiển thị. Thêm ảnh vào /public rồi điền đường dẫn.
 * Trang đang noindex (STEPHI_PAGE_DRAFT trong pages/dong-phuc-stephi/index.js).
 * Không đưa con số (MOQ, tiến độ, số khách hàng…) khi chưa xác minh.
 */

const BRAND = '#105d97';
const linkClass = 'font-semibold text-[#105d97] hover:underline';

// ─────────────────────────────────────────────────────────────────────────────
// UI helpers (giống trang Gym)
// ─────────────────────────────────────────────────────────────────────────────

function Section({ id, title, children, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-24 py-2 md:py-3 ${className}`}>
      <h2 id={`${id}-title`} className="mb-4 text-xl md:text-2xl font-semibold tracking-tight text-gray-900">
        {title}
      </h2>
      {children}
    </section>
  );
}

function H3({ children, id }) {
  return (
    <h3 id={id} className="mb-2 text-lg font-semibold text-gray-900">
      {children}
    </h3>
  );
}

function TextCard({ title, children }) {
  return (
    <div className="border-l-4 border-[#105d97]/25 py-1 pl-4">
      <h3 className="mb-1 text-base font-semibold text-gray-900">{title}</h3>
      <div className="text-sm leading-6 text-gray-700 md:text-base">{children}</div>
    </div>
  );
}

function Figure({ src, alt, caption, width = 1200, height = 800, sizes = '(max-width: 1024px) 100vw, 860px' }) {
  return (
    <figure className="overflow-hidden rounded-lg">
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className="h-auto w-full object-cover" />
      {caption && <figcaption className="px-4 py-3 text-center text-base text-gray-500">{caption}</figcaption>}
    </figure>
  );
}

function PrimaryButton({ onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#105d97] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0e4f82] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#105d97]"
    >
      {children}
    </button>
  );
}

function SecondaryLink({ href, children }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-800 transition hover:border-[#105d97] hover:text-[#105d97]"
    >
      {children}
    </Link>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// 01. HERO
// ─────────────────────────────────────────────────────────────────────────────

export function StephiHero() {
  const [open, setOpen] = useState(false);

  return (
    <section aria-labelledby="stephi-h1" className="mb-6 overflow-hidden rounded-xl border border-gray-100 bg-white">
      <div className="p-4 md:p-6">
        <div className="container">
          <h1 id="stephi-h1" className="text-2xl md:text-3xl font-semibold leading-tight tracking-tight text-gray-900">
            Đồng Phục Stephi Cho Studio, HLV Và Lớp Tập Nhóm
          </h1>
          <p className="mt-4 hidden text-base leading-7 text-gray-700 md:block">
            Univi thiết kế và may đồng phục Stephi theo màu và logo riêng cho studio, đội ngũ huấn luyện viên và học viên
            lớp nhóm. [Nội dung tạm — 1–2 câu giới thiệu môn Stephi và yêu cầu riêng với áo tập.]
          </p>
          <div className="mt-3 space-y-3 text-base leading-7 text-gray-700">
            <p>Stephi dùng chung hệ mẫu áo thể thao của Univi với Gym và Fitness, phối lại theo nhận diện của từng studio.</p>
          </div>
          <div className="mt-3 flex gap-3 sm:flex-row">
            <PrimaryButton onClick={() => setOpen(true)}>Nhận tư vấn</PrimaryButton>
            <SecondaryLink href="#mau-ao-tap-stephi">Xem mẫu áo</SecondaryLink>
          </div>
        </div>
      </div>
      <ContactForm source="Đồng phục Stephi - Hero - Nhận tư vấn" isModal isOpen={open} onClose={() => setOpen(false)} />
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Dữ liệu nội dung (BẢN NHÁP — sửa trực tiếp ở đây)
// ─────────────────────────────────────────────────────────────────────────────

const tocItems = [
  ['giai-phap-studio-stephi', 'Giải pháp cho studio Stephi'],
  ['ao-tap-stephi', 'Áo tập Stephi cần đáp ứng gì'],
  ['mau-ao-tap-stephi', 'Các mẫu áo phù hợp cho Stephi'],
  ['dong-phuc-theo-vai-tro', 'Đồng phục HLV, nhân viên và học viên'],
  ['chat-lieu', 'Chất liệu và công nghệ vải'],
  ['kinh-nghiem-chon-ao', 'Kinh nghiệm chọn đồng phục Stephi'],
  ['du-an', 'Dự án đồng phục Stephi'],
  ['giai-phap-2s', 'Giải pháp 2S Uniform'],
  ['quy-trinh', 'Quy trình đặt may'],
  ['bai-viet-lien-quan', 'Bài viết liên quan'],
  ['faq', 'Câu hỏi thường gặp'],
];

// Ảnh chung cuối mục 1 — null → không hiển thị.
// Ví dụ: { src: '/images/stephi/doi-ngu.jpg', alt: '…', caption: '…', width: 1200, height: 800 }
const introImage = null;

// Mỗi vai trò 1 ảnh minh họa. image: null → chỉ hiển thị chữ.
// Ví dụ image: { src: '/images/stephi/hlv.jpg', alt: '…', caption: '…', width: 1200, height: 1200 }
const staffRoles = [
  {
    id: 'dong-phuc-hlv-stephi',
    title: 'Đồng phục huấn luyện viên Stephi',
    text: 'HLV đứng lớp vận động liên tục suốt buổi, vừa thị phạm vừa hướng dẫn học viên. Áo cần nhẹ, thoát ẩm nhanh, co giãn ở vai và nách, form gọn để học viên nhìn rõ động tác. [Nội dung tạm — bổ sung đặc thù động tác của Stephi.]',
    image: null,
  },
  {
    id: 'dong-phuc-nhan-vien-stephi',
    title: 'Đồng phục lễ tân và tư vấn viên',
    text: 'Nhân viên quầy đón khách, tư vấn gói tập và hỗ trợ học viên mới. Ưu tiên polo thể thao hoặc áo thun cổ tròn đứng form, cùng màu chủ đạo với HLV nhưng khác chi tiết phối để dễ phân biệt.',
    image: null,
  },
  {
    id: 'ao-tap-hoc-vien-stephi',
    title: 'Áo tập cho học viên và lớp nhóm',
    text: (
      <>
        Áo lớp nhóm in logo studio tạo cảm giác cộng đồng và xuất hiện đồng bộ trên ảnh, video lớp học. Nên dùng form
        Regular Fit dễ mặc, bảng size rộng và vải nhẹ, nhanh khô. Đây là phần Member Uniform trong{' '}
        <Link href="/giai-phap-2s" className={linkClass}>
          giải pháp 2S Uniform
        </Link>
        .
      </>
    ),
    image: null,
  },
  {
    id: 'dong-phuc-su-kien-stephi',
    title: 'Áo sự kiện và biểu diễn',
    text: 'Ngày hội, workshop, buổi biểu diễn: giữ màu thương hiệu nhưng đổi phối màu hoặc vị trí in để tách khỏi áo nhân sự, đồng thời nổi bật khi lên ảnh và video.',
    image: null,
  },
];

// Dự án — mảng rỗng → mục 7 chỉ hiển thị đoạn giới thiệu + link feedback chung.
// Mẫu: { name, image, alt, text, feedback: '/feedback/…' | null, article: '/bai-viet/…' | null }
const projects = [];

// Gallery ảnh dự án — images rỗng → không hiển thị. Mẫu ảnh: { src, altText, width, height }
const projectGallery = {
  title: 'Hình ảnh dự án đồng phục Stephi',
  images: [],
};

const rolloutScenarios = [
  ['Studio Stephi nhỏ', 'Bắt đầu từ đồng phục HLV, sau đó mở rộng sang áo học viên hoặc áo sự kiện.'],
  ['Trung tâm nhiều bộ môn', 'Stephi dùng chung hệ đồng phục với Gym, Yoga, Jumping; chỉ khác chi tiết nhận diện theo lớp.'],
  ['Chuỗi studio', 'Chốt bộ quy chuẩn màu, form, chất liệu, vị trí logo và bảng size để các cơ sở không lệch nhau.'],
  ['Đào tạo HLV / nhượng quyền', 'Đưa đồng phục vào bộ nhận diện chung kèm quy trình đặt bổ sung cho cơ sở và HLV mới.'],
];

// Danh sách biên tập thủ công — thêm [tiêu đề, URL, chú thích]. Khối tự động theo silo Stephi loại trừ các URL này.
const relatedArticles = [
  ['Chất liệu vải đồng phục thể thao', '/chat-lieu-vai', 'Thông số các dòng vải và bảng màu Univi.'],
  ['Đồng phục Gym', '/dong-phuc-gym', 'Hệ mẫu áo dùng chung cho Gym, Fitness và Stephi.'],
];

export const STEPHI_CURATED_ARTICLE_URLS = relatedArticles.map(([, href]) => href);

// FAQ — dùng cho cả nội dung hiển thị và FAQPage schema.
export const stephiFaqs = [
  [
    'Đồng phục Stephi khác gì đồng phục Gym?',
    'Stephi dùng chung hệ mẫu áo thể thao với Gym và Fitness, phối lại theo nhận diện của studio. [Nội dung tạm — nêu điểm khác về vận động của Stephi.]',
  ],
  [
    'Nên chọn chất liệu nào cho áo tập Stephi?',
    'HLV đứng lớp nhiều giờ hợp với vải mềm, mát, co giãn cao như UNI SUPERCOOL. Áo học viên và áo sự kiện số lượng lớn hợp với vải nhẹ, nhanh khô như UNI QUICKDRY hoặc UNI AIR.',
  ],
  [
    'Studio Stephi có đặt đồng phục theo logo và màu thương hiệu được không?',
    'Có. Univi may theo màu thương hiệu, logo, vị trí in/thêu và có thể in tên riêng từng HLV. Studio được duyệt mockup trước khi sản xuất.',
  ],
  [
    'Studio ít HLV có đặt đồng phục được không?',
    'Được. Studio nhỏ có thể bắt đầu với nhóm HLV rồi mở rộng sang áo học viên hoặc áo sự kiện. Số lượng tối thiểu được tư vấn theo mẫu và chất liệu cụ thể.',
  ],
];

// ─────────────────────────────────────────────────────────────────────────────
// NỘI DUNG PILLAR
// ─────────────────────────────────────────────────────────────────────────────

export default function StephiUniviPage({ siloPosts = null }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="text-gray-700">
      <nav aria-label="Mục lục" className="hidden rounded-xl border border-gray-100 bg-[#105d97]/[0.03] p-4 md:block md:p-5">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[#105d97]">Nội dung chính</p>
        <ol className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
          {tocItems.map(([id, label], i) => (
            <li key={id}>
              <a href={`#${id}`} className="text-gray-700 hover:text-[#105d97] hover:underline">
                {i < tocItems.length - 1 ? `${i + 1}. ` : ''}
                {label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <Section id="giai-phap-studio-stephi" title="1. Giải pháp đồng phục cho studio Stephi">
        <div className="space-y-3 leading-7">
          <p>
            Lớp Stephi diễn ra theo nhóm và đông học viên. Đồng phục giúp học viên nhận ra HLV ngay trong phòng tập, đồng
            thời tạo hình ảnh thống nhất trên ảnh, video lớp học và mạng xã hội của studio. [Nội dung tạm]
          </p>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <TextCard title="Studio Stephi">
            <p>Đồng phục HLV làm trọng tâm, màu nổi bật, logo rõ ở ngực và lưng để dễ nhận diện khi đứng lớp.</p>
          </TextCard>
          <TextCard title="Trung tâm Fitness có lớp Stephi">
            <p>
              Dùng chung hệ nhận diện với các bộ môn khác; tham khảo{' '}
              <Link href="/dong-phuc-gym" className={linkClass}>
                đồng phục Gym
              </Link>{' '}
              để đồng bộ toàn trung tâm.
            </p>
          </TextCard>
          <TextCard title="Cộng đồng, CLB Stephi">
            <p>Ưu tiên áo học viên và áo sự kiện: dễ mặc, nhanh khô, bảng size rộng, chi phí hợp lý khi đặt số lượng lớn.</p>
          </TextCard>
          <TextCard title="Đào tạo HLV Stephi">
            <p>Áo HLV theo chuẩn chung giúp hệ thống đào tạo có hình ảnh thống nhất giữa các khóa và các cơ sở.</p>
          </TextCard>
        </div>
        {introImage && (
          <div className="mt-6 w-full">
            <Figure {...introImage} />
          </div>
        )}
      </Section>

      <Section id="ao-tap-stephi" title="2. Áo tập Stephi cần đáp ứng gì">
        <p className="leading-7">
          [Nội dung tạm — mô tả kiểu vận động của Stephi.] Các tiêu chí nên cân nhắc khi chọn áo:
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-4">
          {[
            ['Trọng lượng', 'Vải nhẹ để không tạo cảm giác nặng, bết khi ra nhiều mồ hôi.'],
            ['Thoát ẩm', 'Khô nhanh giữa các bài, hạn chế áo dính người.'],
            ['Co giãn', 'Co giãn tốt ở vai, nách, sườn để giơ tay và xoay người thoải mái.'],
            ['Form áo', 'Gọn, đủ dài để không bị kéo lên khi giơ tay; nữ có thể chọn croptop hoặc áo ôm vừa.'],
            ['Màu sắc', 'Màu nổi giúp HLV dễ nhận ra trong phòng tập đông người, lên ảnh và video đẹp.'],
            ['Đường may', 'Đường may phẳng ở vai, nách để giảm cọ xát khi vận động lặp lại.'],
          ].map(([t, d]) => (
            <div key={t} className="rounded-lg border border-gray-100 p-4">
              <dt className="font-semibold text-gray-900">{t}</dt>
              <dd className="mt-1 text-sm leading-6 md:text-base">{d}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="mau-ao-tap-stephi" title="3. Các mẫu áo phù hợp cho Stephi">
        <p className="mb-6 leading-7">
          Stephi dùng chung hệ mẫu áo thể thao với Gym và Fitness. Chọn một mã mẫu để xem nhanh, sau đó gửi yêu cầu để
          Univi phối lại theo màu và logo của studio.
        </p>
        <GymMockupCollection />
      </Section>

      <Section id="dong-phuc-theo-vai-tro" title="4. Đồng phục HLV, nhân viên và học viên">
        <p className="mb-5 leading-7">
          Mỗi nhóm người mặc có cường độ vận động và yêu cầu hình ảnh khác nhau, nên chọn áo theo vai trò thay vì một mẫu
          cho tất cả:
        </p>
        <div className="space-y-4">
          {staffRoles.map((role, i) => (
            <div key={role.id} id={role.id} className="scroll-mt-24">
              <H3>{`4.${i + 1} ${role.title}`}</H3>
              <p className="leading-7">{role.text}</p>
              {role.image && (
                <div className="mx-auto mt-2 w-full max-w-xl">
                  <Figure
                    src={role.image.src}
                    alt={role.image.alt}
                    caption={role.image.caption}
                    width={role.image.width}
                    height={role.image.height}
                    sizes="(max-width: 640px) 100vw, 576px"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section id="chat-lieu" title="5. Chất liệu và công nghệ vải cho áo tập Stephi">
        <div className="space-y-3 leading-7">
          <p>
            Chất liệu quyết định đồng phục có được HLV mặc lâu dài hay không. Với Stephi, ưu tiên các dòng vải nhẹ, thoát
            ẩm nhanh và co giãn tốt.
          </p>
          <p>
            <Link href="/cong-nghe-uni-dry" className={linkClass}>
              Công nghệ UNI DRY
            </Link>{' '}
            là công nghệ xử lý thoát ẩm Univi ứng dụng trên các dòng vải thể thao, giúp hơi ẩm di chuyển từ da ra lớp
            ngoài vải rồi bay hơi.
          </p>
        </div>
        <div className="mt-6">
          <FabricCatalogView defaultTab="UNIA02" titleAs="h3" />
        </div>
      </Section>

      <Section id="kinh-nghiem-chon-ao" title="6. Kinh nghiệm chọn đồng phục Stephi">
        <div className="grid gap-5 md:grid-cols-2">
          <TextCard title="Thử vận động khi duyệt mẫu">
            <p>Cho HLV mặc áo mẫu đứng một buổi lớp thật, kiểm tra vai, nách, gấu áo và độ khô sau buổi tập.</p>
          </TextCard>
          <TextCard title="Chọn màu dễ nhận diện">
            <p>
              Giữ màu chủ đạo của studio, chọn trực tiếp trên{' '}
              <Link href="/bang-mau" className={linkClass}>
                bảng màu
              </Link>{' '}
              để đơn sau không lệch tông.
            </p>
          </TextCard>
          <TextCard title="Vị trí logo">
            <p>Logo ngực trái và lưng; tránh in mảng lớn ở vùng vải bị kéo căng khi giơ tay.</p>
          </TextCard>
          <TextCard title="Đồng bộ với các bộ môn khác">
            <p>Nếu trung tâm có nhiều bộ môn, dùng chung form và chất liệu, chỉ đổi chi tiết phối màu theo lớp.</p>
          </TextCard>
        </div>
      </Section>

      <Section id="du-an" title="7. Dự án đồng phục Stephi">
        <p className="mb-5 leading-7">[Nội dung tạm — giới thiệu các studio Stephi đã triển khai đồng phục cùng Univi.]</p>
        {projects.length > 0 && (
        <ul className="grid gap-5 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.name} className="overflow-hidden rounded-lg border border-gray-100 bg-white">
              <Image
                src={p.image}
                alt={p.alt}
                width={1200}
                height={800}
                sizes="(max-width: 768px) 100vw, 420px"
                className="aspect-[3/2] h-auto w-full object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900">{p.name}</h3>
                <p className="mt-1 text-sm leading-6 md:text-base">{p.text}</p>
                {(p.feedback || p.article) && (
                  <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {p.feedback && (
                      <Link href={p.feedback} className={linkClass}>
                        Feedback {p.name}
                      </Link>
                    )}
                    {p.article && (
                      <Link href={p.article} className="font-medium text-gray-700 hover:text-[#105d97] hover:underline">
                        Đọc bài dự án
                      </Link>
                    )}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
        )}
        {projectGallery.images.length > 0 && (
          <div className="mt-6">
            <ArticleImageGallery images={projectGallery.images} title={projectGallery.title} />
          </div>
        )}
        <p className="mt-5 leading-7">
          Xem thêm{' '}
          <Link href="/feedback" className={linkClass}>
            các dự án và feedback khác
          </Link>{' '}
          và{' '}
          <Link href="/xuong-may-dong-phuc-univi" className={linkClass}>
            xưởng may đồng phục Univi
          </Link>
          .
        </p>
      </Section>

      <Section id="giai-phap-2s" title="8. Giải pháp 2S Uniform cho studio Stephi">
        <p className="leading-7">
          <Link href="/giai-phap-2s" className={linkClass}>
            Giải pháp 2S Uniform
          </Link>{' '}
          chia bài toán đồng phục thành hai phần dùng chung một ngôn ngữ thương hiệu:
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#105d97]/20 bg-[#105d97]/5 p-5">
            <h3 className="text-lg font-semibold text-[#0b3f66]">Staff Uniform</h3>
            <p className="mt-1 text-sm font-medium text-gray-600">HLV, lễ tân, tư vấn viên, quản lý</p>
            <p className="mt-2 leading-7">Đồng bộ hình ảnh đội ngũ, giúp học viên nhận ra người hỗ trợ ngay trong lớp.</p>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-5">
            <h3 className="text-lg font-semibold text-gray-900">Member Uniform</h3>
            <p className="mt-1 text-sm font-medium text-gray-600">Áo học viên, áo sự kiện, áo biểu diễn</p>
            <p className="mt-2 leading-7">Tăng gắn kết cộng đồng và biến học viên thành người lan tỏa thương hiệu studio.</p>
          </div>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {rolloutScenarios.map(([t, d]) => (
            <TextCard key={t} title={t}>
              <p>{d}</p>
            </TextCard>
          ))}
        </div>
      </Section>

      <Section id="quy-trinh" title="9. Quy trình đặt may đồng phục Stephi">
        <UniviOrderProcess />
        <p className="mt-5 leading-7">
          Xem{' '}
          <Link href="/huong-dan-dat-hang" className={linkClass}>
            hướng dẫn đặt hàng
          </Link>{' '}
          để chuẩn bị logo, màu thương hiệu và số lượng trước khi liên hệ.
        </p>
      </Section>

      <Section id="bai-viet-lien-quan" title="10. Bài viết kiến thức liên quan">
        <h3 className="mb-3 text-base font-semibold text-gray-900">Bài viết nổi bật</h3>
        <ul className="grid gap-3 md:grid-cols-2">
          {relatedArticles.map(([label, href, note]) => (
            <li key={href}>
              <Link href={href} className="block rounded-lg border border-gray-100 p-4 transition hover:border-[#105d97]">
                <span className="font-semibold text-[#105d97]">{label}</span>
                <span className="mt-1 block text-sm text-gray-600">{note}</span>
              </Link>
            </li>
          ))}
        </ul>
        {/* Khối tự động theo silo Stephi — tự hiện khi có bài viết chọn chủ đề "Stephi" */}
        <SiloRelatedPosts data={siloPosts} bare id="bai-viet-cung-chu-de-stephi" />
      </Section>

      <Section id="faq" title="Câu hỏi thường gặp về đồng phục Stephi">
        <div className="space-y-3">
          {stephiFaqs.map(([q, a]) => (
            <details key={q} className="group rounded-lg border border-gray-200 bg-white">
              <summary className="flex min-h-[44px] cursor-pointer items-center px-4 py-3 font-semibold text-gray-900">{q}</summary>
              <p className="border-t border-gray-100 px-4 py-3 text-sm leading-6 text-gray-700 md:text-base">{a}</p>
            </details>
          ))}
        </div>
      </Section>

      <section aria-labelledby="stephi-cta-title" className="mt-4 rounded-xl p-5 text-white md:p-8" style={{ backgroundColor: BRAND }}>
        <p className="text-base font-semibold uppercase tracking-[0.15em] text-blue-100">Your uniform, your brand!</p>
        <h2 id="stephi-cta-title" className="mt-1 text-xl font-semibold tracking-tight md:text-2xl">
          Xây dựng hình ảnh studio Stephi chuyên nghiệp cùng đồng phục Univi
        </h2>
        <p className="mt-3 leading-7 text-blue-50">
          Gửi Univi logo, màu thương hiệu, số lượng HLV, học viên dự kiến và thời điểm cần hàng để nhận tư vấn chất liệu,
          mockup và phương án đồng phục phù hợp.
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#105d97] hover:bg-blue-50"
          >
            Nhận tư vấn
          </button>
          <a
            href="#mau-ao-tap-stephi"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/60 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            Xem mẫu áo
          </a>
        </div>
        <div className="mt-5 grid gap-1 text-sm text-blue-50">
          <p>
            <span className="font-semibold">Văn phòng:</span> Nhà D14, ngõ 180 đường Thanh Bình, phường Hà Đông, thành phố Hà Nội · giao hàng toàn quốc
          </p>
          <p>
            <span className="font-semibold">Hotline/Zalo:</span> 0834.204.999 · 0961.567.997
          </p>
        </div>
      </section>

      <ContactForm source="Đồng phục Stephi - Nhận tư vấn" isModal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
}

