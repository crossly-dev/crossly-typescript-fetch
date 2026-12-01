import { UpdateWorldInteractiveDesignDraftResponseData, UpdateWorldInteractiveDesignDraftResponseDataFromJSON, UpdateWorldInteractiveDesignDraftResponseDataToJSON } from './UpdateWorldInteractiveDesignDraftResponseData.ts';
export interface UpdateWorldInteractiveDesignDraftResponse {
	data: UpdateWorldInteractiveDesignDraftResponseData;
}
export function UpdateWorldInteractiveDesignDraftResponseFromJSON(json: any): UpdateWorldInteractiveDesignDraftResponse {
	return UpdateWorldInteractiveDesignDraftResponseFromJSONTyped(json, false);
}
export function UpdateWorldInteractiveDesignDraftResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldInteractiveDesignDraftResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldInteractiveDesignDraftResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldInteractiveDesignDraftResponseToJSON(value?: UpdateWorldInteractiveDesignDraftResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldInteractiveDesignDraftResponseDataToJSON(value.data),
	};
}
