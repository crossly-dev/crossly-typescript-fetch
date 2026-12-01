import { DeleteWorldInteractiveDesignResponseData, DeleteWorldInteractiveDesignResponseDataFromJSON, DeleteWorldInteractiveDesignResponseDataToJSON } from './DeleteWorldInteractiveDesignResponseData.ts';
export interface DeleteWorldInteractiveDesignResponse {
	data: DeleteWorldInteractiveDesignResponseData;
}
export function DeleteWorldInteractiveDesignResponseFromJSON(json: any): DeleteWorldInteractiveDesignResponse {
	return DeleteWorldInteractiveDesignResponseFromJSONTyped(json, false);
}
export function DeleteWorldInteractiveDesignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldInteractiveDesignResponse {
	if (json == null) return json;
	return {
		'data': DeleteWorldInteractiveDesignResponseDataFromJSON(json['data']),
	};
}
export function DeleteWorldInteractiveDesignResponseToJSON(value?: DeleteWorldInteractiveDesignResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWorldInteractiveDesignResponseDataToJSON(value.data),
	};
}
