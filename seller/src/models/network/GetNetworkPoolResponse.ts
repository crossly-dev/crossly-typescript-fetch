import { exists } from '../../runtime.ts';
import { GetNetworkPoolResponseMember, GetNetworkPoolResponseMemberFromJSON, GetNetworkPoolResponseMemberToJSON } from './GetNetworkPoolResponseMember.ts';
export interface GetNetworkPoolResponse {
	member?: GetNetworkPoolResponseMember | null;
}
export function GetNetworkPoolResponseFromJSON(json: any): GetNetworkPoolResponse {
	return GetNetworkPoolResponseFromJSONTyped(json, false);
}
export function GetNetworkPoolResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetNetworkPoolResponse {
	if (json == null) return json;
	return {
		'member': !exists(json, 'member') ? undefined : GetNetworkPoolResponseMemberFromJSON(json['member']),
	};
}
export function GetNetworkPoolResponseToJSON(value?: GetNetworkPoolResponse | null): any {
	if (value == null) return value;
	return {
		'member': GetNetworkPoolResponseMemberToJSON(value.member),
	};
}
