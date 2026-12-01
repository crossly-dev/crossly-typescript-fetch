import { CreateWorldInteractiveDesignPreviewResponseData, CreateWorldInteractiveDesignPreviewResponseDataFromJSON, CreateWorldInteractiveDesignPreviewResponseDataToJSON } from './CreateWorldInteractiveDesignPreviewResponseData.ts';
export interface CreateWorldInteractiveDesignPreviewResponse {
	data: CreateWorldInteractiveDesignPreviewResponseData;
}
export function CreateWorldInteractiveDesignPreviewResponseFromJSON(json: any): CreateWorldInteractiveDesignPreviewResponse {
	return CreateWorldInteractiveDesignPreviewResponseFromJSONTyped(json, false);
}
export function CreateWorldInteractiveDesignPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignPreviewResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldInteractiveDesignPreviewResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldInteractiveDesignPreviewResponseToJSON(value?: CreateWorldInteractiveDesignPreviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldInteractiveDesignPreviewResponseDataToJSON(value.data),
	};
}
