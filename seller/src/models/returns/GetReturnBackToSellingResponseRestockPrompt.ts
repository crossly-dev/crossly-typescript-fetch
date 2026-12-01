/** A pending restock prompt for the listing: the marketplaces one click republishes it on. */
export interface GetReturnBackToSellingResponseRestockPrompt {
	id: string;
	platforms: Array<string>;
}
export function GetReturnBackToSellingResponseRestockPromptFromJSON(json: any): GetReturnBackToSellingResponseRestockPrompt {
	return GetReturnBackToSellingResponseRestockPromptFromJSONTyped(json, false);
}
export function GetReturnBackToSellingResponseRestockPromptFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetReturnBackToSellingResponseRestockPrompt {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platforms': json['platforms'],
	};
}
export function GetReturnBackToSellingResponseRestockPromptToJSON(value?: GetReturnBackToSellingResponseRestockPrompt | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platforms': value.platforms,
	};
}
