import { exists, mapValues } from '../../runtime.ts';
import {
  InventoryItemIdReason,
  InventoryItemIdReasonFromJSON,
  InventoryItemIdReasonFromJSONTyped,
  InventoryItemIdReasonToJSON,
} from '../common/InventoryItemIdReason.ts';

export interface CreateVaultMarketSupplySendResponse {
  batchId?: any | null;
  created: any | null;
  skipped: Array<InventoryItemIdReason>;
  label?: any | null;
  labelError?: any | null;
  storefrontId?: string | null;
}

export function CreateVaultMarketSupplySendResponseFromJSON(json: any): CreateVaultMarketSupplySendResponse {
  return CreateVaultMarketSupplySendResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketSupplySendResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplySendResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'batchId': !exists(json, 'batchId') ? undefined : json['batchId'],
    'created': json['created'],
    'skipped': ((json['skipped'] as Array<any>).map(InventoryItemIdReasonFromJSON)),
    'label': !exists(json, 'label') ? undefined : json['label'],
    'labelError': !exists(json, 'labelError') ? undefined : json['labelError'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
  };
}

export function CreateVaultMarketSupplySendResponseToJSON(value?: CreateVaultMarketSupplySendResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'batchId': value.batchId,
    'created': value.created,
    'skipped': ((value.skipped as Array<any>).map(InventoryItemIdReasonToJSON)),
    'label': value.label,
    'labelError': value.labelError,
    'storefrontId': value.storefrontId,
  };
}

