export interface CreateBuyerPassportClaimRequest {
	tagUid?: string;
	transferCode?: string;
}
export function CreateBuyerPassportClaimRequestFromJSON(json: any): CreateBuyerPassportClaimRequest {
	return CreateBuyerPassportClaimRequestFromJSONTyped(json, false);
}
export function CreateBuyerPassportClaimRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerPassportClaimRequest {
	if (json == null) return json;
	return {
		'tagUid': json['tagUid'] ?? undefined,
		'transferCode': json['transferCode'] ?? undefined,
	};
}
export function CreateBuyerPassportClaimRequestToJSON(value?: CreateBuyerPassportClaimRequest | null): any {
	if (value == null) return value;
	return {
		'tagUid': value.tagUid,
		'transferCode': value.transferCode,
	};
}
