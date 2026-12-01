import { GetBookResponseDataByMarketplaceForm1099k, GetBookResponseDataByMarketplaceForm1099kFromJSON, GetBookResponseDataByMarketplaceForm1099kToJSON } from './GetBookResponseDataByMarketplaceForm1099k.ts';
export interface GetBookResponseDataByMarketplace {
	platform: string;
	sales: number;
	grossCents: number;
	refundsCents: number;
	feesCents: number;
	effectiveFeeRate?: number | null;
	shippingCents: number;
	cogsCents: number;
	netCents: number;
	marginRate?: number | null;
	taxCollectedCents: number;
	form1099k: GetBookResponseDataByMarketplaceForm1099k;
}
export function GetBookResponseDataByMarketplaceFromJSON(json: any): GetBookResponseDataByMarketplace {
	return GetBookResponseDataByMarketplaceFromJSONTyped(json, false);
}
export function GetBookResponseDataByMarketplaceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataByMarketplace {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'sales': json['sales'],
		'grossCents': json['grossCents'],
		'refundsCents': json['refundsCents'],
		'feesCents': json['feesCents'],
		'effectiveFeeRate': json['effectiveFeeRate'] ?? undefined,
		'shippingCents': json['shippingCents'],
		'cogsCents': json['cogsCents'],
		'netCents': json['netCents'],
		'marginRate': json['marginRate'] ?? undefined,
		'taxCollectedCents': json['taxCollectedCents'],
		'form1099k': GetBookResponseDataByMarketplaceForm1099kFromJSON(json['form1099k']),
	};
}
export function GetBookResponseDataByMarketplaceToJSON(value?: GetBookResponseDataByMarketplace | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'sales': value.sales,
		'grossCents': value.grossCents,
		'refundsCents': value.refundsCents,
		'feesCents': value.feesCents,
		'effectiveFeeRate': value.effectiveFeeRate,
		'shippingCents': value.shippingCents,
		'cogsCents': value.cogsCents,
		'netCents': value.netCents,
		'marginRate': value.marginRate,
		'taxCollectedCents': value.taxCollectedCents,
		'form1099k': GetBookResponseDataByMarketplaceForm1099kToJSON(value.form1099k),
	};
}
