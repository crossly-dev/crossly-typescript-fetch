import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3TokenResponseElsewhere {
  marketplace: string;
  priceWei: string;
  externalUrl?: string | null;
  maker: string;
}

export function GetWeb3TokenResponseElsewhereFromJSON(json: any): GetWeb3TokenResponseElsewhere {
  return GetWeb3TokenResponseElsewhereFromJSONTyped(json, false);
}

export function GetWeb3TokenResponseElsewhereFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3TokenResponseElsewhere {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'marketplace': json['marketplace'],
    'priceWei': json['priceWei'],
    'externalUrl': !exists(json, 'externalUrl') ? undefined : json['externalUrl'],
    'maker': json['maker'],
  };
}

export function GetWeb3TokenResponseElsewhereToJSON(value?: GetWeb3TokenResponseElsewhere | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'marketplace': value.marketplace,
    'priceWei': value.priceWei,
    'externalUrl': value.externalUrl,
    'maker': value.maker,
  };
}

