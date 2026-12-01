import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerGroupBuyJoinResponseData {
  joined: boolean;
}

export function CreateBuyerGroupBuyJoinResponseDataFromJSON(json: any): CreateBuyerGroupBuyJoinResponseData {
  return CreateBuyerGroupBuyJoinResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerGroupBuyJoinResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerGroupBuyJoinResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'joined': json['joined'],
  };
}

export function CreateBuyerGroupBuyJoinResponseDataToJSON(value?: CreateBuyerGroupBuyJoinResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'joined': value.joined,
  };
}

