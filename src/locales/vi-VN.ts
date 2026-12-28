import { mergeLocale } from '../utils/merge-locale'
import { base } from './base'

const typeTemplate = '${label} không phải là một ${type} hợp lệ'

const viVN = mergeLocale(base, {
  'locale': 'vi-VN',
  'common': {
    'confirm': 'Xác nhận',
    'cancel': 'Hủy',
    'loading': 'Đang tải',
    'close': 'Đóng',
  },
  'Calendar': {
    'title': 'Chọn ngày',
    'confirm': 'Xác nhận',
    'start': 'Bắt đầu',
    'end': 'Kết thúc',
    'startAndEnd': 'Bắt đầu/Kết thúc',
    'today': 'Hôm nay',
    'markItems': ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
    'yearAndMonth': 'Tháng ${month} năm ${year}',
  },
  'Cascader': { 'placeholder': 'Vui lòng lựa chọn' },
  'Dialog': { 'ok': 'OK' },
  'DatePicker': { 'tillNow': 'Đến nay' },
  'ErrorBlock': {
    'default': {
      'title': 'Trang đang gặp một số vấn đề nhỏ',
      'description': 'Vui lòng đợi một lát rồi thử lại',
    },
    'busy': {
      'title': 'Hệ thống đang bận',
      'description': 'Hãy thử tải lại trang',
    },
    'disconnected': {
      'title': 'Mạng đang bận',
      'description': 'Hãy thử tải lại trang',
    },
    'empty': {
      'title': 'Không tìm thấy thứ bạn cần',
      'description': 'Tìm cái khác',
    },
  },
  'Form': {
    'required': 'Bắt buộc',
    'optional': 'Tùy chọn',
    'defaultValidateMessages': {
      'default': 'Lỗi xác thực trường ${label}',
      'required': 'Vui lòng nhập ${label}',
      'enum': '${label} phải là một trong [${enum}]',
      'whitespace': '${label} không được là ký tự trống',
      'date': {
        'format': '${label} sai định dạng ngày tháng',
        'parse': '${label} không thể chuyển đổi thành ngày',
        'invalid': '${label} là một ngày không hợp lệ',
      },
      'types': {
        'string': typeTemplate,
        'method': typeTemplate,
        'array': typeTemplate,
        'object': typeTemplate,
        'number': typeTemplate,
        'date': typeTemplate,
        'boolean': typeTemplate,
        'integer': typeTemplate,
        'float': typeTemplate,
        'regexp': typeTemplate,
        'email': typeTemplate,
        'url': typeTemplate,
        'hex': typeTemplate,
      },
      'string': {
        'len': '${label} phải là ${len} ký tự',
        'min': '${label} tối thiểu ${min} ký tự',
        'max': '${label} tối đa ${max} ký tự',
        'range': '${label} phải có từ ${min} đến ${max} ký tự',
      },
      'number': {
        'len': '${label} phải bằng ${len}',
        'min': 'Giá trị tối thiểu của ${label} là ${min}',
        'max': 'Giá trị tối đa của ${label} là ${max}',
        'range': '${label} phải nằm trong khoảng ${min} - ${max}',
      },
      'array': {
        'len': 'Phải có đúng ${len} ${label}',
        'min': 'Tối thiểu ${min} ${label}',
        'max': 'Tối đa ${max} ${label}',
        'range': 'Số lượng ${label} phải từ ${min} đến ${max}',
      },
      'pattern': { 'mismatch': '${label} không khớp với mẫu ${pattern}' },
    },
  },
  'ImageUploader': { 'uploading': 'Đang tải lên...', 'upload': 'Tải lên' },
  'InfiniteScroll': {
    'noMore': 'Không còn nội dung',
    'failedToLoad': 'Tải thất bại',
    'retry': 'Tải lại',
  },
  'Input': { 'clear': 'Xóa' },
  'Mask': { 'name': 'Nền tối' },
  'Modal': { 'ok': 'OK' },
  'NumberKeyboard': {
    'backspace': 'Xóa',
  },
  'PasscodeInput': { 'name': 'Khung nhập mật khẩu' },
  'PullToRefresh': {
    'pulling': 'Kéo xuống để làm mới',
    'canRelease': 'Thả ra để làm mới',
    'complete': 'Làm mới thành công',
  },
  'SearchBar': { 'name': 'Khung tìm kiếm' },
  'Slider': { 'name': 'Thanh trượt' },
  'Stepper': { 'decrease': 'Giảm', 'increase': 'Tăng' },
  'Switch': { 'name': 'Bật tắt' },
  'Selector': { 'name': 'Bộ chọn' },
})

export default viVN
