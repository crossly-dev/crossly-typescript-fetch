import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderRateRequestCustoms,
  CreateOrderRateRequestCustomsFromJSON,
  CreateOrderRateRequestCustomsFromJSONTyped,
  CreateOrderRateRequestCustomsToJSON,
} from './CreateOrderRateRequestCustoms.ts';
import {
  CreateOrderRateRequestInsurance,
  CreateOrderRateRequestInsuranceFromJSON,
  CreateOrderRateRequestInsuranceFromJSONTyped,
  CreateOrderRateRequestInsuranceToJSON,
} from './CreateOrderRateRequestInsurance.ts';

export interface CreateOrderRateRequest {
  weightOz: number;
  insurance?: CreateOrderRateRequestInsurance | null;
  signature?: CreateOrderRateRequestSignatureEnum;
  customs?: CreateOrderRateRequestCustoms;
  presetId?: string;
  lengthIn?: number;
  widthIn?: number;
  heightIn?: number;
}

export enum CreateOrderRateRequestSignatureEnum {
  None = 'none',
  Standard = 'standard',
  Adult = 'adult'
}

export function CreateOrderRateRequestFromJSON(json: any): CreateOrderRateRequest {
  return CreateOrderRateRequestFromJSONTyped(json, false);
}

export function CreateOrderRateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderRateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'weightOz': json['weightOz'],
    'insurance': !exists(json, 'insurance') ? undefined : CreateOrderRateRequestInsuranceFromJSON(json['insurance']),
    'signature': !exists(json, 'signature') ? undefined : json['signature'],
    'customs': !exists(json, 'customs') ? undefined : CreateOrderRateRequestCustomsFromJSON(json['customs']),
    'presetId': !exists(json, 'presetId') ? undefined : json['presetId'],
    'lengthIn': !exists(json, 'lengthIn') ? undefined : json['lengthIn'],
    'widthIn': !exists(json, 'widthIn') ? undefined : json['widthIn'],
    'heightIn': !exists(json, 'heightIn') ? undefined : json['heightIn'],
  };
}

export function CreateOrderRateRequestToJSON(value?: CreateOrderRateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'weightOz': value.weightOz,
    'insurance': CreateOrderRateRequestInsuranceToJSON(value.insurance),
    'signature': value.signature,
    'customs': CreateOrderRateRequestCustomsToJSON(value.customs),
    'presetId': value.presetId,
    'lengthIn': value.lengthIn,
    'widthIn': value.widthIn,
    'heightIn': value.heightIn,
  };
}

