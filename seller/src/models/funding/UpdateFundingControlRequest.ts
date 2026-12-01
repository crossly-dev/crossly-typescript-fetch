import { exists } from '../../runtime.ts';
import { UpdateFundingControlRequestAllowedUsesItem, UpdateFundingControlRequestAllowedUsesItemFromJSON, UpdateFundingControlRequestAllowedUsesItemToJSON } from './UpdateFundingControlRequestAllowedUsesItem.ts';
export interface UpdateFundingControlRequest {
	allowedUses?: Array<UpdateFundingControlRequestAllowedUsesItem> | null;
	allowedCounterpartyIds?: Array<string>;
	blockedCounterpartyIds?: Array<string>;
	approvalThresholdCents?: number | null;
	twoPersonRule?: boolean;
}
export function UpdateFundingControlRequestFromJSON(json: any): UpdateFundingControlRequest {
	return UpdateFundingControlRequestFromJSONTyped(json, false);
}
export function UpdateFundingControlRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFundingControlRequest {
	if (json == null) return json;
	return {
		'allowedUses': !exists(json, 'allowedUses') ? undefined : (json['allowedUses'] === null ? null : (json['allowedUses'] as Array<any>).map(UpdateFundingControlRequestAllowedUsesItemFromJSON)),
		'allowedCounterpartyIds': json['allowedCounterpartyIds'] ?? undefined,
		'blockedCounterpartyIds': json['blockedCounterpartyIds'] ?? undefined,
		'approvalThresholdCents': json['approvalThresholdCents'] ?? undefined,
		'twoPersonRule': json['twoPersonRule'] ?? undefined,
	};
}
export function UpdateFundingControlRequestToJSON(value?: UpdateFundingControlRequest | null): any {
	if (value == null) return value;
	return {
		'allowedUses': value.allowedUses === undefined ? undefined : (value.allowedUses === null ? null : (value.allowedUses as Array<any>).map(UpdateFundingControlRequestAllowedUsesItemToJSON)),
		'allowedCounterpartyIds': value.allowedCounterpartyIds,
		'blockedCounterpartyIds': value.blockedCounterpartyIds,
		'approvalThresholdCents': value.approvalThresholdCents,
		'twoPersonRule': value.twoPersonRule,
	};
}
