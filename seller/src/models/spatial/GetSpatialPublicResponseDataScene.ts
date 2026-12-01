import { exists, mapValues } from '../../runtime.ts';
export interface GetSpatialPublicResponseDataScene {
  name: string;
  kind: string;
  categorySlug?: string | null;
}

export function GetSpatialPublicResponseDataSceneFromJSON(json: any): GetSpatialPublicResponseDataScene {
  return GetSpatialPublicResponseDataSceneFromJSONTyped(json, false);
}

export function GetSpatialPublicResponseDataSceneFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPublicResponseDataScene {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'kind': json['kind'],
    'categorySlug': !exists(json, 'categorySlug') ? undefined : json['categorySlug'],
  };
}

export function GetSpatialPublicResponseDataSceneToJSON(value?: GetSpatialPublicResponseDataScene | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'kind': value.kind,
    'categorySlug': value.categorySlug,
  };
}

