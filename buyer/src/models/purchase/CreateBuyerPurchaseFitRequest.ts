export interface CreateBuyerPurchaseFitRequest {
	fit: CreateBuyerPurchaseFitRequestFitEnum;
}
export enum CreateBuyerPurchaseFitRequestFitEnum {
	Small = 'small',
	Large = 'large',
	TrueToSize = 'true_to_size'
}
export function CreateBuyerPurchaseFitRequestFromJSON(json: any): CreateBuyerPurchaseFitRequest {
	return CreateBuyerPurchaseFitRequestFromJSONTyped(json, false);
}
export function CreateBuyerPurchaseFitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerPurchaseFitRequest {
	if (json == null) return json;
	return {
		'fit': json['fit'],
	};
}
export function CreateBuyerPurchaseFitRequestToJSON(value?: CreateBuyerPurchaseFitRequest | null): any {
	if (value == null) return value;
	return {
		'fit': value.fit,
	};
}
