export interface CreateGroupBuyCancelResponseData {
	refunded: number;
}
export function CreateGroupBuyCancelResponseDataFromJSON(json: any): CreateGroupBuyCancelResponseData {
	return CreateGroupBuyCancelResponseDataFromJSONTyped(json, false);
}
export function CreateGroupBuyCancelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyCancelResponseData {
	if (json == null) return json;
	return {
		'refunded': json['refunded'],
	};
}
export function CreateGroupBuyCancelResponseDataToJSON(value?: CreateGroupBuyCancelResponseData | null): any {
	if (value == null) return value;
	return {
		'refunded': value.refunded,
	};
}
