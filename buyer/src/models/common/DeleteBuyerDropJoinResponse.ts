import { exists, mapValues } from '../../runtime.ts';
export interface DeleteBuyerDropJoinResponse {
  left: boolean;
}

export function DeleteBuyerDropJoinResponseFromJSON(json: any): DeleteBuyerDropJoinResponse {
  return DeleteBuyerDropJoinResponseFromJSONTyped(json, false);
}

export function DeleteBuyerDropJoinResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBuyerDropJoinResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'left': json['left'],
  };
}

export function DeleteBuyerDropJoinResponseToJSON(value?: DeleteBuyerDropJoinResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'left': value.left,
  };
}

