import { CreateWorldInteractiveDesignSubmitResponseData, CreateWorldInteractiveDesignSubmitResponseDataFromJSON, CreateWorldInteractiveDesignSubmitResponseDataToJSON } from './CreateWorldInteractiveDesignSubmitResponseData.ts';
export interface CreateWorldInteractiveDesignSubmitResponse {
	data: CreateWorldInteractiveDesignSubmitResponseData;
}
export function CreateWorldInteractiveDesignSubmitResponseFromJSON(json: any): CreateWorldInteractiveDesignSubmitResponse {
	return CreateWorldInteractiveDesignSubmitResponseFromJSONTyped(json, false);
}
export function CreateWorldInteractiveDesignSubmitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldInteractiveDesignSubmitResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldInteractiveDesignSubmitResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldInteractiveDesignSubmitResponseToJSON(value?: CreateWorldInteractiveDesignSubmitResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldInteractiveDesignSubmitResponseDataToJSON(value.data),
	};
}
