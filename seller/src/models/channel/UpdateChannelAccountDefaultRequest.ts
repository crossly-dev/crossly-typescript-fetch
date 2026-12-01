export interface UpdateChannelAccountDefaultRequest {
	stockPush: UpdateChannelAccountDefaultRequestStockPushEnum;
}
export enum UpdateChannelAccountDefaultRequestStockPushEnum {
	Always = 'always',
	Ask = 'ask',
	Never = 'never'
}
export function UpdateChannelAccountDefaultRequestFromJSON(json: any): UpdateChannelAccountDefaultRequest {
	return UpdateChannelAccountDefaultRequestFromJSONTyped(json, false);
}
export function UpdateChannelAccountDefaultRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateChannelAccountDefaultRequest {
	if (json == null) return json;
	return {
		'stockPush': json['stockPush'],
	};
}
export function UpdateChannelAccountDefaultRequestToJSON(value?: UpdateChannelAccountDefaultRequest | null): any {
	if (value == null) return value;
	return {
		'stockPush': value.stockPush,
	};
}
