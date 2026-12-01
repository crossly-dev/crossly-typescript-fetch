export interface GetWeb3TokenResponseElsewhere {
	marketplace: string;
	priceWei: string;
	externalUrl?: string | null;
	maker: string;
}
export function GetWeb3TokenResponseElsewhereFromJSON(json: any): GetWeb3TokenResponseElsewhere {
	return GetWeb3TokenResponseElsewhereFromJSONTyped(json, false);
}
export function GetWeb3TokenResponseElsewhereFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3TokenResponseElsewhere {
	if (json == null) return json;
	return {
		'marketplace': json['marketplace'],
		'priceWei': json['priceWei'],
		'externalUrl': json['externalUrl'] ?? undefined,
		'maker': json['maker'],
	};
}
export function GetWeb3TokenResponseElsewhereToJSON(value?: GetWeb3TokenResponseElsewhere | null): any {
	if (value == null) return value;
	return {
		'marketplace': value.marketplace,
		'priceWei': value.priceWei,
		'externalUrl': value.externalUrl,
		'maker': value.maker,
	};
}
