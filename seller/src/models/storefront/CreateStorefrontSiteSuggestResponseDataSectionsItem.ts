import { exists, mapValues } from '../../runtime.ts';
export interface CreateStorefrontSiteSuggestResponseDataSectionsItem {
  id: string;
  kind: string;
  enabled: boolean;
  /**
   * Hidden on phones / on desktop.
   */
  visibility: { [key: string]: any; };
  style: { [key: string]: any; };
  settings: { [key: string]: any; };
}

export function CreateStorefrontSiteSuggestResponseDataSectionsItemFromJSON(json: any): CreateStorefrontSiteSuggestResponseDataSectionsItem {
  return CreateStorefrontSiteSuggestResponseDataSectionsItemFromJSONTyped(json, false);
}

export function CreateStorefrontSiteSuggestResponseDataSectionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSiteSuggestResponseDataSectionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'enabled': json['enabled'],
    'visibility': json['visibility'],
    'style': json['style'],
    'settings': json['settings'],
  };
}

export function CreateStorefrontSiteSuggestResponseDataSectionsItemToJSON(value?: CreateStorefrontSiteSuggestResponseDataSectionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'enabled': value.enabled,
    'visibility': value.visibility,
    'style': value.style,
    'settings': value.settings,
  };
}

