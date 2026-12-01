import { CreateToolboxAssetUseResponseDataCredits, CreateToolboxAssetUseResponseDataCreditsFromJSON, CreateToolboxAssetUseResponseDataCreditsToJSON } from '../toolbox/CreateToolboxAssetUseResponseDataCredits.ts';
export interface CreateWorldExperiencePlaceStudioInsertAssetResponseData {
	version: number;
	credits: Array<CreateToolboxAssetUseResponseDataCredits>;
	seq?: number | null;
	paths: Array<string>;
}
export function CreateWorldExperiencePlaceStudioInsertAssetResponseDataFromJSON(json: any): CreateWorldExperiencePlaceStudioInsertAssetResponseData {
	return CreateWorldExperiencePlaceStudioInsertAssetResponseDataFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceStudioInsertAssetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceStudioInsertAssetResponseData {
	if (json == null) return json;
	return {
		'version': json['version'],
		'credits': ((json['credits'] as Array<any>).map(CreateToolboxAssetUseResponseDataCreditsFromJSON)),
		'seq': json['seq'] ?? undefined,
		'paths': json['paths'],
	};
}
export function CreateWorldExperiencePlaceStudioInsertAssetResponseDataToJSON(value?: CreateWorldExperiencePlaceStudioInsertAssetResponseData | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'credits': ((value.credits as Array<any>).map(CreateToolboxAssetUseResponseDataCreditsToJSON)),
		'seq': value.seq,
		'paths': value.paths,
	};
}
