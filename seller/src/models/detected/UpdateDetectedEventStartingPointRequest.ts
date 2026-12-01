export interface UpdateDetectedEventStartingPointRequest {
	/** hands_on (ask about anything uncertain), balanced (recommended), hands_off (act wherever safe). */
	startingPoint: UpdateDetectedEventStartingPointRequestStartingPointEnum;
}
export enum UpdateDetectedEventStartingPointRequestStartingPointEnum {
	HandsOn = 'hands_on',
	Balanced = 'balanced',
	HandsOff = 'hands_off'
}
export function UpdateDetectedEventStartingPointRequestFromJSON(json: any): UpdateDetectedEventStartingPointRequest {
	return UpdateDetectedEventStartingPointRequestFromJSONTyped(json, false);
}
export function UpdateDetectedEventStartingPointRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDetectedEventStartingPointRequest {
	if (json == null) return json;
	return {
		'startingPoint': json['startingPoint'],
	};
}
export function UpdateDetectedEventStartingPointRequestToJSON(value?: UpdateDetectedEventStartingPointRequest | null): any {
	if (value == null) return value;
	return {
		'startingPoint': value.startingPoint,
	};
}
