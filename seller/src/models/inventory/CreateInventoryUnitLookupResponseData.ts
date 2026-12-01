import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryUnitLookupResponseData {
  unitId?: string;
  inventoryItemId?: string;
  orderId?: string | null;
  status?: string;
  matchedBy?: CreateInventoryUnitLookupResponseDataMatchedByEnum;
  /**
   * The unit's serial (or IMEI, ...) as recorded, for the packer to read; null when it has none.
   */
  serial?: string | null;
  /**
   * The unit's live passport code, when it has one.
   */
  passportCode?: string | null;
  found: boolean;
}

export enum CreateInventoryUnitLookupResponseDataMatchedByEnum {
  Passport = 'passport',
  Serial = 'serial'
}

export function CreateInventoryUnitLookupResponseDataFromJSON(json: any): CreateInventoryUnitLookupResponseData {
  return CreateInventoryUnitLookupResponseDataFromJSONTyped(json, false);
}

export function CreateInventoryUnitLookupResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryUnitLookupResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'unitId': !exists(json, 'unitId') ? undefined : json['unitId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'matchedBy': !exists(json, 'matchedBy') ? undefined : json['matchedBy'],
    'serial': !exists(json, 'serial') ? undefined : json['serial'],
    'passportCode': !exists(json, 'passportCode') ? undefined : json['passportCode'],
    'found': json['found'],
  };
}

export function CreateInventoryUnitLookupResponseDataToJSON(value?: CreateInventoryUnitLookupResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'unitId': value.unitId,
    'inventoryItemId': value.inventoryItemId,
    'orderId': value.orderId,
    'status': value.status,
    'matchedBy': value.matchedBy,
    'serial': value.serial,
    'passportCode': value.passportCode,
    'found': value.found,
  };
}

