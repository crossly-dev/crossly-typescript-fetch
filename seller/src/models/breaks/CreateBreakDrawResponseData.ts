export interface CreateBreakDrawResponseData {
	assigned: number;
}
export function CreateBreakDrawResponseDataFromJSON(json: any): CreateBreakDrawResponseData {
	return CreateBreakDrawResponseDataFromJSONTyped(json, false);
}
export function CreateBreakDrawResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBreakDrawResponseData {
	if (json == null) return json;
	return {
		'assigned': json['assigned'],
	};
}
export function CreateBreakDrawResponseDataToJSON(value?: CreateBreakDrawResponseData | null): any {
	if (value == null) return value;
	return {
		'assigned': value.assigned,
	};
}
