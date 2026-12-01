import { exists, mapValues } from '../../runtime.ts';
export interface CreateGroupBuyExtendRequest {
  days: number;
}

export function CreateGroupBuyExtendRequestFromJSON(json: any): CreateGroupBuyExtendRequest {
  return CreateGroupBuyExtendRequestFromJSONTyped(json, false);
}

export function CreateGroupBuyExtendRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyExtendRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'days': json['days'],
  };
}

export function CreateGroupBuyExtendRequestToJSON(value?: CreateGroupBuyExtendRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'days': value.days,
  };
}

