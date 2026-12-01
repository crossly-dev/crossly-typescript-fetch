export interface GetInboxCountResponseNeedsReply {
	conversations: number;
	offers: number;
	total: number;
	windowDays: number;
}
export function GetInboxCountResponseNeedsReplyFromJSON(json: any): GetInboxCountResponseNeedsReply {
	return GetInboxCountResponseNeedsReplyFromJSONTyped(json, false);
}
export function GetInboxCountResponseNeedsReplyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInboxCountResponseNeedsReply {
	if (json == null) return json;
	return {
		'conversations': json['conversations'],
		'offers': json['offers'],
		'total': json['total'],
		'windowDays': json['windowDays'],
	};
}
export function GetInboxCountResponseNeedsReplyToJSON(value?: GetInboxCountResponseNeedsReply | null): any {
	if (value == null) return value;
	return {
		'conversations': value.conversations,
		'offers': value.offers,
		'total': value.total,
		'windowDays': value.windowDays,
	};
}
