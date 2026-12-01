export interface DeveloperAppVerificationResponseDataTxtRecord {
	name: Array<string>;
	value: string;
}
export function DeveloperAppVerificationResponseDataTxtRecordFromJSON(json: any): DeveloperAppVerificationResponseDataTxtRecord {
	return DeveloperAppVerificationResponseDataTxtRecordFromJSONTyped(json, false);
}
export function DeveloperAppVerificationResponseDataTxtRecordFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeveloperAppVerificationResponseDataTxtRecord {
	if (json == null) return json;
	return {
		'name': json['name'],
		'value': json['value'],
	};
}
export function DeveloperAppVerificationResponseDataTxtRecordToJSON(value?: DeveloperAppVerificationResponseDataTxtRecord | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'value': value.value,
	};
}
