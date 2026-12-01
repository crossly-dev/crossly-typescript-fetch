import { exists, mapValues } from '../../runtime.ts';
/**
 * Category path — split into [main, sub, sub2] when present. eBay
 * categoryPath is the cleanest source.
 */
export interface CreateMeTemplateRequestCategoryPath {
  main?: string | null;
  sub?: string | null;
  sub2?: string | null;
}

export function CreateMeTemplateRequestCategoryPathFromJSON(json: any): CreateMeTemplateRequestCategoryPath {
  return CreateMeTemplateRequestCategoryPathFromJSONTyped(json, false);
}

export function CreateMeTemplateRequestCategoryPathFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateRequestCategoryPath {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'main': !exists(json, 'main') ? undefined : json['main'],
    'sub': !exists(json, 'sub') ? undefined : json['sub'],
    'sub2': !exists(json, 'sub2') ? undefined : json['sub2'],
  };
}

export function CreateMeTemplateRequestCategoryPathToJSON(value?: CreateMeTemplateRequestCategoryPath | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'main': value.main,
    'sub': value.sub,
    'sub2': value.sub2,
  };
}

