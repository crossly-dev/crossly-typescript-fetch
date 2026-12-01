import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketSupplyBatchLabelRequestParcel,
  CreateVaultMarketSupplyBatchLabelRequestParcelFromJSON,
  CreateVaultMarketSupplyBatchLabelRequestParcelFromJSONTyped,
  CreateVaultMarketSupplyBatchLabelRequestParcelToJSON,
} from './CreateVaultMarketSupplyBatchLabelRequestParcel.ts';
import {
  CreateVaultMarketSupplySendInRequestItems,
  CreateVaultMarketSupplySendInRequestItemsFromJSON,
  CreateVaultMarketSupplySendInRequestItemsFromJSONTyped,
  CreateVaultMarketSupplySendInRequestItemsToJSON,
} from './CreateVaultMarketSupplySendInRequestItems.ts';

export interface CreateVaultMarketSupplySendInRequest {
  items: Array<CreateVaultMarketSupplySendInRequestItems>;
  method: CreateVaultMarketSupplySendInRequestMethodEnum;
  partnerId?: string | null;
  insured?: boolean;
  parcel?: CreateVaultMarketSupplyBatchLabelRequestParcel | null;
}

export enum CreateVaultMarketSupplySendInRequestMethodEnum {
  Label = 'label',
  Dropoff = 'dropoff'
}

export function CreateVaultMarketSupplySendInRequestFromJSON(json: any): CreateVaultMarketSupplySendInRequest {
  return CreateVaultMarketSupplySendInRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketSupplySendInRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplySendInRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(CreateVaultMarketSupplySendInRequestItemsFromJSON)),
    'method': json['method'],
    'partnerId': !exists(json, 'partnerId') ? undefined : json['partnerId'],
    'insured': !exists(json, 'insured') ? undefined : json['insured'],
    'parcel': !exists(json, 'parcel') ? undefined : CreateVaultMarketSupplyBatchLabelRequestParcelFromJSON(json['parcel']),
  };
}

export function CreateVaultMarketSupplySendInRequestToJSON(value?: CreateVaultMarketSupplySendInRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(CreateVaultMarketSupplySendInRequestItemsToJSON)),
    'method': value.method,
    'partnerId': value.partnerId,
    'insured': value.insured,
    'parcel': CreateVaultMarketSupplyBatchLabelRequestParcelToJSON(value.parcel),
  };
}

