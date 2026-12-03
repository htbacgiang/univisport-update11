import DefaultLayout2 from '../../components/layout/DefaultLayout2';
import CategoryBreadcrumb from '../../components/univisport/CategoryBreadcrumb';
import StephiUniviPage, {
  stephiFaqs,
  StephiHero,
  STEPHI_CURATED_ARTICLE_URLS,
} from '../../components/univisport/bai-viet/StephiUniviPage';
import { setPublicCacheHeaders } from '../../lib/cacheControl';
import { getPillarSiloPosts } from '../../lib/siloPosts';

/*
 * Pillar /dong-phuc-stephi (25/11/2026) — trang nội dung thường (nội dung theo khung trang Gym),
 * KHÔNG có lưới sản phẩm và sidebar lọc (Stephi dùng chung đồng phục với các môn khác).
 *
 * ⚠ STEPHI_PAGE_DRAFT = true → noindex, follow và chưa có trong sitemap.
 *   Khi nội dung + ảnh đã duyệt: đặt false, thêm "dong-phuc-stephi" vào pages/sitemap-categories.xml.ts
 *   (và menu/sidebar nếu muốn).
 */
const STEPHI_PAGE_DRAFT = true;

const SLUG = 'dong-phuc-stephi';
const SITE = 'https://dongphucunivi.com';
const CATEGORY_NAME = 'Đồng phục Stephi';

const META_TITLE = 'Đồng Phục Stephi Cho Studio Và HLV'; // [Nội dung tạm]
const META_DESCRIPTION =
  'Đồng phục Stephi cho studio, HLV và lớp tập nhóm: áo nhẹ, thoát ẩm nhanh, co giãn tốt, may theo màu và logo thương hiệu tại Univi.'; // [Nội dung tạm]
const PAGE_NAME = 'Đồng phục Stephi cho studio, HLV và lớp tập nhóm';
const META_KEYWORDS = 'đồng phục Stephi, áo tập Stephi, đồng phục HLV Stephi';
// [Ảnh tạm] chưa có ảnh riêng cho Stephi — thay bằng ảnh 1200×630 khi có.
const OG_IMAGE = `${SITE}/images/banner-ao-gym.jpg`;
const OG_IMAGE_ALT = 'Đồng phục Stephi Univi cho đội ngũ HLV';
const AUTHOR_ID = `${SITE}/tac-gia/tran-hien#person`;

function buildMeta() {
  const canonical = `${SITE}/${SLUG}`;
  return {
    title: META_TITLE,
    description: META_DESCRIPTION,
    keywords: META_KEYWORDS,
    author: 'Trần Hiền',
    robots: STEPHI_PAGE_DRAFT ? 'noindex, follow' : 'index, follow',
    canonical,
    og: {
      title: META_TITLE,
      description: META_DESCRIPTION,
      type: 'website',
      image: OG_IMAGE,
      imageWidth: '1200',
      imageHeight: '630',
      imageAlt: OG_IMAGE_ALT,
      url: canonical,
      site_name: 'Đồng Phục Univi',
      locale: 'vi_VN',
    },
    twitter: {
      card: 'summary_large_image',
      title: META_TITLE,
      description: META_DESCRIPTION,
      image: OG_IMAGE,
    },
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        'url': canonical,
        'name': PAGE_NAME,
        'description': META_DESCRIPTION,
        'isPartOf': { '@id': `${SITE}/#website` },
        'about': { '@id': `${SITE}/#organization` },
        'author': { '@id': AUTHOR_ID },
        'breadcrumb': { '@id': `${canonical}#breadcrumb` },
        'inLanguage': 'vi-VN',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${canonical}#service`,
        'name': 'Thiết kế và may đồng phục Stephi theo yêu cầu',
        'description': META_DESCRIPTION,
        'provider': { '@id': `${SITE}/#organization` },
        'serviceType': 'May đồng phục thể thao theo yêu cầu',
        'category': 'Đồng phục Stephi',
        'areaServed': { '@type': 'Country', 'name': 'Việt Nam' },
        'url': canonical,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Trang chủ', 'item': `${SITE}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Đồng Phục Thể Thao', 'item': `${SITE}/dong-phuc-the-thao` },
          { '@type': 'ListItem', 'position': 3, 'name': CATEGORY_NAME, 'item': canonical },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        'mainEntity': stephiFaqs.map(([question, answer]) => ({
          '@type': 'Question',
          'name': question,
          'acceptedAnswer': { '@type': 'Answer', 'text': answer },
        })),
      },
    ],
  };
}

export default function DongPhucStephi({ siloPosts = null }) {
  return (
    <DefaultLayout2>
      <div className="h-[70px]" />
      <div className="container mx-auto p-4 md:p-6">
        <div className="mx-auto max-w-5xl">
          <CategoryBreadcrumb items={[{ name: 'Đồng Phục Thể Thao', href: '/dong-phuc-the-thao' }, { name: CATEGORY_NAME }]} />
          <StephiHero />
          <StephiUniviPage siloPosts={siloPosts} />
        </div>
      </div>
    </DefaultLayout2>
  );
}

export async function getServerSideProps({ res } = {}) {
  setPublicCacheHeaders(res);
  // Lỗi truy vấn bài viết không làm hỏng trang.
  const siloPosts = await getPillarSiloPosts(`/${SLUG}`, { excludeUrls: STEPHI_CURATED_ARTICLE_URLS }).catch(() => null);
  return { props: { siloPosts, meta: buildMeta() } };
}
