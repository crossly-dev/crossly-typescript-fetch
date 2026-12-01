import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryUnitLookupRequest {
  code?: string;
  value?: string;
  namespace?: CreateInventoryUnitLookupRequestNamespaceEnum;
}

export enum CreateInventoryUnitLookupRequestNamespaceEnum {
  Custom = 'custom',
  Gtin = 'gtin',
  Serial = 'serial',
  Imei = 'imei',
  LicenceKey = 'licence_key'
}

export function CreateInventoryUnitLookupRequestFromJSON(json: any): CreateInventoryUnitLookupRequest {
  return CreateInventoryUnitLookupRequestFromJSONTyped(json, false);
}

export function CreateInventoryUnitLookupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryUnitLookupRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': !exists(json, 'code') ? undefined : json['code'],
    'value': !exists(json, 'value') ? undefined : json['value'],
    'namespace': !exists(json, 'namespace') ? undefined : json['namespace'],
  };
}

export function CreateInventoryUnitLookupRequestToJSON(value?: CreateInventoryUnitLookupRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'value': value.value,
    'namespace': value.namespace,
  };
}

