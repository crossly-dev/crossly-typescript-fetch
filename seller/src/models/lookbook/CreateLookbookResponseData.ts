import { exists } from '../../runtime.ts';
import { CreateLookbookResponseDataBrand, CreateLookbookResponseDataBrandFromJSON, CreateLookbookResponseDataBrandToJSON } from './CreateLookbookResponseDataBrand.ts';
import { CreateLookbookResponseDataDesign, CreateLookbookResponseDataDesignFromJSON, CreateLookbookResponseDataDesignToJSON } from './CreateLookbookResponseDataDesign.ts';
import { CreateLookbookResponseDataLookbook, CreateLookbookResponseDataLookbookFromJSON, CreateLookbookResponseDataLookbookToJSON } from './CreateLookbookResponseDataLookbook.ts';
export interface CreateLookbookResponseData {
	lookbook: CreateLookbookResponseDataLookbook;
	version: number;
	latestVersion: number;
	design?: CreateLookbookResponseDataDesign | null;
	listings: { [key: string]: any; };
	brand: CreateLookbookResponseDataBrand;
	renders: { [key: string]: any; };
}
export function CreateLookbookResponseDataFromJSON(json: any): CreateLookbookResponseData {
	return CreateLookbookResponseDataFromJSONTyped(json, false);
}
export function CreateLookbookResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookResponseData {
	if (json == null) return json;
	return {
		'lookbook': CreateLookbookResponseDataLookbookFromJSON(json['lookbook']),
		'version': json['version'],
		'latestVersion': json['latestVersion'],
		'design': !exists(json, 'design') ? undefined : CreateLookbookResponseDataDesignFromJSON(json['design']),
		'listings': json['listings'],
		'brand': CreateLookbookResponseDataBrandFromJSON(json['brand']),
		'renders': json['renders'],
	};
}
export function CreateLookbookResponseDataToJSON(value?: CreateLookbookResponseData | null): any {
	if (value == null) return value;
	return {
		'lookbook': CreateLookbookResponseDataLookbookToJSON(value.lookbook),
		'version': value.version,
		'latestVersion': value.latestVersion,
		'design': CreateLookbookResponseDataDesignToJSON(value.design),
		'listings': value.listings,
		'brand': CreateLookbookResponseDataBrandToJSON(value.brand),
		'renders': value.renders,
	};
}
