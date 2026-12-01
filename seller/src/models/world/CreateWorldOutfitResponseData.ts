import { CreateWorldOutfitResponseDataPreset, CreateWorldOutfitResponseDataPresetFromJSON, CreateWorldOutfitResponseDataPresetToJSON } from './CreateWorldOutfitResponseDataPreset.ts';
export interface CreateWorldOutfitResponseData {
	preset: CreateWorldOutfitResponseDataPreset;
	/** Worn things that could not be traced to something you own (and so were not saved). */
	skipped: Array<string>;
}
export function CreateWorldOutfitResponseDataFromJSON(json: any): CreateWorldOutfitResponseData {
	return CreateWorldOutfitResponseDataFromJSONTyped(json, false);
}
export function CreateWorldOutfitResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldOutfitResponseData {
	if (json == null) return json;
	return {
		'preset': CreateWorldOutfitResponseDataPresetFromJSON(json['preset']),
		'skipped': json['skipped'],
	};
}
export function CreateWorldOutfitResponseDataToJSON(value?: CreateWorldOutfitResponseData | null): any {
	if (value == null) return value;
	return {
		'preset': CreateWorldOutfitResponseDataPresetToJSON(value.preset),
		'skipped': value.skipped,
	};
}
