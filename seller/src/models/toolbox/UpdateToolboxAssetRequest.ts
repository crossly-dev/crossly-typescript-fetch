import { exists, mapValues } from '../../runtime.ts';
export interface UpdateToolboxAssetRequest {
  name?: string;
  description?: string;
  tags?: Array<string>;
  priceCents?: number;
  thumbnailUrl?: string | null;
}

export function UpdateToolboxAssetRequestFromJSON(json: any): UpdateToolboxAssetRequest {
  return UpdateToolboxAssetRequestFromJSONTyped(json, false);
}

export function UpdateToolboxAssetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateToolboxAssetRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'thumbnailUrl': !exists(json, 'thumbnailUrl') ? undefined : json['thumbnailUrl'],
  };
}

export function UpdateToolboxAssetRequestToJSON(value?: UpdateToolboxAssetRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'description': value.description,
    'tags': value.tags,
    'priceCents': value.priceCents,
    'thumbnailUrl': value.thumbnailUrl,
  };
}

