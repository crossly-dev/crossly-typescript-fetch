import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStorefrontSectionRequest {
  title?: string;
  listingIds?: Array<string>;
  visible?: boolean;
  position?: number;
  config?: { [key: string]: any; };
}

export function UpdateStorefrontSectionRequestFromJSON(json: any): UpdateStorefrontSectionRequest {
  return UpdateStorefrontSectionRequestFromJSONTyped(json, false);
}

export function UpdateStorefrontSectionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontSectionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'visible': !exists(json, 'visible') ? undefined : json['visible'],
    'position': !exists(json, 'position') ? undefined : json['position'],
    'config': !exists(json, 'config') ? undefined : json['config'],
  };
}

export function UpdateStorefrontSectionRequestToJSON(value?: UpdateStorefrontSectionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'listingIds': value.listingIds,
    'visible': value.visible,
    'position': value.position,
    'config': value.config,
  };
}

