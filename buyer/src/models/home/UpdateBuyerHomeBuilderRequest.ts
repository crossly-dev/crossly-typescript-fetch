import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerHomeBuilderRequest {
  userIds: Array<string>;
}

export function UpdateBuyerHomeBuilderRequestFromJSON(json: any): UpdateBuyerHomeBuilderRequest {
  return UpdateBuyerHomeBuilderRequestFromJSONTyped(json, false);
}

export function UpdateBuyerHomeBuilderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerHomeBuilderRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userIds': json['userIds'],
  };
}

export function UpdateBuyerHomeBuilderRequestToJSON(value?: UpdateBuyerHomeBuilderRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userIds': value.userIds,
  };
}

