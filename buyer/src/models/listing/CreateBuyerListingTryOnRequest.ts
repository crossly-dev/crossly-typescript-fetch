export interface CreateBuyerListingTryOnRequest {
	confirmSelfAdult: boolean;
	photo?: string;
	reuseLastPhoto?: boolean;
}
export function CreateBuyerListingTryOnRequestFromJSON(json: any): CreateBuyerListingTryOnRequest {
	return CreateBuyerListingTryOnRequestFromJSONTyped(json, false);
}
export function CreateBuyerListingTryOnRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerListingTryOnRequest {
	if (json == null) return json;
	return {
		'confirmSelfAdult': json['confirmSelfAdult'],
		'photo': json['photo'] ?? undefined,
		'reuseLastPhoto': json['reuseLastPhoto'] ?? undefined,
	};
}
export function CreateBuyerListingTryOnRequestToJSON(value?: CreateBuyerListingTryOnRequest | null): any {
	if (value == null) return value;
	return {
		'confirmSelfAdult': value.confirmSelfAdult,
		'photo': value.photo,
		'reuseLastPhoto': value.reuseLastPhoto,
	};
}
