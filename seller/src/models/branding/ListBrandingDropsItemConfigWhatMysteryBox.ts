import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingDropsItemConfigWhatMysteryBox {
  poolListingIds: Array<string>;
  revealAt?: string | null;
}

export function ListBrandingDropsItemConfigWhatMysteryBoxFromJSON(json: any): ListBrandingDropsItemConfigWhatMysteryBox {
  return ListBrandingDropsItemConfigWhatMysteryBoxFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigWhatMysteryBoxFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigWhatMysteryBox {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'poolListingIds': json['poolListingIds'],
    'revealAt': !exists(json, 'revealAt') ? undefined : json['revealAt'],
  };
}

export function ListBrandingDropsItemConfigWhatMysteryBoxToJSON(value?: ListBrandingDropsItemConfigWhatMysteryBox | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'poolListingIds': value.poolListingIds,
    'revealAt': value.revealAt,
  };
}

