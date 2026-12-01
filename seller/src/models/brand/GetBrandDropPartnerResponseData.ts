import { exists } from '../../runtime.ts';
import { GetBrandDropPartnerResponseDataPartner, GetBrandDropPartnerResponseDataPartnerFromJSON, GetBrandDropPartnerResponseDataPartnerToJSON } from './GetBrandDropPartnerResponseDataPartner.ts';
import { GetBrandDropPartnerResponseDataUsage, GetBrandDropPartnerResponseDataUsageFromJSON, GetBrandDropPartnerResponseDataUsageToJSON } from './GetBrandDropPartnerResponseDataUsage.ts';
export interface GetBrandDropPartnerResponseData {
	partner?: GetBrandDropPartnerResponseDataPartner | null;
	usage?: GetBrandDropPartnerResponseDataUsage | null;
}
export function GetBrandDropPartnerResponseDataFromJSON(json: any): GetBrandDropPartnerResponseData {
	return GetBrandDropPartnerResponseDataFromJSONTyped(json, false);
}
export function GetBrandDropPartnerResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandDropPartnerResponseData {
	if (json == null) return json;
	return {
		'partner': !exists(json, 'partner') ? undefined : GetBrandDropPartnerResponseDataPartnerFromJSON(json['partner']),
		'usage': !exists(json, 'usage') ? undefined : GetBrandDropPartnerResponseDataUsageFromJSON(json['usage']),
	};
}
export function GetBrandDropPartnerResponseDataToJSON(value?: GetBrandDropPartnerResponseData | null): any {
	if (value == null) return value;
	return {
		'partner': GetBrandDropPartnerResponseDataPartnerToJSON(value.partner),
		'usage': GetBrandDropPartnerResponseDataUsageToJSON(value.usage),
	};
}
