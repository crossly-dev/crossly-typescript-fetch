import { exists } from '../../runtime.ts';
import { CreateWorkflowExpressionPreviewResponseDataOneOf1Error, CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorFromJSON, CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorToJSON } from './CreateWorkflowExpressionPreviewResponseDataOneOf1Error.ts';
export interface CreateWorkflowExpressionPreviewResponseData {
	ok: boolean;
	type?: string;
	error?: CreateWorkflowExpressionPreviewResponseDataOneOf1Error;
}
export function CreateWorkflowExpressionPreviewResponseDataFromJSON(json: any): CreateWorkflowExpressionPreviewResponseData {
	return CreateWorkflowExpressionPreviewResponseDataFromJSONTyped(json, false);
}
export function CreateWorkflowExpressionPreviewResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowExpressionPreviewResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'type': json['type'] ?? undefined,
		'error': !exists(json, 'error') ? undefined : CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorFromJSON(json['error']),
	};
}
export function CreateWorkflowExpressionPreviewResponseDataToJSON(value?: CreateWorkflowExpressionPreviewResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'type': value.type,
		'error': CreateWorkflowExpressionPreviewResponseDataOneOf1ErrorToJSON(value.error),
	};
}
