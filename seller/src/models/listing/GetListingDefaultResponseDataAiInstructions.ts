export interface GetListingDefaultResponseDataAiInstructions {
	title: string;
	description: string;
	condition: string;
}
export function GetListingDefaultResponseDataAiInstructionsFromJSON(json: any): GetListingDefaultResponseDataAiInstructions {
	return GetListingDefaultResponseDataAiInstructionsFromJSONTyped(json, false);
}
export function GetListingDefaultResponseDataAiInstructionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingDefaultResponseDataAiInstructions {
	if (json == null) return json;
	return {
		'title': json['title'],
		'description': json['description'],
		'condition': json['condition'],
	};
}
export function GetListingDefaultResponseDataAiInstructionsToJSON(value?: GetListingDefaultResponseDataAiInstructions | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
		'condition': value.condition,
	};
}
