import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryUnitIdentifierRequest {
  value: string;
  namespace?: CreateInventoryUnitIdentifierRequestNamespaceEnum;
  source?: CreateInventoryUnitIdentifierRequestSourceEnum;
  unitId?: string;
  notes?: string;
}

export enum CreateInventoryUnitIdentifierRequestNamespaceEnum {
  Custom = 'custom',
  Gtin = 'gtin',
  Serial = 'serial',
  Imei = 'imei',
  LicenceKey = 'licence_key'
}/**
*/
export enum CreateInventoryUnitIdentifierRequestSourceEnum {
  Manual = 'manual',
  Import = 'import',
  Dispute = 'dispute',
  Intake = 'intake',
  Packing = 'packing'
}

export function CreateInventoryUnitIdentifierRequestFromJSON(json: any): CreateInventoryUnitIdentifierRequest {
  return CreateInventoryUnitIdentifierRequestFromJSONTyped(json, false);
}

export function CreateInventoryUnitIdentifierRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryUnitIdentifierRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': json['value'],
    'namespace': !exists(json, 'namespace') ? undefined : json['namespace'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'unitId': !exists(json, 'unitId') ? undefined : json['unitId'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
  };
}

export function CreateInventoryUnitIdentifierRequestToJSON(value?: CreateInventoryUnitIdentifierRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'namespace': value.namespace,
    'source': value.source,
    'unitId': value.unitId,
    'notes': value.notes,
  };
}

