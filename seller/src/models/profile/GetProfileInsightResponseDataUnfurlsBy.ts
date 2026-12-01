export interface GetProfileInsightResponseDataUnfurlsBy {
	family: GetProfileInsightResponseDataUnfurlsByFamilyEnum;
	count: number;
}
export enum GetProfileInsightResponseDataUnfurlsByFamilyEnum {
	Facebook = 'facebook',
	Other = 'other',
	Discord = 'discord',
	X = 'x',
	Slack = 'slack',
	Imessage = 'imessage',
	Telegram = 'telegram',
	Whatsapp = 'whatsapp'
}
export function GetProfileInsightResponseDataUnfurlsByFromJSON(json: any): GetProfileInsightResponseDataUnfurlsBy {
	return GetProfileInsightResponseDataUnfurlsByFromJSONTyped(json, false);
}
export function GetProfileInsightResponseDataUnfurlsByFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileInsightResponseDataUnfurlsBy {
	if (json == null) return json;
	return {
		'family': json['family'],
		'count': json['count'],
	};
}
export function GetProfileInsightResponseDataUnfurlsByToJSON(value?: GetProfileInsightResponseDataUnfurlsBy | null): any {
	if (value == null) return value;
	return {
		'family': value.family,
		'count': value.count,
	};
}
