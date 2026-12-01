import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketSupplySendInResponseOneOfPartner,
  CreateVaultMarketSupplySendInResponseOneOfPartnerFromJSON,
  CreateVaultMarketSupplySendInResponseOneOfPartnerFromJSONTyped,
  CreateVaultMarketSupplySendInResponseOneOfPartnerToJSON,
} from './CreateVaultMarketSupplySendInResponseOneOfPartner.ts';
import {
  InventoryItemIdReason,
  InventoryItemIdReasonFromJSON,
  InventoryItemIdReasonFromJSONTyped,
  InventoryItemIdReasonToJSON,
} from '../common/InventoryItemIdReason.ts';

export interface CreateVaultMarketSupplySendInResponse {
  method: CreateVaultMarketSupplySendInResponseMethodEnum;
  dropoffCode?: string | null;
  partner?: CreateVaultMarketSupplySendInResponseOneOfPartner | null;
  batchId?: any | null;
  created: any | null;
  skipped: Array<InventoryItemIdReason>;
  label?: any | null;
  labelError?: any | null;
  storefrontId?: string | null;
}

export enum CreateVaultMarketSupplySendInResponseMethodEnum {
  Label = 'label',
  Dropoff = 'dropoff'
}

export function CreateVaultMarketSupplySendInResponseFromJSON(json: any): CreateVaultMarketSupplySendInResponse {
  return CreateVaultMarketSupplySendInResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketSupplySendInResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplySendInResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'method': json['method'],
    'dropoffCode': !exists(json, 'dropoffCode') ? undefined : json['dropoffCode'],
    'partner': !exists(json, 'partner') ? undefined : CreateVaultMarketSupplySendInResponseOneOfPartnerFromJSON(json['partner']),
    'batchId': !exists(json, 'batchId') ? undefined : json['batchId'],
    'created': json['created'],
    'skipped': ((json['skipped'] as Array<any>).map(InventoryItemIdReasonFromJSON)),
    'label': !exists(json, 'label') ? undefined : json['label'],
    'labelError': !exists(json, 'labelError') ? undefined : json['labelError'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
  };
}

export function CreateVaultMarketSupplySendInResponseToJSON(value?: CreateVaultMarketSupplySendInResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'method': value.method,
    'dropoffCode': value.dropoffCode,
    'partner': CreateVaultMarketSupplySendInResponseOneOfPartnerToJSON(value.partner),
    'batchId': value.batchId,
    'created': value.created,
    'skipped': ((value.skipped as Array<any>).map(InventoryItemIdReasonToJSON)),
    'label': value.label,
    'labelError': value.labelError,
    'storefrontId': value.storefrontId,
  };
}

