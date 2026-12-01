export interface UpdateCosmPegResponseData {
	id: string;
	enabled: boolean;
	targetCents: number;
	currentBaseUnits: string;
	lastReason?: string | null;
}
export function UpdateCosmPegResponseDataFromJSON(json: any): UpdateCosmPegResponseData {
	return UpdateCosmPegResponseDataFromJSONTyped(json, false);
}
export function UpdateCosmPegResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateCosmPegResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'enabled': json['enabled'],
		'targetCents': json['targetCents'],
		'currentBaseUnits': json['currentBaseUnits'],
		'lastReason': json['lastReason'] ?? undefined,
	};
}
export function UpdateCosmPegResponseDataToJSON(value?: UpdateCosmPegResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'enabled': value.enabled,
		'targetCents': value.targetCents,
		'currentBaseUnits': value.currentBaseUnits,
		'lastReason': value.lastReason,
	};
}
