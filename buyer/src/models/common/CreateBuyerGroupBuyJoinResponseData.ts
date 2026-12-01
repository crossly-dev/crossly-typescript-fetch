export interface CreateBuyerGroupBuyJoinResponseData {
	joined: boolean;
}
export function CreateBuyerGroupBuyJoinResponseDataFromJSON(json: any): CreateBuyerGroupBuyJoinResponseData {
	return CreateBuyerGroupBuyJoinResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerGroupBuyJoinResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerGroupBuyJoinResponseData {
	if (json == null) return json;
	return {
		'joined': json['joined'],
	};
}
export function CreateBuyerGroupBuyJoinResponseDataToJSON(value?: CreateBuyerGroupBuyJoinResponseData | null): any {
	if (value == null) return value;
	return {
		'joined': value.joined,
	};
}
