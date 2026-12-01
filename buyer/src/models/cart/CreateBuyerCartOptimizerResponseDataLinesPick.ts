import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerCartOptimizerResponseDataLinesPick {
  slug: string;
  title: string;
  sellerUserId: string;
  sellerName?: string | null;
  unitCents: number;
  shipCents: number;
}

export function CreateBuyerCartOptimizerResponseDataLinesPickFromJSON(json: any): CreateBuyerCartOptimizerResponseDataLinesPick {
  return CreateBuyerCartOptimizerResponseDataLinesPickFromJSONTyped(json, false);
}

export function CreateBuyerCartOptimizerResponseDataLinesPickFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartOptimizerResponseDataLinesPick {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'title': json['title'],
    'sellerUserId': json['sellerUserId'],
    'sellerName': !exists(json, 'sellerName') ? undefined : json['sellerName'],
    'unitCents': json['unitCents'],
    'shipCents': json['shipCents'],
  };
}

export function CreateBuyerCartOptimizerResponseDataLinesPickToJSON(value?: CreateBuyerCartOptimizerResponseDataLinesPick | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'title': value.title,
    'sellerUserId': value.sellerUserId,
    'sellerName': value.sellerName,
    'unitCents': value.unitCents,
    'shipCents': value.shipCents,
  };
}

