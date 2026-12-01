export interface CreateProductSetBulkRequest {
	action: CreateProductSetBulkRequestActionEnum;
	/** Limit delist / relist to these platforms. Omit for every platform. */
	platforms?: Array<string>;
	/** Relist only: proceed past the eBay free-listing quota (eBay charges per listing over). */
	confirmOverFreeQuota?: boolean;
}
export enum CreateProductSetBulkRequestActionEnum {
	Relist = 'relist',
	Delist = 'delist',
	CheckStatus = 'check-status'
}
export function CreateProductSetBulkRequestFromJSON(json: any): CreateProductSetBulkRequest {
	return CreateProductSetBulkRequestFromJSONTyped(json, false);
}
export function CreateProductSetBulkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductSetBulkRequest {
	if (json == null) return json;
	return {
		'action': json['action'],
		'platforms': json['platforms'] ?? undefined,
		'confirmOverFreeQuota': json['confirmOverFreeQuota'] ?? undefined,
	};
}
export function CreateProductSetBulkRequestToJSON(value?: CreateProductSetBulkRequest | null): any {
	if (value == null) return value;
	return {
		'action': value.action,
		'platforms': value.platforms,
		'confirmOverFreeQuota': value.confirmOverFreeQuota,
	};
}
