export interface ListVaultMarketOpeningItemMe {
	refCode: string;
	invites: number;
	position: number;
	of: number;
}
export function ListVaultMarketOpeningItemMeFromJSON(json: any): ListVaultMarketOpeningItemMe {
	return ListVaultMarketOpeningItemMeFromJSONTyped(json, false);
}
export function ListVaultMarketOpeningItemMeFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOpeningItemMe {
	if (json == null) return json;
	return {
		'refCode': json['refCode'],
		'invites': json['invites'],
		'position': json['position'],
		'of': json['of'],
	};
}
export function ListVaultMarketOpeningItemMeToJSON(value?: ListVaultMarketOpeningItemMe | null): any {
	if (value == null) return value;
	return {
		'refCode': value.refCode,
		'invites': value.invites,
		'position': value.position,
		'of': value.of,
	};
}
