import { exists } from '../../runtime.ts';
import { CreateLookbookResponseDataDesignBrand, CreateLookbookResponseDataDesignBrandFromJSON, CreateLookbookResponseDataDesignBrandToJSON } from './CreateLookbookResponseDataDesignBrand.ts';
import { GetLookbookDesignResponseDataDesignPages, GetLookbookDesignResponseDataDesignPagesFromJSON, GetLookbookDesignResponseDataDesignPagesToJSON } from './GetLookbookDesignResponseDataDesignPages.ts';
import { WH, WHFromJSON, WHToJSON } from '../common/WH.ts';
export interface GetLookbookDesignResponseDataDesign {
	schema: number;
	size: WH;
	pages: Array<GetLookbookDesignResponseDataDesignPages>;
	brand?: CreateLookbookResponseDataDesignBrand | null;
}
export function GetLookbookDesignResponseDataDesignFromJSON(json: any): GetLookbookDesignResponseDataDesign {
	return GetLookbookDesignResponseDataDesignFromJSONTyped(json, false);
}
export function GetLookbookDesignResponseDataDesignFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLookbookDesignResponseDataDesign {
	if (json == null) return json;
	return {
		'schema': json['schema'],
		'size': WHFromJSON(json['size']),
		'pages': ((json['pages'] as Array<any>).map(GetLookbookDesignResponseDataDesignPagesFromJSON)),
		'brand': !exists(json, 'brand') ? undefined : CreateLookbookResponseDataDesignBrandFromJSON(json['brand']),
	};
}
export function GetLookbookDesignResponseDataDesignToJSON(value?: GetLookbookDesignResponseDataDesign | null): any {
	if (value == null) return value;
	return {
		'schema': value.schema,
		'size': WHToJSON(value.size),
		'pages': ((value.pages as Array<any>).map(GetLookbookDesignResponseDataDesignPagesToJSON)),
		'brand': CreateLookbookResponseDataDesignBrandToJSON(value.brand),
	};
}
