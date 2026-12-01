import { CreateListingWordCheckResponseData, CreateListingWordCheckResponseDataFromJSON, CreateListingWordCheckResponseDataToJSON } from './CreateListingWordCheckResponseData.ts';
export interface CreateListingWordCheckResponse {
	data: CreateListingWordCheckResponseData;
}
export function CreateListingWordCheckResponseFromJSON(json: any): CreateListingWordCheckResponse {
	return CreateListingWordCheckResponseFromJSONTyped(json, false);
}
export function CreateListingWordCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingWordCheckResponse {
	if (json == null) return json;
	return {
		'data': CreateListingWordCheckResponseDataFromJSON(json['data']),
	};
}
export function CreateListingWordCheckResponseToJSON(value?: CreateListingWordCheckResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateListingWordCheckResponseDataToJSON(value.data),
	};
}
