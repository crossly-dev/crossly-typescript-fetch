import { exists, mapValues } from '../../runtime.ts';
export interface CreateGamePackBreakResponseDataPulls {
  skuId: string;
  name: string;
  imageUrl?: string | null;
  category: string;
}

export function CreateGamePackBreakResponseDataPullsFromJSON(json: any): CreateGamePackBreakResponseDataPulls {
  return CreateGamePackBreakResponseDataPullsFromJSONTyped(json, false);
}

export function CreateGamePackBreakResponseDataPullsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGamePackBreakResponseDataPulls {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'skuId': json['skuId'],
    'name': json['name'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'category': json['category'],
  };
}

export function CreateGamePackBreakResponseDataPullsToJSON(value?: CreateGamePackBreakResponseDataPulls | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'skuId': value.skuId,
    'name': value.name,
    'imageUrl': value.imageUrl,
    'category': value.category,
  };
}

