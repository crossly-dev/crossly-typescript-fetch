import { CreatorCardSetResponseData, CreatorCardSetResponseDataFromJSON, CreatorCardSetResponseDataToJSON } from './CreatorCardSetResponseData.ts';
export interface CreatorCardSetResponse {
	data: CreatorCardSetResponseData;
}
export function CreatorCardSetResponseFromJSON(json: any): CreatorCardSetResponse {
	return CreatorCardSetResponseFromJSONTyped(json, false);
}
export function CreatorCardSetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorCardSetResponse {
	if (json == null) return json;
	return {
		'data': CreatorCardSetResponseDataFromJSON(json['data']),
	};
}
export function CreatorCardSetResponseToJSON(value?: CreatorCardSetResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreatorCardSetResponseDataToJSON(value.data),
	};
}
