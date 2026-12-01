export interface CreateWorldHomeGuestbookReportRequest {
	reason: CreateWorldHomeGuestbookReportRequestReasonEnum;
	detail?: string;
}
export enum CreateWorldHomeGuestbookReportRequestReasonEnum {
	Other = 'other',
	Scam = 'scam',
	Harassment = 'harassment',
	Sexual = 'sexual',
	Spam = 'spam',
	Hate = 'hate',
	Impersonation = 'impersonation'
}
export function CreateWorldHomeGuestbookReportRequestFromJSON(json: any): CreateWorldHomeGuestbookReportRequest {
	return CreateWorldHomeGuestbookReportRequestFromJSONTyped(json, false);
}
export function CreateWorldHomeGuestbookReportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldHomeGuestbookReportRequest {
	if (json == null) return json;
	return {
		'reason': json['reason'],
		'detail': json['detail'] ?? undefined,
	};
}
export function CreateWorldHomeGuestbookReportRequestToJSON(value?: CreateWorldHomeGuestbookReportRequest | null): any {
	if (value == null) return value;
	return {
		'reason': value.reason,
		'detail': value.detail,
	};
}
