import { exists, mapValues } from '../../runtime.ts';
export interface BuyerHomeResponseDataOwner {
  userId: string;
  name: string;
}

export function BuyerHomeResponseDataOwnerFromJSON(json: any): BuyerHomeResponseDataOwner {
  return BuyerHomeResponseDataOwnerFromJSONTyped(json, false);
}

export function BuyerHomeResponseDataOwnerFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataOwner {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'name': json['name'],
  };
}

export function BuyerHomeResponseDataOwnerToJSON(value?: BuyerHomeResponseDataOwner | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
  };
}

