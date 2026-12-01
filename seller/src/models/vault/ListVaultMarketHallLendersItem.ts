export interface ListVaultMarketHallLendersItem {
	skuId: string;
	name: string;
	imageUrl: string;
	grade?: string | null;
	lender: string;
	plate: Array<string>;
	exhibitions: number;
}
export function ListVaultMarketHallLendersItemFromJSON(json: any): ListVaultMarketHallLendersItem {
	return ListVaultMarketHallLendersItemFromJSONTyped(json, false);
}
export function ListVaultMarketHallLendersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketHallLendersItem {
	if (json == null) return json;
	return {
		'skuId': json['skuId'],
		'name': json['name'],
		'imageUrl': json['imageUrl'],
		'grade': json['grade'] ?? undefined,
		'lender': json['lender'],
		'plate': json['plate'],
		'exhibitions': json['exhibitions'],
	};
}
export function ListVaultMarketHallLendersItemToJSON(value?: ListVaultMarketHallLendersItem | null): any {
	if (value == null) return value;
	return {
		'skuId': value.skuId,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'grade': value.grade,
		'lender': value.lender,
		'plate': value.plate,
		'exhibitions': value.exhibitions,
	};
}
