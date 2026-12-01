import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerCartQuoteResponseMeta {
  checkoutUrl: string;
}

export function CreateBuyerCartQuoteResponseMetaFromJSON(json: any): CreateBuyerCartQuoteResponseMeta {
  return CreateBuyerCartQuoteResponseMetaFromJSONTyped(json, false);
}

export function CreateBuyerCartQuoteResponseMetaFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartQuoteResponseMeta {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'checkoutUrl': json['checkoutUrl'],
  };
}

export function CreateBuyerCartQuoteResponseMetaToJSON(value?: CreateBuyerCartQuoteResponseMeta | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'checkoutUrl': value.checkoutUrl,
  };
}

