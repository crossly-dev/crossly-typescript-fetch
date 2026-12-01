export interface GetTcgCreatorGameCollectionResponse {
	data: { [key: string]: number; };
}
export function GetTcgCreatorGameCollectionResponseFromJSON(json: any): GetTcgCreatorGameCollectionResponse {
	return GetTcgCreatorGameCollectionResponseFromJSONTyped(json, false);
}
export function GetTcgCreatorGameCollectionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGameCollectionResponse {
	if (json == null) return json;
	return {
		'data': json['data'],
	};
}
export function GetTcgCreatorGameCollectionResponseToJSON(value?: GetTcgCreatorGameCollectionResponse | null): any {
	if (value == null) return value;
	return {
		'data': value.data,
	};
}
