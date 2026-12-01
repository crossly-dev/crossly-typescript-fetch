import { exists, mapValues } from '../../runtime.ts';
export interface CreateGroupBuyExtendResponseData {
  endsAt: string;
}

export function CreateGroupBuyExtendResponseDataFromJSON(json: any): CreateGroupBuyExtendResponseData {
  return CreateGroupBuyExtendResponseDataFromJSONTyped(json, false);
}

export function CreateGroupBuyExtendResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyExtendResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'endsAt': json['endsAt'],
  };
}

export function CreateGroupBuyExtendResponseDataToJSON(value?: CreateGroupBuyExtendResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'endsAt': value.endsAt,
  };
}

