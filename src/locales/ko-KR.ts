import { mergeLocale } from '../utils/merge-locale'
import { base } from './base'

const typeTemplate = '${label}은(는) 유효한 ${type}이(가) 아닙니다'

const koKR = mergeLocale(base, {
  locale: 'ko-KR',
  common: {
    confirm: '확인',
    cancel: '취소',
    loading: '로딩 중',
    close: '닫기',
    back: '뒤로',
  },
  Calendar: {
    title: '날짜 선택',
    confirm: '확인',
    start: '시작',
    end: '종료',
    startAndEnd: '시작/종료',
    today: '오늘',
    markItems: ['월', '화', '수', '목', '금', '토', '일'],
    yearAndMonth: '${year}년 ${month}월',
  },
  Cascader: {
    placeholder: '선택해 주세요',
  },
  Dialog: {
    ok: '확인',
  },
  DatePicker: {
    tillNow: '지금까지',
  },
  ErrorBlock: {
    default: {
      title: '문제가 발생했습니다',
      description: '잠시 후 다시 시도해주세요',
    },
    busy: {
      title: '불러오지 못했습니다',
      description: '페이지를 새로고침 해주세요',
    },
    disconnected: {
      title: '네트워크가 혼잡합니다',
      description: '페이지를 새로고침 해주세요',
    },
    empty: {
      title: '정보를 찾을 수 없습니다',
      description: '다른 검색어로 다시 시도해 보세요',
    },
  },
  Form: {
    required: '필수',
    optional: '선택',
    defaultValidateMessages: {
      default: '${label} 필드의 유효성 검사 오류입니다',
      required: '${label}을(를) 입력해 주세요',
      enum: '${label}은(는) [${enum}] 중 하나여야 합니다',
      whitespace: '${label}은(는) 공백일 수 없습니다',
      date: {
        format: '${label}의 날짜 형식이 올바르지 않습니다',
        parse: '${label}을(를) 날짜로 변환할 수 없습니다',
        invalid: '${label}은(는) 유효하지 않은 날짜입니다',
      },
      types: {
        string: typeTemplate,
        method: typeTemplate,
        array: typeTemplate,
        object: typeTemplate,
        number: typeTemplate,
        date: typeTemplate,
        boolean: typeTemplate,
        integer: typeTemplate,
        float: typeTemplate,
        regexp: typeTemplate,
        email: typeTemplate,
        url: typeTemplate,
        hex: typeTemplate,
      },
      string: {
        len: '${label}은(는) ${len}자여야 합니다',
        min: '${label}은(는) ${min}자 이상이어야 합니다',
        max: '${label}은(는) ${max}자 이하여야 합니다',
        range: '${label}은(는) ${min}~${max}자 사이여야 합니다',
      },
      number: {
        len: '${label}은(는) ${len}과(와) 같아야 합니다',
        min: '${label}은(는) ${min} 이상이어야 합니다',
        max: '${label}은(는) ${max} 이하여야 합니다',
        range: '${label}은(는) ${min}~${max} 사이여야 합니다',
      },
      array: {
        len: '${label}은(는) ${len}개여야 합니다',
        min: '${label}은(는) 최소 ${min}개여야 합니다',
        max: '${label}은(는) 최대 ${max}개여야 합니다',
        range: '${label}의 개수는 ${min}~${max}개 사이여야 합니다',
      },
      pattern: {
        mismatch: '${label}이(가) ${pattern} 패턴과 일치하지 않습니다',
      },
    },
  },
  ImageUploader: {
    uploading: '업로드 중...',
    upload: '업로드',
  },
  InfiniteScroll: {
    noMore: '불러올 데이터 없음',
    failedToLoad: '불러오기 실패',
    retry: '재시도',
  },
  Input: {
    clear: '지우기',
  },
  Mask: {
    name: '마스크',
  },
  Modal: {
    ok: '확인',
  },
  NumberKeyboard: {
    backspace: '삭제',
  },
  PasscodeInput: {
    name: '비밀번호 입력',
  },
  PullToRefresh: {
    pulling: '스크롤을 당겨서 새로고침하십시오',
    canRelease: '새로고침 하려면 놓으십시오',
    complete: '새로고침 완료',
  },
  SearchBar: {
    name: '검색바',
  },
  Slider: {
    name: '슬라이더',
  },
  Stepper: {
    decrease: '감소',
    increase: '증가',
  },
  Switch: {
    name: '스위치',
  },
  Selector: {
    name: '선택기',
  },
})

export default koKR
