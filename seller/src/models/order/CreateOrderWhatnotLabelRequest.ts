import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderWhatnotLabelRequest {
  /**
   * Cents of surcharge the seller has agreed to.
   */
  acceptSurchargeCents?: number;
}

export function CreateOrderWhatnotLabelRequestFromJSON(json: any): CreateOrderWhatnotLabelRequest {
  return CreateOrderWhatnotLabelRequestFromJSONTyped(json, false);
}

export function CreateOrderWhatnotLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderWhatnotLabelRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'acceptSurchargeCents': !exists(json, 'acceptSurchargeCents') ? undefined : json['acceptSurchargeCents'],
  };
}

export function CreateOrderWhatnotLabelRequestToJSON(value?: CreateOrderWhatnotLabelRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'acceptSurchargeCents': value.acceptSurchargeCents,
  };
}

