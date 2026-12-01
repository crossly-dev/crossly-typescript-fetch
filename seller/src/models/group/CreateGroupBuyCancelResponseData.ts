import { exists, mapValues } from '../../runtime.ts';
export interface CreateGroupBuyCancelResponseData {
  refunded: number;
}

export function CreateGroupBuyCancelResponseDataFromJSON(json: any): CreateGroupBuyCancelResponseData {
  return CreateGroupBuyCancelResponseDataFromJSONTyped(json, false);
}

export function CreateGroupBuyCancelResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyCancelResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'refunded': json['refunded'],
  };
}

export function CreateGroupBuyCancelResponseDataToJSON(value?: CreateGroupBuyCancelResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'refunded': value.refunded,
  };
}

