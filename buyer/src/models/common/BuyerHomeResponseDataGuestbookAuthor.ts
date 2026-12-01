import { exists, mapValues } from '../../runtime.ts';
export interface BuyerHomeResponseDataGuestbookAuthor {
  name: string;
}

export function BuyerHomeResponseDataGuestbookAuthorFromJSON(json: any): BuyerHomeResponseDataGuestbookAuthor {
  return BuyerHomeResponseDataGuestbookAuthorFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataGuestbookAuthorFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataGuestbookAuthor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
  };
}

export function BuyerHomeResponseDataGuestbookAuthorToJSON(value?: BuyerHomeResponseDataGuestbookAuthor | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
  };
}

