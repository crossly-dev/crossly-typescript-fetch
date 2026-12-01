/** The stored row for this preset + account, if any. */
export interface GetPolicyPresetResponseApplicationsRow {
	id?: string | null;
	/** Null = the account's fallback for every preset of `kind` without a row. */
	presetId?: string | null;
	kind: GetPolicyPresetResponseApplicationsRowKindEnum;
	platform: string;
	/** A cookie-track account slot (or the slot an API listing publishes under); null with no connectionId = every account. */
	accountSlot?: number | null;
	/** An API-track account (platform_connections.id). */
	connectionId?: string | null;
	mode: GetPolicyPresetResponseApplicationsRowModeEnum;
	isDefault: boolean;
	marketplacePolicyId?: string | null;
	marketplacePolicyName?: string | null;
}
export enum GetPolicyPresetResponseApplicationsRowKindEnum {
	Shipping = 'shipping',
	Pricing = 'pricing',
	Return = 'return',
	Payment = 'payment'
}/**
*/
export enum GetPolicyPresetResponseApplicationsRowModeEnum {
	Push = 'push',
	Off = 'off',
	Marketplace = 'marketplace'
}
export function GetPolicyPresetResponseApplicationsRowFromJSON(json: any): GetPolicyPresetResponseApplicationsRow {
	return GetPolicyPresetResponseApplicationsRowFromJSONTyped(json, false);
}
export function GetPolicyPresetResponseApplicationsRowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPolicyPresetResponseApplicationsRow {
	if (json == null) return json;
	return {
		'id': json['id'] ?? undefined,
		'presetId': json['presetId'] ?? undefined,
		'kind': json['kind'],
		'platform': json['platform'],
		'accountSlot': json['accountSlot'] ?? undefined,
		'connectionId': json['connectionId'] ?? undefined,
		'mode': json['mode'],
		'isDefault': json['isDefault'],
		'marketplacePolicyId': json['marketplacePolicyId'] ?? undefined,
		'marketplacePolicyName': json['marketplacePolicyName'] ?? undefined,
	};
}
export function GetPolicyPresetResponseApplicationsRowToJSON(value?: GetPolicyPresetResponseApplicationsRow | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'presetId': value.presetId,
		'kind': value.kind,
		'platform': value.platform,
		'accountSlot': value.accountSlot,
		'connectionId': value.connectionId,
		'mode': value.mode,
		'isDefault': value.isDefault,
		'marketplacePolicyId': value.marketplacePolicyId,
		'marketplacePolicyName': value.marketplacePolicyName,
	};
}
