export interface CreateGroupBuyMessageResponseData {
	sent: number;
}
export function CreateGroupBuyMessageResponseDataFromJSON(json: any): CreateGroupBuyMessageResponseData {
	return CreateGroupBuyMessageResponseDataFromJSONTyped(json, false);
}
export function CreateGroupBuyMessageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyMessageResponseData {
	if (json == null) return json;
	return {
		'sent': json['sent'],
	};
}
export function CreateGroupBuyMessageResponseDataToJSON(value?: CreateGroupBuyMessageResponseData | null): any {
	if (value == null) return value;
	return {
		'sent': value.sent,
	};
}
