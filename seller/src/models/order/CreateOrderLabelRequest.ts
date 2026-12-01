import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderLabelRequest {
  rateId: string;
  weightOz?: number;
  labelSize?: CreateOrderLabelRequestLabelSizeEnum;
  acceptDrift?: boolean;
  allowSecondLabel?: boolean;
}

export enum CreateOrderLabelRequestLabelSizeEnum {
  _4x6 = '4x6',
  Letter = 'letter'
}

export function CreateOrderLabelRequestFromJSON(json: any): CreateOrderLabelRequest {
  return CreateOrderLabelRequestFromJSONTyped(json, false);
}

export function CreateOrderLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderLabelRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rateId': json['rateId'],
    'weightOz': !exists(json, 'weightOz') ? undefined : json['weightOz'],
    'labelSize': !exists(json, 'labelSize') ? undefined : json['labelSize'],
    'acceptDrift': !exists(json, 'acceptDrift') ? undefined : json['acceptDrift'],
    'allowSecondLabel': !exists(json, 'allowSecondLabel') ? undefined : json['allowSecondLabel'],
  };
}

export function CreateOrderLabelRequestToJSON(value?: CreateOrderLabelRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rateId': value.rateId,
    'weightOz': value.weightOz,
    'labelSize': value.labelSize,
    'acceptDrift': value.acceptDrift,
    'allowSecondLabel': value.allowSecondLabel,
  };
}

