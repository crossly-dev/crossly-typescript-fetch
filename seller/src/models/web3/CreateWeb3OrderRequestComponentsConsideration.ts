import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3OrderRequestComponentsConsideration {
  itemType: any | null;
  token: string;
  identifierOrCriteria: string;
  startAmount: string;
  endAmount: string;
  recipient: string;
}

export function CreateWeb3OrderRequestComponentsConsiderationFromJSON(json: any): CreateWeb3OrderRequestComponentsConsideration {
  return CreateWeb3OrderRequestComponentsConsiderationFromJSONTyped(json, false);
}

export function CreateWeb3OrderRequestComponentsConsiderationFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3OrderRequestComponentsConsideration {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemType': json['itemType'],
    'token': json['token'],
    'identifierOrCriteria': json['identifierOrCriteria'],
    'startAmount': json['startAmount'],
    'endAmount': json['endAmount'],
    'recipient': json['recipient'],
  };
}

export function CreateWeb3OrderRequestComponentsConsiderationToJSON(value?: CreateWeb3OrderRequestComponentsConsideration | null): any {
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
    'recipient': value.recipient,
  };
}

