import { CreateWorldDecorDesignSubmitResponseData, CreateWorldDecorDesignSubmitResponseDataFromJSON, CreateWorldDecorDesignSubmitResponseDataToJSON } from './CreateWorldDecorDesignSubmitResponseData.ts';
export interface CreateWorldDecorDesignSubmitResponse {
	data: CreateWorldDecorDesignSubmitResponseData;
}
export function CreateWorldDecorDesignSubmitResponseFromJSON(json: any): CreateWorldDecorDesignSubmitResponse {
	return CreateWorldDecorDesignSubmitResponseFromJSONTyped(json, false);
}
export function CreateWorldDecorDesignSubmitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldDecorDesignSubmitResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldDecorDesignSubmitResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldDecorDesignSubmitResponseToJSON(value?: CreateWorldDecorDesignSubmitResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldDecorDesignSubmitResponseDataToJSON(value.data),
	};
}
