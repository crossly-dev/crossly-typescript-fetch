export interface CreateWholesaleGroupMemberResponseData {
	buyerUserId: string;
}
export function CreateWholesaleGroupMemberResponseDataFromJSON(json: any): CreateWholesaleGroupMemberResponseData {
	return CreateWholesaleGroupMemberResponseDataFromJSONTyped(json, false);
}
export function CreateWholesaleGroupMemberResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleGroupMemberResponseData {
	if (json == null) return json;
	return {
		'buyerUserId': json['buyerUserId'],
	};
}
export function CreateWholesaleGroupMemberResponseDataToJSON(value?: CreateWholesaleGroupMemberResponseData | null): any {
	if (value == null) return value;
	return {
		'buyerUserId': value.buyerUserId,
	};
}
