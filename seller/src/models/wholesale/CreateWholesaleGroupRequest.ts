import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleGroupRequest {
  name: string;
  discountPercentBps: number;
}

export function CreateWholesaleGroupRequestFromJSON(json: any): CreateWholesaleGroupRequest {
  return CreateWholesaleGroupRequestFromJSONTyped(json, false);
}

export function CreateWholesaleGroupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleGroupRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'discountPercentBps': json['discountPercentBps'],
  };
}

export function CreateWholesaleGroupRequestToJSON(value?: CreateWholesaleGroupRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'discountPercentBps': value.discountPercentBps,
  };
}

