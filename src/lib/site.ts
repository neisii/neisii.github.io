/** 사이트 이름·기본 설명. 제목·공유 미리보기·머리글·RSS·404가 모두 여기서 읽는다. */
export const SITE_NAME = '아무튼 그렇다네요';
export const SITE_DESCRIPTION = '백엔드 개발자 BAEK Gahui(neisii)가 만든 것과 기록을 모아 둔 블로그입니다.';
/** 페이지에 공유 이미지가 없을 때 쓰는 기본 이미지(public/ 기준). */
export const DEFAULT_OG_IMAGE = '/og-default.png';
/**
 * 연락 메일 주소 조각(base64). 공개 저장소·HTML에 주소를 그대로 두지 않으려고 인코딩해 둔다.
 * 버튼을 누를 때 public/scripts/contact.js가 조립해 클립보드에 복사한다(mailto 안 씀).
 */
export const CONTACT_PARTS = { u: 'bmVpc2lp', d: 'b3V0bG9vay5jb20=' };
