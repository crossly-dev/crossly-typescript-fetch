export interface GetWorldExperienceModerationResponseDataTrustedLane {
	trusted: boolean;
	missing: Array<string>;
}
export function GetWorldExperienceModerationResponseDataTrustedLaneFromJSON(json: any): GetWorldExperienceModerationResponseDataTrustedLane {
	return GetWorldExperienceModerationResponseDataTrustedLaneFromJSONTyped(json, false);
}
export function GetWorldExperienceModerationResponseDataTrustedLaneFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceModerationResponseDataTrustedLane {
	if (json == null) return json;
	return {
		'trusted': json['trusted'],
		'missing': json['missing'],
	};
}
export function GetWorldExperienceModerationResponseDataTrustedLaneToJSON(value?: GetWorldExperienceModerationResponseDataTrustedLane | null): any {
	if (value == null) return value;
	return {
		'trusted': value.trusted,
		'missing': value.missing,
	};
}
