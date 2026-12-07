import { ChannelType } from '@webitel/api-services/enums';

import { InteractionType } from '../../../modules/interactions/enums/InteractionType.enum';
import { SearchMode } from '../../../modules/interactions/enums/SearchMode.enum';

export default {
	audit: 'Kiểm toán',
	scorecards: {
		scorecards: 'Phiếu chấm điểm | Các phiếu chấm điểm',
		emptyWorkspace: 'Chưa có phiếu chấm điểm nào',
		usedScorecardCantEdit:
			'Phiếu chấm điểm này đã có đánh giá và không thể chỉnh sửa. Hãy mở phiếu và dùng LƯU NHƯ để tạo bản sao.',
		usedScorecardCantDelete:
			'Phiếu chấm điểm này đang được sử dụng và không thể xóa.',
	},
	interactions: {
		allInteractions: 'Tất cả tương tác',
		transcribe: 'Chuyển đổi bản ghi',
		assign: 'Chỉ định',
		assignInteractions: 'Chỉ định tương tác | Chỉ định {n} tương tác',
		me: '(tôi)',
		deleteEvaluations: 'Xóa đánh giá | Xóa {n} đánh giá',
		evaluationsWillBeDeleted:
			'Đánh giá sẽ bị xóa. | Các đánh giá này sẽ bị xóa.',
		interactionReturnsToNotEvaluated:
			'Tương tác trở về trạng thái “Chưa đánh giá”.',
		interactionDate: 'Ngày tương tác',
		customer: 'Khách hàng',
		plan: 'Kế hoạch',
		contactReason: 'Lý do liên hệ',
		contactResult: 'Kết quả liên hệ',
		csat: 'CSAT',
		skipReason: 'Lý do bỏ qua',
		interactionTypes: {
			[InteractionType[ChannelType.Call]]: ({ linked }) =>
				linked('objects.interactionType.call'),
			[InteractionType[ChannelType.Chat]]: ({ linked }) =>
				linked('objects.interactionType.chat'),
			[InteractionType[ChannelType.Email]]: ({ linked }) =>
				linked('objects.interactionType.email'),
		},
		searchModes: {
			[SearchMode.Search]: 'Tìm kiếm thông thường',
			[SearchMode.Fts]: 'Tìm kiếm toàn văn bản',
			[SearchMode.Description]: 'Bình luận của tác vụ',
		},
	},
	plans: {
		allPlans: 'Tất cả kế hoạch',
		noPlans: 'Chưa có kế hoạch nào',
		evaluators: 'Người đánh giá',
		overdue: 'Quá hạn',
		priorityHint:
			'Nếu một tương tác phù hợp với nhiều kế hoạch, kế hoạch có mức ưu tiên cao hơn sẽ tạo đánh giá',
		conditions: {
			title: 'Điều kiện',
			noConditions: 'Chưa có điều kiện nào',
			addCondition: 'Thêm điều kiện',
			editCondition: 'Chỉnh sửa điều kiện',
			variableFormat: 'Sử dụng định dạng key=value',
		},
		assignment: {
			title: 'Phân công',
			dueIn: 'Thời hạn',
			volume: 'Khối lượng',
			percent: 'Phần trăm, %',
			volumes: {
				all: 'Tất cả',
				percent: 'Phần trăm',
			},
			units: {
				hours: 'giờ',
				days: 'ngày',
			},
			team: 'nhóm',
		},
		evaluation: {
			title: 'Đánh giá',
			allowChangeScorecard: 'Cho phép người đánh giá chọn phiếu chấm điểm khác',
			transcribeCalls: 'Chuyển đổi bản ghi cuộc gọi khi tạo đánh giá',
			transcriptionCallsOnly:
				'Chuyển đổi bản ghi chỉ khả dụng cho cuộc gọi. Thêm Cuộc gọi vào Loại tương tác trên tab Chung.',
		},
		disable: {
			action: 'Tắt',
			title: 'Tắt kế hoạch',
			popupDescription:
				'Kế hoạch có {count} đánh giá đang chờ. Đánh giá này sẽ vẫn nằm trong hàng đợi của người đánh giá. | Kế hoạch có {count} đánh giá đang chờ. Chúng sẽ vẫn nằm trong hàng đợi của người đánh giá.',
			removeFromQueues: 'Xóa chúng khỏi hàng đợi',
		},
		delete: {
			popupDescription:
				'Bạn có chắc chắn muốn xóa kế hoạch? Hành động này không thể hoàn tác.',
			withEvaluationsHint:
				'Không thể xóa kế hoạch có đánh giá. Hãy tắt nó thay vào đó.',
		},
	},
	startPage: {
		interactions: {
			text: 'Tìm kiếm cuộc gọi, cuộc trò chuyện và email, phân công hoặc đánh giá chúng.',
		},
		plans: {
			text: 'Thiết lập tương tác cần đánh giá, khối lượng và người đánh giá.',
		},
		scorecards: {
			text: 'Tạo phiếu chấm điểm, đặt trọng số tiêu chí và nhóm câu hỏi.',
		},
	},
	objects: {
		criterion: 'Tiêu chí | Các tiêu chí',
	},
};
