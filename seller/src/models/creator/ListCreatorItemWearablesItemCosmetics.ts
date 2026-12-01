import { exists, mapValues } from '../../runtime.ts';
export interface ListCreatorItemWearablesItemCosmetics {
  colourway: string;
  cosmeticId: string;
  sku: string;
  active: boolean;
  review?: string | null;
}

export function ListCreatorItemWearablesItemCosmeticsFromJSON(json: any): ListCreatorItemWearablesItemCosmetics {
  return ListCreatorItemWearablesItemCosmeticsFromJSONTyped(json, false);
}

export function ListCreatorItemWearablesItemCosmeticsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemWearablesItemCosmetics {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'colourway': json['colourway'],
    'cosmeticId': json['cosmeticId'],
    'sku': json['sku'],
    'active': json['active'],
    'review': !exists(json, 'review') ? undefined : json['review'],
  };
}

export function ListCreatorItemWearablesItemCosmeticsToJSON(value?: ListCreatorItemWearablesItemCosmetics | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'colourway': value.colourway,
    'cosmeticId': value.cosmeticId,
    'sku': value.sku,
    'active': value.active,
    'review': value.review,
  };
}

