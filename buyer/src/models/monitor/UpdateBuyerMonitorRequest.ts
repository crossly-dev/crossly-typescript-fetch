import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerMonitorRequest {
  name?: string;
  active?: boolean;
}

export function UpdateBuyerMonitorRequestFromJSON(json: any): UpdateBuyerMonitorRequest {
  return UpdateBuyerMonitorRequestFromJSONTyped(json, false);
}

export function UpdateBuyerMonitorRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerMonitorRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'active': !exists(json, 'active') ? undefined : json['active'],
  };
}

export function UpdateBuyerMonitorRequestToJSON(value?: UpdateBuyerMonitorRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'active': value.active,
  };
}

