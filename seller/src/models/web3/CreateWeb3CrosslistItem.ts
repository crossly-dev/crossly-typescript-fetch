export interface CreateWeb3CrosslistItem {
	marketplace: CreateWeb3CrosslistItemMarketplaceEnum;
	ok: boolean;
	orderHash?: string | null;
	error?: string | null;
}
export enum CreateWeb3CrosslistItemMarketplaceEnum {
	Crossly = 'crossly',
	Opensea = 'opensea'
}
export function CreateWeb3CrosslistItemFromJSON(json: any): CreateWeb3CrosslistItem {
	return CreateWeb3CrosslistItemFromJSONTyped(json, false);
}
export function CreateWeb3CrosslistItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3CrosslistItem {
	if (json == null) return json;
	return {
		'marketplace': json['marketplace'],
		'ok': json['ok'],
		'orderHash': json['orderHash'] ?? undefined,
		'error': json['error'] ?? undefined,
	};
}
export function CreateWeb3CrosslistItemToJSON(value?: CreateWeb3CrosslistItem | null): any {
	if (value == null) return value;
	return {
		'marketplace': value.marketplace,
		'ok': value.ok,
		'orderHash': value.orderHash,
		'error': value.error,
	};
}
