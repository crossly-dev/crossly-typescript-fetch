export interface ListDiscountHoldersItemHolder {
	chain: string;
	contract: string;
	collectionName?: string | null;
}
export function ListDiscountHoldersItemHolderFromJSON(json: any): ListDiscountHoldersItemHolder {
	return ListDiscountHoldersItemHolderFromJSONTyped(json, false);
}
export function ListDiscountHoldersItemHolderFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountHoldersItemHolder {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'collectionName': json['collectionName'] ?? undefined,
	};
}
export function ListDiscountHoldersItemHolderToJSON(value?: ListDiscountHoldersItemHolder | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'collectionName': value.collectionName,
	};
}
