import { CreateBuyerListingSplitResponseDataShares, CreateBuyerListingSplitResponseDataSharesFromJSON, CreateBuyerListingSplitResponseDataSharesToJSON } from './CreateBuyerListingSplitResponseDataShares.ts';
export interface CreateBuyerListingSplitResponseData {
	id: string;
	totalCents: number;
	shares: Array<CreateBuyerListingSplitResponseDataShares>;
}
export function CreateBuyerListingSplitResponseDataFromJSON(json: any): CreateBuyerListingSplitResponseData {
	return CreateBuyerListingSplitResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerListingSplitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerListingSplitResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'totalCents': json['totalCents'],
		'shares': ((json['shares'] as Array<any>).map(CreateBuyerListingSplitResponseDataSharesFromJSON)),
	};
}
export function CreateBuyerListingSplitResponseDataToJSON(value?: CreateBuyerListingSplitResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'totalCents': value.totalCents,
		'shares': ((value.shares as Array<any>).map(CreateBuyerListingSplitResponseDataSharesToJSON)),
	};
}
