export interface CreateWorldExperiencePlaceCollabOpRequest {
	ops: Array<any>;
	batch?: string;
	baseSeq?: number;
}
export function CreateWorldExperiencePlaceCollabOpRequestFromJSON(json: any): CreateWorldExperiencePlaceCollabOpRequest {
	return CreateWorldExperiencePlaceCollabOpRequestFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceCollabOpRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceCollabOpRequest {
	if (json == null) return json;
	return {
		'ops': json['ops'],
		'batch': json['batch'] ?? undefined,
		'baseSeq': json['baseSeq'] ?? undefined,
	};
}
export function CreateWorldExperiencePlaceCollabOpRequestToJSON(value?: CreateWorldExperiencePlaceCollabOpRequest | null): any {
	if (value == null) return value;
	return {
		'ops': value.ops,
		'batch': value.batch,
		'baseSeq': value.baseSeq,
	};
}
