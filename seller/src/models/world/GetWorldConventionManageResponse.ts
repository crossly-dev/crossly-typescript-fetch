import { exists } from '../../runtime.ts';
import { GetWorldConventionManageResponseConvention, GetWorldConventionManageResponseConventionFromJSON, GetWorldConventionManageResponseConventionToJSON } from './GetWorldConventionManageResponseConvention.ts';
import { GetWorldConventionManageResponseSellers, GetWorldConventionManageResponseSellersFromJSON, GetWorldConventionManageResponseSellersToJSON } from './GetWorldConventionManageResponseSellers.ts';
import { GetWorldConventionManageResponseTiers, GetWorldConventionManageResponseTiersFromJSON, GetWorldConventionManageResponseTiersToJSON } from './GetWorldConventionManageResponseTiers.ts';
import { GetWorldConventionManageResponseVenue, GetWorldConventionManageResponseVenueFromJSON, GetWorldConventionManageResponseVenueToJSON } from './GetWorldConventionManageResponseVenue.ts';
import { GetWorldConventionManageResponseWalkIn, GetWorldConventionManageResponseWalkInFromJSON, GetWorldConventionManageResponseWalkInToJSON } from './GetWorldConventionManageResponseWalkIn.ts';
export interface GetWorldConventionManageResponse {
	convention: GetWorldConventionManageResponseConvention;
	tiers: Array<GetWorldConventionManageResponseTiers>;
	walkIn?: GetWorldConventionManageResponseWalkIn | null;
	sellers: Array<GetWorldConventionManageResponseSellers>;
	venue?: GetWorldConventionManageResponseVenue | null;
}
export function GetWorldConventionManageResponseFromJSON(json: any): GetWorldConventionManageResponse {
	return GetWorldConventionManageResponseFromJSONTyped(json, false);
}
export function GetWorldConventionManageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldConventionManageResponse {
	if (json == null) return json;
	return {
		'convention': GetWorldConventionManageResponseConventionFromJSON(json['convention']),
		'tiers': ((json['tiers'] as Array<any>).map(GetWorldConventionManageResponseTiersFromJSON)),
		'walkIn': !exists(json, 'walkIn') ? undefined : GetWorldConventionManageResponseWalkInFromJSON(json['walkIn']),
		'sellers': ((json['sellers'] as Array<any>).map(GetWorldConventionManageResponseSellersFromJSON)),
		'venue': !exists(json, 'venue') ? undefined : GetWorldConventionManageResponseVenueFromJSON(json['venue']),
	};
}
export function GetWorldConventionManageResponseToJSON(value?: GetWorldConventionManageResponse | null): any {
	if (value == null) return value;
	return {
		'convention': GetWorldConventionManageResponseConventionToJSON(value.convention),
		'tiers': ((value.tiers as Array<any>).map(GetWorldConventionManageResponseTiersToJSON)),
		'walkIn': GetWorldConventionManageResponseWalkInToJSON(value.walkIn),
		'sellers': ((value.sellers as Array<any>).map(GetWorldConventionManageResponseSellersToJSON)),
		'venue': GetWorldConventionManageResponseVenueToJSON(value.venue),
	};
}
