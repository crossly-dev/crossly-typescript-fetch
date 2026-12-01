import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketSupplyBatchLabelRequestParcel,
  CreateVaultMarketSupplyBatchLabelRequestParcelFromJSON,
  CreateVaultMarketSupplyBatchLabelRequestParcelFromJSONTyped,
  CreateVaultMarketSupplyBatchLabelRequestParcelToJSON,
} from './CreateVaultMarketSupplyBatchLabelRequestParcel.ts';

export interface CreateVaultMarketSupplyBatchLabelRequest {
  parcel?: CreateVaultMarketSupplyBatchLabelRequestParcel | null;
}

export function CreateVaultMarketSupplyBatchLabelRequestFromJSON(json: any): CreateVaultMarketSupplyBatchLabelRequest {
  return CreateVaultMarketSupplyBatchLabelRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketSupplyBatchLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplyBatchLabelRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'parcel': !exists(json, 'parcel') ? undefined : CreateVaultMarketSupplyBatchLabelRequestParcelFromJSON(json['parcel']),
  };
}

export function CreateVaultMarketSupplyBatchLabelRequestToJSON(value?: CreateVaultMarketSupplyBatchLabelRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'parcel': CreateVaultMarketSupplyBatchLabelRequestParcelToJSON(value.parcel),
  };
}

