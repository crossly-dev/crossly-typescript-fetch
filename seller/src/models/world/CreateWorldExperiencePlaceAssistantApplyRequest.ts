export interface CreateWorldExperiencePlaceAssistantApplyRequest {
	changes: Array<any>;
	batch?: string;
}
export function CreateWorldExperiencePlaceAssistantApplyRequestFromJSON(json: any): CreateWorldExperiencePlaceAssistantApplyRequest {
	return CreateWorldExperiencePlaceAssistantApplyRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceAssistantApplyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantApplyRequest {
	if (json == null) return json;
	return {
		'changes': json['changes'],
		'batch': json['batch'] ?? undefined,
	};
}
export function CreateWorldExperiencePlaceAssistantApplyRequestToJSON(value?: CreateWorldExperiencePlaceAssistantApplyRequest | null): any {
	if (value == null) return value;
	return {
		'changes': value.changes,
		'batch': value.batch,
	};
}
