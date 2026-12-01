export interface GetSellerProfileResponseDataResolvedVault {
	items: Array<{ [key: string]: any; }>;
}
export function GetSellerProfileResponseDataResolvedVaultFromJSON(json: any): GetSellerProfileResponseDataResolvedVault {
	return GetSellerProfileResponseDataResolvedVaultFromJSONTyped(json, false);
}
export function GetSellerProfileResponseDataResolvedVaultFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolvedVault {
	if (json == null) return json;
	return {
		'items': json['items'],
	};
}
export function GetSellerProfileResponseDataResolvedVaultToJSON(value?: GetSellerProfileResponseDataResolvedVault | null): any {
	if (value == null) return value;
	return {
		'items': value.items,
	};
}
