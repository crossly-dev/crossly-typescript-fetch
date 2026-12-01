import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerActivityRequest {
  namespace: CreateBuyerActivityRequestNamespaceEnum;
  value: string;
  retailHost?: string;
  pagePriceCents?: number;
  pageCurrency?: string;
}

export enum CreateBuyerActivityRequestNamespaceEnum {
  Gtin = 'gtin',
  StyleCode = 'style_code',
  LegoSet = 'lego_set',
  Tcgplayer = 'tcgplayer',
  Discogs = 'discogs',
  Asin = 'asin'
}

export function CreateBuyerActivityRequestFromJSON(json: any): CreateBuyerActivityRequest {
  return CreateBuyerActivityRequestFromJSONTyped(json, false);
}

export function CreateBuyerActivityRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerActivityRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'namespace': json['namespace'],
    'value': json['value'],
    'retailHost': !exists(json, 'retailHost') ? undefined : json['retailHost'],
    'pagePriceCents': !exists(json, 'pagePriceCents') ? undefined : json['pagePriceCents'],
    'pageCurrency': !exists(json, 'pageCurrency') ? undefined : json['pageCurrency'],
  };
}

export function CreateBuyerActivityRequestToJSON(value?: CreateBuyerActivityRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'namespace': value.namespace,
    'value': value.value,
    'retailHost': value.retailHost,
    'pagePriceCents': value.pagePriceCents,
    'pageCurrency': value.pageCurrency,
  };
}

