export interface CreateWholesaleBuyerInviteRequest {
	email: string;
	catalogIds: Array<string>;
}
export function CreateWholesaleBuyerInviteRequestFromJSON(json: any): CreateWholesaleBuyerInviteRequest {
	return CreateWholesaleBuyerInviteRequestFromJSONTyped(json, false);
}
export function CreateWholesaleBuyerInviteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleBuyerInviteRequest {
	if (json == null) return json;
	return {
		'email': json['email'],
		'catalogIds': json['catalogIds'],
	};
}
export function CreateWholesaleBuyerInviteRequestToJSON(value?: CreateWholesaleBuyerInviteRequest | null): any {
	if (value == null) return value;
	return {
		'email': value.email,
		'catalogIds': value.catalogIds,
	};
}
