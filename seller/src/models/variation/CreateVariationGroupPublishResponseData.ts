import { CreateVariationGroupPublishResponseDataOutcomes, CreateVariationGroupPublishResponseDataOutcomesFromJSON, CreateVariationGroupPublishResponseDataOutcomesToJSON } from './CreateVariationGroupPublishResponseDataOutcomes.ts';
export interface CreateVariationGroupPublishResponseData {
	outcomes: Array<CreateVariationGroupPublishResponseDataOutcomes>;
	published: number;
}
export function CreateVariationGroupPublishResponseDataFromJSON(json: any): CreateVariationGroupPublishResponseData {
	return CreateVariationGroupPublishResponseDataFromJSONTyped(json, false);
}
export function CreateVariationGroupPublishResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupPublishResponseData {
	if (json == null) return json;
	return {
		'outcomes': ((json['outcomes'] as Array<any>).map(CreateVariationGroupPublishResponseDataOutcomesFromJSON)),
		'published': json['published'],
	};
}
export function CreateVariationGroupPublishResponseDataToJSON(value?: CreateVariationGroupPublishResponseData | null): any {
	if (value == null) return value;
	return {
		'outcomes': ((value.outcomes as Array<any>).map(CreateVariationGroupPublishResponseDataOutcomesToJSON)),
		'published': value.published,
	};
}
