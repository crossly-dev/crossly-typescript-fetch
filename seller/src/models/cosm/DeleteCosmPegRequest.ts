import { exists, mapValues } from '../../runtime.ts';
export interface DeleteCosmPegRequest {
  sellerUserId: string;
}

export function DeleteCosmPegRequestFromJSON(json: any): DeleteCosmPegRequest {
  return DeleteCosmPegRequestFromJSONTyped(json, false);
}

export function DeleteCosmPegRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCosmPegRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sellerUserId': json['sellerUserId'],
  };
}

export function DeleteCosmPegRequestToJSON(value?: DeleteCosmPegRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sellerUserId': value.sellerUserId,
  };
}

