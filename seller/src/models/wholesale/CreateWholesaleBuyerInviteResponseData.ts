export interface CreateWholesaleBuyerInviteResponseData {
	granted: number;
	boundToAccount: boolean;
}
export function CreateWholesaleBuyerInviteResponseDataFromJSON(json: any): CreateWholesaleBuyerInviteResponseData {
	return CreateWholesaleBuyerInviteResponseDataFromJSONTyped(json, false);
}
export function CreateWholesaleBuyerInviteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleBuyerInviteResponseData {
	if (json == null) return json;
	return {
		'granted': json['granted'],
		'boundToAccount': json['boundToAccount'],
	};
}
export function CreateWholesaleBuyerInviteResponseDataToJSON(value?: CreateWholesaleBuyerInviteResponseData | null): any {
	if (value == null) return value;
	return {
		'granted': value.granted,
		'boundToAccount': value.boundToAccount,
	};
}
