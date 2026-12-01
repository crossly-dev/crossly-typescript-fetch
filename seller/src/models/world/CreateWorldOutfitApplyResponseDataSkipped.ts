export interface CreateWorldOutfitApplyResponseDataSkipped {
	label: string;
	reason: string;
}
export function CreateWorldOutfitApplyResponseDataSkippedFromJSON(json: any): CreateWorldOutfitApplyResponseDataSkipped {
	return CreateWorldOutfitApplyResponseDataSkippedFromJSONTyped(json, false);
}
export function CreateWorldOutfitApplyResponseDataSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldOutfitApplyResponseDataSkipped {
	if (json == null) return json;
	return {
		'label': json['label'],
		'reason': json['reason'],
	};
}
export function CreateWorldOutfitApplyResponseDataSkippedToJSON(value?: CreateWorldOutfitApplyResponseDataSkipped | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'reason': value.reason,
	};
}
