import { CreateDesignToolImportResponseData, CreateDesignToolImportResponseDataFromJSON, CreateDesignToolImportResponseDataToJSON } from './CreateDesignToolImportResponseData.ts';
export interface CreateDesignToolImportResponse {
	data: CreateDesignToolImportResponseData;
}
export function CreateDesignToolImportResponseFromJSON(json: any): CreateDesignToolImportResponse {
	return CreateDesignToolImportResponseFromJSONTyped(json, false);
}
export function CreateDesignToolImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDesignToolImportResponse {
	if (json == null) return json;
	return {
		'data': CreateDesignToolImportResponseDataFromJSON(json['data']),
	};
}
export function CreateDesignToolImportResponseToJSON(value?: CreateDesignToolImportResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateDesignToolImportResponseDataToJSON(value.data),
	};
}
