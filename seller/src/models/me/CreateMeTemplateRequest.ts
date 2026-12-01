import { exists } from '../../runtime.ts';
import { CreateMeTemplateRequestCategoryPath, CreateMeTemplateRequestCategoryPathFromJSON, CreateMeTemplateRequestCategoryPathToJSON } from './CreateMeTemplateRequestCategoryPath.ts';
import { CreateMeTemplateRequestDimensions, CreateMeTemplateRequestDimensionsFromJSON, CreateMeTemplateRequestDimensionsToJSON } from './CreateMeTemplateRequestDimensions.ts';
export interface CreateMeTemplateRequest {
	scope?: CreateMeTemplateRequestScopeEnum;
	name?: string;
	notes?: string | null;
	description?: string | null;
	descriptionVariants?: Array<string> | null;
	title?: string | null;
	titleVariants?: Array<string> | null;
	brand?: string | null;
	condition?: CreateMeTemplateRequestConditionEnum;
	color?: string | null;
	material?: string | null;
	size?: string | null;
	sizeSystem?: string | null;
	weightOz?: number | null;
	dimensions?: CreateMeTemplateRequestDimensions | null;
	categoryPath?: CreateMeTemplateRequestCategoryPath | null;
	department?: string | null;
	gender?: string | null;
	style?: string | null;
	pattern?: string | null;
	itemType?: string | null;
	tags?: Array<string> | null;
	platformOverrides?: { [key: string]: any; } | null;
	defaultForCategory?: string | null;
	isDefault?: boolean;
	/** Apply this template to the empty fields of every new listing. Setting it clears the seller's previous one. */
	defaultForAll?: boolean;
	extras?: { [key: string]: any; } | null;
	sortOrder?: number;
}
export enum CreateMeTemplateRequestScopeEnum {
	Description = 'description',
	Listing = 'listing'
}/**
*/
export enum CreateMeTemplateRequestConditionEnum {
	New = 'new',
	Good = 'good',
	LikeNew = 'like_new',
	Fair = 'fair',
	Poor = 'poor'
}
export function CreateMeTemplateRequestFromJSON(json: any): CreateMeTemplateRequest {
	return CreateMeTemplateRequestFromJSONTyped(json, false);
}
export function CreateMeTemplateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateRequest {
	if (json == null) return json;
	return {
		'scope': json['scope'] ?? undefined,
		'name': json['name'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'description': json['description'] ?? undefined,
		'descriptionVariants': json['descriptionVariants'] ?? undefined,
		'title': json['title'] ?? undefined,
		'titleVariants': json['titleVariants'] ?? undefined,
		'brand': json['brand'] ?? undefined,
		'condition': json['condition'] ?? undefined,
		'color': json['color'] ?? undefined,
		'material': json['material'] ?? undefined,
		'size': json['size'] ?? undefined,
		'sizeSystem': json['sizeSystem'] ?? undefined,
		'weightOz': json['weightOz'] ?? undefined,
		'dimensions': !exists(json, 'dimensions') ? undefined : CreateMeTemplateRequestDimensionsFromJSON(json['dimensions']),
		'categoryPath': !exists(json, 'categoryPath') ? undefined : CreateMeTemplateRequestCategoryPathFromJSON(json['categoryPath']),
		'department': json['department'] ?? undefined,
		'gender': json['gender'] ?? undefined,
		'style': json['style'] ?? undefined,
		'pattern': json['pattern'] ?? undefined,
		'itemType': json['itemType'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'platformOverrides': json['platformOverrides'] ?? undefined,
		'defaultForCategory': json['defaultForCategory'] ?? undefined,
		'isDefault': json['isDefault'] ?? undefined,
		'defaultForAll': json['defaultForAll'] ?? undefined,
		'extras': json['extras'] ?? undefined,
		'sortOrder': json['sortOrder'] ?? undefined,
	};
}
export function CreateMeTemplateRequestToJSON(value?: CreateMeTemplateRequest | null): any {
	if (value == null) return value;
	return {
		'scope': value.scope,
		'name': value.name,
		'notes': value.notes,
		'description': value.description,
		'descriptionVariants': value.descriptionVariants,
		'title': value.title,
		'titleVariants': value.titleVariants,
		'brand': value.brand,
		'condition': value.condition,
		'color': value.color,
		'material': value.material,
		'size': value.size,
		'sizeSystem': value.sizeSystem,
		'weightOz': value.weightOz,
		'dimensions': CreateMeTemplateRequestDimensionsToJSON(value.dimensions),
		'categoryPath': CreateMeTemplateRequestCategoryPathToJSON(value.categoryPath),
		'department': value.department,
		'gender': value.gender,
		'style': value.style,
		'pattern': value.pattern,
		'itemType': value.itemType,
		'tags': value.tags,
		'platformOverrides': value.platformOverrides,
		'defaultForCategory': value.defaultForCategory,
		'isDefault': value.isDefault,
		'defaultForAll': value.defaultForAll,
		'extras': value.extras,
		'sortOrder': value.sortOrder,
	};
}
