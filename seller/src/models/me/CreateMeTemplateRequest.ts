import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMeTemplateRequestCategoryPath,
  CreateMeTemplateRequestCategoryPathFromJSON,
  CreateMeTemplateRequestCategoryPathFromJSONTyped,
  CreateMeTemplateRequestCategoryPathToJSON,
} from './CreateMeTemplateRequestCategoryPath.ts';
import {
  CreateMeTemplateRequestDimensions,
  CreateMeTemplateRequestDimensionsFromJSON,
  CreateMeTemplateRequestDimensionsFromJSONTyped,
  CreateMeTemplateRequestDimensionsToJSON,
} from './CreateMeTemplateRequestDimensions.ts';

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
  /**
   * Apply this template to the empty fields of every new listing. Setting it clears the seller's previous one.
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'scope': !exists(json, 'scope') ? undefined : json['scope'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'descriptionVariants': !exists(json, 'descriptionVariants') ? undefined : json['descriptionVariants'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'titleVariants': !exists(json, 'titleVariants') ? undefined : json['titleVariants'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'color': !exists(json, 'color') ? undefined : json['color'],
    'material': !exists(json, 'material') ? undefined : json['material'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'sizeSystem': !exists(json, 'sizeSystem') ? undefined : json['sizeSystem'],
    'weightOz': !exists(json, 'weightOz') ? undefined : json['weightOz'],
    'dimensions': !exists(json, 'dimensions') ? undefined : CreateMeTemplateRequestDimensionsFromJSON(json['dimensions']),
    'categoryPath': !exists(json, 'categoryPath') ? undefined : CreateMeTemplateRequestCategoryPathFromJSON(json['categoryPath']),
    'department': !exists(json, 'department') ? undefined : json['department'],
    'gender': !exists(json, 'gender') ? undefined : json['gender'],
    'style': !exists(json, 'style') ? undefined : json['style'],
    'pattern': !exists(json, 'pattern') ? undefined : json['pattern'],
    'itemType': !exists(json, 'itemType') ? undefined : json['itemType'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'platformOverrides': !exists(json, 'platformOverrides') ? undefined : json['platformOverrides'],
    'defaultForCategory': !exists(json, 'defaultForCategory') ? undefined : json['defaultForCategory'],
    'isDefault': !exists(json, 'isDefault') ? undefined : json['isDefault'],
    'defaultForAll': !exists(json, 'defaultForAll') ? undefined : json['defaultForAll'],
    'extras': !exists(json, 'extras') ? undefined : json['extras'],
    'sortOrder': !exists(json, 'sortOrder') ? undefined : json['sortOrder'],
  };
}

export function CreateMeTemplateRequestToJSON(value?: CreateMeTemplateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

