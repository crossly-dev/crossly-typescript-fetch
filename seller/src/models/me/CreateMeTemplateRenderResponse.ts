import { CreateMeTemplateRenderResponseMissingTokensItem, CreateMeTemplateRenderResponseMissingTokensItemFromJSON, CreateMeTemplateRenderResponseMissingTokensItemToJSON } from './CreateMeTemplateRenderResponseMissingTokensItem.ts';
import { CreateMeTemplateRenderResponseTokensUsedItem, CreateMeTemplateRenderResponseTokensUsedItemFromJSON, CreateMeTemplateRenderResponseTokensUsedItemToJSON } from './CreateMeTemplateRenderResponseTokensUsedItem.ts';
export interface CreateMeTemplateRenderResponse {
	title: string;
	description: string;
	tokensUsed: Array<CreateMeTemplateRenderResponseTokensUsedItem>;
	missingTokens: Array<CreateMeTemplateRenderResponseMissingTokensItem>;
}
export function CreateMeTemplateRenderResponseFromJSON(json: any): CreateMeTemplateRenderResponse {
	return CreateMeTemplateRenderResponseFromJSONTyped(json, false);
}
export function CreateMeTemplateRenderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateRenderResponse {
	if (json == null) return json;
	return {
		'title': json['title'],
		'description': json['description'],
		'tokensUsed': ((json['tokensUsed'] as Array<any>).map(CreateMeTemplateRenderResponseTokensUsedItemFromJSON)),
		'missingTokens': ((json['missingTokens'] as Array<any>).map(CreateMeTemplateRenderResponseMissingTokensItemFromJSON)),
	};
}
export function CreateMeTemplateRenderResponseToJSON(value?: CreateMeTemplateRenderResponse | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'description': value.description,
		'tokensUsed': ((value.tokensUsed as Array<any>).map(CreateMeTemplateRenderResponseTokensUsedItemToJSON)),
		'missingTokens': ((value.missingTokens as Array<any>).map(CreateMeTemplateRenderResponseMissingTokensItemToJSON)),
	};
}
