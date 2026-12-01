import { DeleteDropResponse, DeleteDropResponseFromJSON, DeleteDropResponseToJSON } from '../drop/DeleteDropResponse.ts';
export interface DeleteWorldJobShiftResponse {
	data: DeleteDropResponse;
}
export function DeleteWorldJobShiftResponseFromJSON(json: any): DeleteWorldJobShiftResponse {
	return DeleteWorldJobShiftResponseFromJSONTyped(json, false);
}
export function DeleteWorldJobShiftResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldJobShiftResponse {
	if (json == null) return json;
	return {
		'data': DeleteDropResponseFromJSON(json['data']),
	};
}
export function DeleteWorldJobShiftResponseToJSON(value?: DeleteWorldJobShiftResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteDropResponseToJSON(value.data),
	};
}
