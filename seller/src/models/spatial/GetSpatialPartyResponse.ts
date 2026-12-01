import { exists } from '../../runtime.ts';
import { GetSpatialPartyResponseParty, GetSpatialPartyResponsePartyFromJSON, GetSpatialPartyResponsePartyToJSON } from './GetSpatialPartyResponseParty.ts';
import { GetSpatialPartyResponsePartyInvites, GetSpatialPartyResponsePartyInvitesFromJSON, GetSpatialPartyResponsePartyInvitesToJSON } from './GetSpatialPartyResponsePartyInvites.ts';
export interface GetSpatialPartyResponse {
	party?: GetSpatialPartyResponseParty | null;
	/** Invites waiting for ME (to other parties, or before I have one). */
	invites: Array<GetSpatialPartyResponsePartyInvites>;
}
export function GetSpatialPartyResponseFromJSON(json: any): GetSpatialPartyResponse {
	return GetSpatialPartyResponseFromJSONTyped(json, false);
}
export function GetSpatialPartyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPartyResponse {
	if (json == null) return json;
	return {
		'party': !exists(json, 'party') ? undefined : GetSpatialPartyResponsePartyFromJSON(json['party']),
		'invites': ((json['invites'] as Array<any>).map(GetSpatialPartyResponsePartyInvitesFromJSON)),
	};
}
export function GetSpatialPartyResponseToJSON(value?: GetSpatialPartyResponse | null): any {
	if (value == null) return value;
	return {
		'party': GetSpatialPartyResponsePartyToJSON(value.party),
		'invites': ((value.invites as Array<any>).map(GetSpatialPartyResponsePartyInvitesToJSON)),
	};
}
