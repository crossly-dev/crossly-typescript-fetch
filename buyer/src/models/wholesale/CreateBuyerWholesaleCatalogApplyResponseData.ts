export interface CreateBuyerWholesaleCatalogApplyResponseData {
	outcome: string;
}
export function CreateBuyerWholesaleCatalogApplyResponseDataFromJSON(json: any): CreateBuyerWholesaleCatalogApplyResponseData {
	return CreateBuyerWholesaleCatalogApplyResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerWholesaleCatalogApplyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerWholesaleCatalogApplyResponseData {
	if (json == null) return json;
	return {
		'outcome': json['outcome'],
	};
}
export function CreateBuyerWholesaleCatalogApplyResponseDataToJSON(value?: CreateBuyerWholesaleCatalogApplyResponseData | null): any {
	if (value == null) return value;
	return {
		'outcome': value.outcome,
	};
}
