import { exists } from '../../runtime.ts';
import { GetFundingControlResponseDataPolicyAllowedUsesItem, GetFundingControlResponseDataPolicyAllowedUsesItemFromJSON, GetFundingControlResponseDataPolicyAllowedUsesItemToJSON } from './GetFundingControlResponseDataPolicyAllowedUsesItem.ts';
export interface GetFundingControlResponseDataPolicy {
	allowedUses?: Array<GetFundingControlResponseDataPolicyAllowedUsesItem> | null;
	allowedCounterpartyIds: Array<string>;
	blockedCounterpartyIds: Array<string>;
	approvalThresholdCents?: number | null;
	twoPersonRule: boolean;
	updatedAt?: string | null;
}
export function GetFundingControlResponseDataPolicyFromJSON(json: any): GetFundingControlResponseDataPolicy {
	return GetFundingControlResponseDataPolicyFromJSONTyped(json, false);
}
export function GetFundingControlResponseDataPolicyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingControlResponseDataPolicy {
	if (json == null) return json;
	return {
		'allowedUses': !exists(json, 'allowedUses') ? undefined : (json['allowedUses'] === null ? null : (json['allowedUses'] as Array<any>).map(GetFundingControlResponseDataPolicyAllowedUsesItemFromJSON)),
		'allowedCounterpartyIds': json['allowedCounterpartyIds'],
		'blockedCounterpartyIds': json['blockedCounterpartyIds'],
		'approvalThresholdCents': json['approvalThresholdCents'] ?? undefined,
		'twoPersonRule': json['twoPersonRule'],
		'updatedAt': json['updatedAt'] ?? undefined,
	};
}
export function GetFundingControlResponseDataPolicyToJSON(value?: GetFundingControlResponseDataPolicy | null): any {
	if (value == null) return value;
	return {
		'allowedUses': value.allowedUses === undefined ? undefined : (value.allowedUses === null ? null : (value.allowedUses as Array<any>).map(GetFundingControlResponseDataPolicyAllowedUsesItemToJSON)),
		'allowedCounterpartyIds': value.allowedCounterpartyIds,
		'blockedCounterpartyIds': value.blockedCounterpartyIds,
		'approvalThresholdCents': value.approvalThresholdCents,
		'twoPersonRule': value.twoPersonRule,
		'updatedAt': value.updatedAt,
	};
}
