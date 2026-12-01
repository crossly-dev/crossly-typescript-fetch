export interface GetCbxTreasuryResponseData {
	takenAt: Date;
	coverageBps: number;
	ok: boolean;
	reserveBaseUnits: string;
	outstandingBaseUnits: string;
	inFlightClaimBaseUnits: string;
	notes?: string | null;
}
export function GetCbxTreasuryResponseDataFromJSON(json: any): GetCbxTreasuryResponseData {
	return GetCbxTreasuryResponseDataFromJSONTyped(json, false);
}
export function GetCbxTreasuryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxTreasuryResponseData {
	if (json == null) return json;
	return {
		'takenAt': (new Date(json['takenAt'])),
		'coverageBps': json['coverageBps'],
		'ok': json['ok'],
		'reserveBaseUnits': json['reserveBaseUnits'],
		'outstandingBaseUnits': json['outstandingBaseUnits'],
		'inFlightClaimBaseUnits': json['inFlightClaimBaseUnits'],
		'notes': json['notes'] ?? undefined,
	};
}
export function GetCbxTreasuryResponseDataToJSON(value?: GetCbxTreasuryResponseData | null): any {
	if (value == null) return value;
	return {
		'takenAt': (value.takenAt.toISOString()),
		'coverageBps': value.coverageBps,
		'ok': value.ok,
		'reserveBaseUnits': value.reserveBaseUnits,
		'outstandingBaseUnits': value.outstandingBaseUnits,
		'inFlightClaimBaseUnits': value.inFlightClaimBaseUnits,
		'notes': value.notes,
	};
}
