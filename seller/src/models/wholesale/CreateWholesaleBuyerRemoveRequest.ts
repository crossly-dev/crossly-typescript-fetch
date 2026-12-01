export interface CreateWholesaleBuyerRemoveRequest {
	buyerUserId?: string;
	email?: string;
}
export function CreateWholesaleBuyerRemoveRequestFromJSON(json: any): CreateWholesaleBuyerRemoveRequest {
	return CreateWholesaleBuyerRemoveRequestFromJSONTyped(json, false);
}
export function CreateWholesaleBuyerRemoveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleBuyerRemoveRequest {
	if (json == null) return json;
	return {
		'buyerUserId': json['buyerUserId'] ?? undefined,
		'email': json['email'] ?? undefined,
	};
}
export function CreateWholesaleBuyerRemoveRequestToJSON(value?: CreateWholesaleBuyerRemoveRequest | null): any {
	if (value == null) return value;
	return {
		'buyerUserId': value.buyerUserId,
		'email': value.email,
	};
}
