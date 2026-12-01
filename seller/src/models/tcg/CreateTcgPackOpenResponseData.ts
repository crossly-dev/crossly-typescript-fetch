export interface CreateTcgPackOpenResponseData {
	cards: Array<string>;
}
export function CreateTcgPackOpenResponseDataFromJSON(json: any): CreateTcgPackOpenResponseData {
	return CreateTcgPackOpenResponseDataFromJSONTyped(json, false);
}
export function CreateTcgPackOpenResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgPackOpenResponseData {
	if (json == null) return json;
	return {
		'cards': json['cards'],
	};
}
export function CreateTcgPackOpenResponseDataToJSON(value?: CreateTcgPackOpenResponseData | null): any {
	if (value == null) return value;
	return {
		'cards': value.cards,
	};
}
