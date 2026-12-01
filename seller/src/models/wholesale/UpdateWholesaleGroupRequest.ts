import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWholesaleGroupRequest {
  name?: string;
  discountPercentBps?: number;
  active?: boolean;
}

export function UpdateWholesaleGroupRequestFromJSON(json: any): UpdateWholesaleGroupRequest {
  return UpdateWholesaleGroupRequestFromJSONTyped(json, false);
}

export function UpdateWholesaleGroupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWholesaleGroupRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'discountPercentBps': !exists(json, 'discountPercentBps') ? undefined : json['discountPercentBps'],
    'active': !exists(json, 'active') ? undefined : json['active'],
  };
}

export function UpdateWholesaleGroupRequestToJSON(value?: UpdateWholesaleGroupRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'discountPercentBps': value.discountPercentBps,
    'active': value.active,
  };
}

