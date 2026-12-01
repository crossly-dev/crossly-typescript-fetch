import { exists } from '../../runtime.ts';
import { CreateLookbookResponseDataBrand, CreateLookbookResponseDataBrandFromJSON, CreateLookbookResponseDataBrandToJSON } from './CreateLookbookResponseDataBrand.ts';
import { CreateLookbookResponseDataLookbook, CreateLookbookResponseDataLookbookFromJSON, CreateLookbookResponseDataLookbookToJSON } from './CreateLookbookResponseDataLookbook.ts';
import { GetLookbookDesignResponseDataDesign, GetLookbookDesignResponseDataDesignFromJSON, GetLookbookDesignResponseDataDesignToJSON } from './GetLookbookDesignResponseDataDesign.ts';
export interface GetLookbookDesignResponseData {
	lookbook: CreateLookbookResponseDataLookbook;
	version: number;
	latestVersion: number;
	design?: GetLookbookDesignResponseDataDesign | null;
	listings: { [key: string]: any; };
	brand: CreateLookbookResponseDataBrand;
	renders: { [key: string]: any; };
}
export function GetLookbookDesignResponseDataFromJSON(json: any): GetLookbookDesignResponseData {
	return GetLookbookDesignResponseDataFromJSONTyped(json, false);
}
export function GetLookbookDesignResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLookbookDesignResponseData {
	if (json == null) return json;
	return {
		'lookbook': CreateLookbookResponseDataLookbookFromJSON(json['lookbook']),
		'version': json['version'],
		'latestVersion': json['latestVersion'],
		'design': !exists(json, 'design') ? undefined : GetLookbookDesignResponseDataDesignFromJSON(json['design']),
		'listings': json['listings'],
		'brand': CreateLookbookResponseDataBrandFromJSON(json['brand']),
		'renders': json['renders'],
	};
}
export function GetLookbookDesignResponseDataToJSON(value?: GetLookbookDesignResponseData | null): any {
	if (value == null) return value;
	return {
		'lookbook': CreateLookbookResponseDataLookbookToJSON(value.lookbook),
		'version': value.version,
		'latestVersion': value.latestVersion,
		'design': GetLookbookDesignResponseDataDesignToJSON(value.design),
		'listings': value.listings,
		'brand': CreateLookbookResponseDataBrandToJSON(value.brand),
		'renders': value.renders,
	};
}
