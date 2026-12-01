import { GetWeb3CrosslistQuoteResponseOpenseaFees, GetWeb3CrosslistQuoteResponseOpenseaFeesFromJSON, GetWeb3CrosslistQuoteResponseOpenseaFeesToJSON } from './GetWeb3CrosslistQuoteResponseOpenseaFees.ts';
export interface GetWeb3CrosslistQuoteResponseOpensea {
	available: boolean;
	reason?: string | null;
	fees: Array<GetWeb3CrosslistQuoteResponseOpenseaFees>;
	zone?: string | null;
	conduitKey: string;
}
export function GetWeb3CrosslistQuoteResponseOpenseaFromJSON(json: any): GetWeb3CrosslistQuoteResponseOpensea {
	return GetWeb3CrosslistQuoteResponseOpenseaFromJSONTyped(json, false);
}
export function GetWeb3CrosslistQuoteResponseOpenseaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CrosslistQuoteResponseOpensea {
	if (json == null) return json;
	return {
		'available': json['available'],
		'reason': json['reason'] ?? undefined,
		'fees': ((json['fees'] as Array<any>).map(GetWeb3CrosslistQuoteResponseOpenseaFeesFromJSON)),
		'zone': json['zone'] ?? undefined,
		'conduitKey': json['conduitKey'],
	};
}
export function GetWeb3CrosslistQuoteResponseOpenseaToJSON(value?: GetWeb3CrosslistQuoteResponseOpensea | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'reason': value.reason,
		'fees': ((value.fees as Array<any>).map(GetWeb3CrosslistQuoteResponseOpenseaFeesToJSON)),
		'zone': value.zone,
		'conduitKey': value.conduitKey,
	};
}
