import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketSupplyBatchLabelRequestParcel {
  lengthIn: number;
  widthIn: number;
  heightIn: number;
  weightOz: number;
}

export function CreateVaultMarketSupplyBatchLabelRequestParcelFromJSON(json: any): CreateVaultMarketSupplyBatchLabelRequestParcel {
  return CreateVaultMarketSupplyBatchLabelRequestParcelFromJSONTyped(json, false);
}

export function CreateVaultMarketSupplyBatchLabelRequestParcelFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketSupplyBatchLabelRequestParcel {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'lengthIn': json['lengthIn'],
    'widthIn': json['widthIn'],
    'heightIn': json['heightIn'],
    'weightOz': json['weightOz'],
  };
}

export function CreateVaultMarketSupplyBatchLabelRequestParcelToJSON(value?: CreateVaultMarketSupplyBatchLabelRequestParcel | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'lengthIn': value.lengthIn,
    'widthIn': value.widthIn,
    'heightIn': value.heightIn,
    'weightOz': value.weightOz,
  };
}

