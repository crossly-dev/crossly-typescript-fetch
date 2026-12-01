import { CreateWorkflowExpressionPreviewResponseData, CreateWorkflowExpressionPreviewResponseDataFromJSON, CreateWorkflowExpressionPreviewResponseDataToJSON } from './CreateWorkflowExpressionPreviewResponseData.ts';
export interface CreateWorkflowExpressionPreviewResponse {
	data: CreateWorkflowExpressionPreviewResponseData;
}
export function CreateWorkflowExpressionPreviewResponseFromJSON(json: any): CreateWorkflowExpressionPreviewResponse {
	return CreateWorkflowExpressionPreviewResponseFromJSONTyped(json, false);
}
export function CreateWorkflowExpressionPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowExpressionPreviewResponse {
	if (json == null) return json;
	return {
		'data': CreateWorkflowExpressionPreviewResponseDataFromJSON(json['data']),
	};
}
export function CreateWorkflowExpressionPreviewResponseToJSON(value?: CreateWorkflowExpressionPreviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorkflowExpressionPreviewResponseDataToJSON(value.data),
	};
}
