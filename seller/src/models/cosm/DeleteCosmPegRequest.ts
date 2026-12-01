export interface DeleteCosmPegRequest {
	sellerUserId: string;
}
export function DeleteCosmPegRequestFromJSON(json: any): DeleteCosmPegRequest {
	return DeleteCosmPegRequestFromJSONTyped(json, false);
}
export function DeleteCosmPegRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCosmPegRequest {
	if (json == null) return json;
	return {
		'sellerUserId': json['sellerUserId'],
	};
}
export function DeleteCosmPegRequestToJSON(value?: DeleteCosmPegRequest | null): any {
	if (value == null) return value;
	return {
		'sellerUserId': value.sellerUserId,
	};
}
