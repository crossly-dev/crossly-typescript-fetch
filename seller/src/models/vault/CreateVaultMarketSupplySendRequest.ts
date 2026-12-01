import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketSupplyBatchLabelRequestParcel,
  CreateVaultMarketSupplyBatchLabelRequestParcelFromJSON,
  CreateVaultMarketSupplyBatchLabelRequestParcelFromJSONTyped,
  CreateVaultMarketSupplyBatchLabelRequestParcelToJSON,
} from './CreateVaultMarketSupplyBatchLabelRequestParcel.ts';
import {
  CreateVaultMarketSupplySendRequestItems,
  CreateVaultMarketSupplySendRequestItemsFromJSON,
  CreateVaultMarketSupplySendRequestItemsFromJSONTyped,
  CreateVaultMarketSupplySendRequestItemsToJSON,
} from './CreateVaultMarketSupplySendRequestItems.ts';

export interface CreateVaultMarketSupplySendRequest {
  items: Array<CreateVaultMarketSupplySendRequestItems>;
  autoListBps?: number | null;
  lendWhenIdle?: boolean;
  parcel?: CreateVaultMarketSupplyBatchLabelRequestParcel | null;
}

export function CreateVaultMarketSupplySendRequestFromJSON(json: any): CreateVaultMarketSupplySendRequest {
  return CreateVaultMarketSupplySendRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketSupplySendRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplySendRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(CreateVaultMarketSupplySendRequestItemsFromJSON)),
    'autoListBps': !exists(json, 'autoListBps') ? undefined : json['autoListBps'],
    'lendWhenIdle': !exists(json, 'lendWhenIdle') ? undefined : json['lendWhenIdle'],
    'parcel': !exists(json, 'parcel') ? undefined : CreateVaultMarketSupplyBatchLabelRequestParcelFromJSON(json['parcel']),
  };
}

export function CreateVaultMarketSupplySendRequestToJSON(value?: CreateVaultMarketSupplySendRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(CreateVaultMarketSupplySendRequestItemsToJSON)),
    'autoListBps': value.autoListBps,
    'lendWhenIdle': value.lendWhenIdle,
    'parcel': CreateVaultMarketSupplyBatchLabelRequestParcelToJSON(value.parcel),
  };
}

