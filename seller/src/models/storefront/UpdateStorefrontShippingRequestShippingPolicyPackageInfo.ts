import { exists, mapValues } from '../../runtime.ts';
export interface UpdateStorefrontShippingRequestShippingPolicyPackageInfo {
  weightOz?: number;
  lengthIn?: number;
  widthIn?: number;
  heightIn?: number;
}

export function UpdateStorefrontShippingRequestShippingPolicyPackageInfoFromJSON(json: any): UpdateStorefrontShippingRequestShippingPolicyPackageInfo {
  return UpdateStorefrontShippingRequestShippingPolicyPackageInfoFromJSONTyped(json, false);
}

export function UpdateStorefrontShippingRequestShippingPolicyPackageInfoFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontShippingRequestShippingPolicyPackageInfo {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'weightOz': !exists(json, 'weightOz') ? undefined : json['weightOz'],
    'lengthIn': !exists(json, 'lengthIn') ? undefined : json['lengthIn'],
    'widthIn': !exists(json, 'widthIn') ? undefined : json['widthIn'],
    'heightIn': !exists(json, 'heightIn') ? undefined : json['heightIn'],
  };
}

export function UpdateStorefrontShippingRequestShippingPolicyPackageInfoToJSON(value?: UpdateStorefrontShippingRequestShippingPolicyPackageInfo | null): any {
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
  };
}

