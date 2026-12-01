import { exists } from '../../runtime.ts';
import { GetPlatformLimitResponseEbay, GetPlatformLimitResponseEbayFromJSON, GetPlatformLimitResponseEbayToJSON } from './GetPlatformLimitResponseEbay.ts';
import { GetPlatformLimitResponseEtsy, GetPlatformLimitResponseEtsyFromJSON, GetPlatformLimitResponseEtsyToJSON } from './GetPlatformLimitResponseEtsy.ts';
export interface GetPlatformLimitResponse {
	ebay?: GetPlatformLimitResponseEbay | null;
	etsy?: GetPlatformLimitResponseEtsy | null;
}
export function GetPlatformLimitResponseFromJSON(json: any): GetPlatformLimitResponse {
	return GetPlatformLimitResponseFromJSONTyped(json, false);
}
export function GetPlatformLimitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPlatformLimitResponse {
	if (json == null) return json;
	return {
		'ebay': !exists(json, 'ebay') ? undefined : GetPlatformLimitResponseEbayFromJSON(json['ebay']),
		'etsy': !exists(json, 'etsy') ? undefined : GetPlatformLimitResponseEtsyFromJSON(json['etsy']),
	};
}
export function GetPlatformLimitResponseToJSON(value?: GetPlatformLimitResponse | null): any {
	if (value == null) return value;
	return {
		'ebay': GetPlatformLimitResponseEbayToJSON(value.ebay),
		'etsy': GetPlatformLimitResponseEtsyToJSON(value.etsy),
	};
}
