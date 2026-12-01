import { DeleteFundingMemberResponseDataMembers, DeleteFundingMemberResponseDataMembersFromJSON, DeleteFundingMemberResponseDataMembersToJSON } from './DeleteFundingMemberResponseDataMembers.ts';
import { GetFundingControlResponseDataEffectiveUsesItem, GetFundingControlResponseDataEffectiveUsesItemFromJSON, GetFundingControlResponseDataEffectiveUsesItemToJSON } from './GetFundingControlResponseDataEffectiveUsesItem.ts';
import { GetFundingControlResponseDataPolicy, GetFundingControlResponseDataPolicyFromJSON, GetFundingControlResponseDataPolicyToJSON } from './GetFundingControlResponseDataPolicy.ts';
import { GetFundingControlResponseDataPool, GetFundingControlResponseDataPoolFromJSON, GetFundingControlResponseDataPoolToJSON } from './GetFundingControlResponseDataPool.ts';
import { GetFundingControlResponseDataUses, GetFundingControlResponseDataUsesFromJSON, GetFundingControlResponseDataUsesToJSON } from './GetFundingControlResponseDataUses.ts';
export interface GetFundingControlResponseData {
	policy: GetFundingControlResponseDataPolicy;
	members: Array<DeleteFundingMemberResponseDataMembers>;
	effectiveUses: Array<GetFundingControlResponseDataEffectiveUsesItem>;
	uses: Array<GetFundingControlResponseDataUses>;
	pool: GetFundingControlResponseDataPool;
}
export function GetFundingControlResponseDataFromJSON(json: any): GetFundingControlResponseData {
	return GetFundingControlResponseDataFromJSONTyped(json, false);
}
export function GetFundingControlResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingControlResponseData {
	if (json == null) return json;
	return {
		'policy': GetFundingControlResponseDataPolicyFromJSON(json['policy']),
		'members': ((json['members'] as Array<any>).map(DeleteFundingMemberResponseDataMembersFromJSON)),
		'effectiveUses': ((json['effectiveUses'] as Array<any>).map(GetFundingControlResponseDataEffectiveUsesItemFromJSON)),
		'uses': ((json['uses'] as Array<any>).map(GetFundingControlResponseDataUsesFromJSON)),
		'pool': GetFundingControlResponseDataPoolFromJSON(json['pool']),
	};
}
export function GetFundingControlResponseDataToJSON(value?: GetFundingControlResponseData | null): any {
	if (value == null) return value;
	return {
		'policy': GetFundingControlResponseDataPolicyToJSON(value.policy),
		'members': ((value.members as Array<any>).map(DeleteFundingMemberResponseDataMembersToJSON)),
		'effectiveUses': ((value.effectiveUses as Array<any>).map(GetFundingControlResponseDataEffectiveUsesItemToJSON)),
		'uses': ((value.uses as Array<any>).map(GetFundingControlResponseDataUsesToJSON)),
		'pool': GetFundingControlResponseDataPoolToJSON(value.pool),
	};
}
