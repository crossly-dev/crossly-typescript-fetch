import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3OrderRequestComponentsOffer {
  itemType: any | null;
  token: string;
  identifierOrCriteria: string;
  startAmount: string;
  endAmount: string;
}

export function CreateWeb3OrderRequestComponentsOfferFromJSON(json: any): CreateWeb3OrderRequestComponentsOffer {
  return CreateWeb3OrderRequestComponentsOfferFromJSONTyped(json, false);
}

export function CreateWeb3OrderRequestComponentsOfferFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3OrderRequestComponentsOffer {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemType': json['itemType'],
    'token': json['token'],
    'identifierOrCriteria': json['identifierOrCriteria'],
    'startAmount': json['startAmount'],
    'endAmount': json['endAmount'],
  };
}

export function CreateWeb3OrderRequestComponentsOfferToJSON(value?: CreateWeb3OrderRequestComponentsOffer | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemType': value.itemType,
    'token': value.token,
    'identifierOrCriteria': value.identifierOrCriteria,
    'startAmount': value.startAmount,
    'endAmount': value.endAmount,
  };
}

