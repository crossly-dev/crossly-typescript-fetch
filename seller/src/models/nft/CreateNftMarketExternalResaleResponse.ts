import { exists, mapValues } from '../../runtime.ts';
export interface CreateNftMarketExternalResaleResponse {
  routed: boolean;
  cosmeticId?: string | null;
}

export function CreateNftMarketExternalResaleResponseFromJSON(json: any): CreateNftMarketExternalResaleResponse {
  return CreateNftMarketExternalResaleResponseFromJSONTyped(json, false);
}

export function CreateNftMarketExternalResaleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateNftMarketExternalResaleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'routed': json['routed'],
    'cosmeticId': !exists(json, 'cosmeticId') ? undefined : json['cosmeticId'],
  };
}

export function CreateNftMarketExternalResaleResponseToJSON(value?: CreateNftMarketExternalResaleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'routed': value.routed,
    'cosmeticId': value.cosmeticId,
  };
}

