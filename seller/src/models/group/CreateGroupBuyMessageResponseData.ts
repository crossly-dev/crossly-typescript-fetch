import { exists, mapValues } from '../../runtime.ts';
export interface CreateGroupBuyMessageResponseData {
  sent: number;
}

export function CreateGroupBuyMessageResponseDataFromJSON(json: any): CreateGroupBuyMessageResponseData {
  return CreateGroupBuyMessageResponseDataFromJSONTyped(json, false);
}

export function CreateGroupBuyMessageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGroupBuyMessageResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sent': json['sent'],
  };
}

export function CreateGroupBuyMessageResponseDataToJSON(value?: CreateGroupBuyMessageResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sent': value.sent,
  };
}

