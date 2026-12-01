import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderWhatnotPackageRequest {
  weightOz: number;
  lengthIn?: number;
  widthIn?: number;
  heightIn?: number;
  /**
   * Cents the seller has agreed Whatnot may charge for this change.
   */
  acceptCostCents?: number;
}

export function CreateOrderWhatnotPackageRequestFromJSON(json: any): CreateOrderWhatnotPackageRequest {
  return CreateOrderWhatnotPackageRequestFromJSONTyped(json, false);
}

export function CreateOrderWhatnotPackageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderWhatnotPackageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'weightOz': json['weightOz'],
    'lengthIn': !exists(json, 'lengthIn') ? undefined : json['lengthIn'],
    'widthIn': !exists(json, 'widthIn') ? undefined : json['widthIn'],
    'heightIn': !exists(json, 'heightIn') ? undefined : json['heightIn'],
    'acceptCostCents': !exists(json, 'acceptCostCents') ? undefined : json['acceptCostCents'],
  };
}

export function CreateOrderWhatnotPackageRequestToJSON(value?: CreateOrderWhatnotPackageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'weightOz': value.weightOz,
    'lengthIn': value.lengthIn,
    'widthIn': value.widthIn,
    'heightIn': value.heightIn,
    'acceptCostCents': value.acceptCostCents,
  };
}

