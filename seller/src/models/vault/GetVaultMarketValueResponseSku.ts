export interface GetVaultMarketValueResponseSku {
	id: string;
	name: string;
	imageUrl?: string | null;
}
export function GetVaultMarketValueResponseSkuFromJSON(json: any): GetVaultMarketValueResponseSku {
	return GetVaultMarketValueResponseSkuFromJSONTyped(json, false);
}
export function GetVaultMarketValueResponseSkuFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketValueResponseSku {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'imageUrl': json['imageUrl'] ?? undefined,
	};
}
export function GetVaultMarketValueResponseSkuToJSON(value?: GetVaultMarketValueResponseSku | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'imageUrl': value.imageUrl,
	};
}
