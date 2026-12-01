export interface GetEmailEventResponseDataOutcomeRef {
	type: string;
	id: string;
}
export function GetEmailEventResponseDataOutcomeRefFromJSON(json: any): GetEmailEventResponseDataOutcomeRef {
	return GetEmailEventResponseDataOutcomeRefFromJSONTyped(json, false);
}
export function GetEmailEventResponseDataOutcomeRefFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEmailEventResponseDataOutcomeRef {
	if (json == null) return json;
	return {
		'type': json['type'],
		'id': json['id'],
	};
}
export function GetEmailEventResponseDataOutcomeRefToJSON(value?: GetEmailEventResponseDataOutcomeRef | null): any {
	if (value == null) return value;
	return {
		'type': value.type,
		'id': value.id,
	};
}
