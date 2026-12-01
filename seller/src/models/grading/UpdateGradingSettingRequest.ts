export interface UpdateGradingSettingRequest {
	defaultGrader?: string | null;
	defaultReturnMode?: UpdateGradingSettingRequestDefaultReturnModeEnum;
	defaultMissMode?: UpdateGradingSettingRequestDefaultMissModeEnum;
	defaultPrescreen?: boolean;
}
export enum UpdateGradingSettingRequestDefaultReturnModeEnum {
	Vault = 'vault',
	Return = 'return'
}/**
*/
export enum UpdateGradingSettingRequestDefaultMissModeEnum {
	Release = 'release',
	RollOver = 'roll_over'
}
export function UpdateGradingSettingRequestFromJSON(json: any): UpdateGradingSettingRequest {
	return UpdateGradingSettingRequestFromJSONTyped(json, false);
}
export function UpdateGradingSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateGradingSettingRequest {
	if (json == null) return json;
	return {
		'defaultGrader': json['defaultGrader'] ?? undefined,
		'defaultReturnMode': json['defaultReturnMode'] ?? undefined,
		'defaultMissMode': json['defaultMissMode'] ?? undefined,
		'defaultPrescreen': json['defaultPrescreen'] ?? undefined,
	};
}
export function UpdateGradingSettingRequestToJSON(value?: UpdateGradingSettingRequest | null): any {
	if (value == null) return value;
	return {
		'defaultGrader': value.defaultGrader,
		'defaultReturnMode': value.defaultReturnMode,
		'defaultMissMode': value.defaultMissMode,
		'defaultPrescreen': value.defaultPrescreen,
	};
}
