export interface CreateWorkflowExpressionPreviewResponseDataOneOf1Error {
	message: string;
	source?: string | null;
	position?: number | null;
}
export function CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorFromJSON(json: any): CreateWorkflowExpressionPreviewResponseDataOneOf1Error {
	return CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorFromJSONTyped(json, false);
}
export function CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowExpressionPreviewResponseDataOneOf1Error {
	if (json == null) return json;
	return {
		'message': json['message'],
		'source': json['source'] ?? undefined,
		'position': json['position'] ?? undefined,
	};
}
export function CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorToJSON(value?: CreateWorkflowExpressionPreviewResponseDataOneOf1Error | null): any {
	if (value == null) return value;
	return {
		'message': value.message,
		'source': value.source,
		'position': value.position,
	};
}
