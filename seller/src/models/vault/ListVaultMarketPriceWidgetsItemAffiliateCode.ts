/** The code on the row, and whether the widget links through it now. */
export interface ListVaultMarketPriceWidgetsItemAffiliateCode {
	id: string;
	code?: string | null;
	linked: boolean;
}
export function ListVaultMarketPriceWidgetsItemAffiliateCodeFromJSON(json: any): ListVaultMarketPriceWidgetsItemAffiliateCode {
	return ListVaultMarketPriceWidgetsItemAffiliateCodeFromJSONTyped(json, false);
}
export function ListVaultMarketPriceWidgetsItemAffiliateCodeFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPriceWidgetsItemAffiliateCode {
	if (json == null) return json;
	return {
		'id': json['id'],
		'code': json['code'] ?? undefined,
		'linked': json['linked'],
	};
}
export function ListVaultMarketPriceWidgetsItemAffiliateCodeToJSON(value?: ListVaultMarketPriceWidgetsItemAffiliateCode | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'code': value.code,
		'linked': value.linked,
	};
}
