import { CreateStorefrontSiteSuggestResponseDataSectionsItem, CreateStorefrontSiteSuggestResponseDataSectionsItemFromJSON, CreateStorefrontSiteSuggestResponseDataSectionsItemToJSON } from './CreateStorefrontSiteSuggestResponseDataSectionsItem.ts';
export interface CreateStorefrontSiteSuggestResponseData {
	sections: Array<CreateStorefrontSiteSuggestResponseDataSectionsItem>;
}
export function CreateStorefrontSiteSuggestResponseDataFromJSON(json: any): CreateStorefrontSiteSuggestResponseData {
	return CreateStorefrontSiteSuggestResponseDataFromJSONTyped(json, false);
}
export function CreateStorefrontSiteSuggestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSiteSuggestResponseData {
	if (json == null) return json;
	return {
		'sections': ((json['sections'] as Array<any>).map(CreateStorefrontSiteSuggestResponseDataSectionsItemFromJSON)),
	};
}
export function CreateStorefrontSiteSuggestResponseDataToJSON(value?: CreateStorefrontSiteSuggestResponseData | null): any {
	if (value == null) return value;
	return {
		'sections': ((value.sections as Array<any>).map(CreateStorefrontSiteSuggestResponseDataSectionsItemToJSON)),
	};
}
