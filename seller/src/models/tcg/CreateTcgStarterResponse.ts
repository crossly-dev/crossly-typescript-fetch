import { DeckIdRequest, DeckIdRequestFromJSON, DeckIdRequestToJSON } from '../common/DeckIdRequest.ts';
export interface CreateTcgStarterResponse {
	data: DeckIdRequest;
}
export function CreateTcgStarterResponseFromJSON(json: any): CreateTcgStarterResponse {
	return CreateTcgStarterResponseFromJSONTyped(json, false);
}
export function CreateTcgStarterResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgStarterResponse {
	if (json == null) return json;
	return {
		'data': DeckIdRequestFromJSON(json['data']),
	};
}
export function CreateTcgStarterResponseToJSON(value?: CreateTcgStarterResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeckIdRequestToJSON(value.data),
	};
}
