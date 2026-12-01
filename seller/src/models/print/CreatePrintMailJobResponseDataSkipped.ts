export interface CreatePrintMailJobResponseDataSkipped {
	handle: string;
	reason: string;
}
export function CreatePrintMailJobResponseDataSkippedFromJSON(json: any): CreatePrintMailJobResponseDataSkipped {
	return CreatePrintMailJobResponseDataSkippedFromJSONTyped(json, false);
}
export function CreatePrintMailJobResponseDataSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailJobResponseDataSkipped {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'reason': json['reason'],
	};
}
export function CreatePrintMailJobResponseDataSkippedToJSON(value?: CreatePrintMailJobResponseDataSkipped | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'reason': value.reason,
	};
}
