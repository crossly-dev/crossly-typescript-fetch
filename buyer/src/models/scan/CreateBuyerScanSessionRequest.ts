import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerScanSessionRequest {
  device?: CreateBuyerScanSessionRequestDeviceEnum;
  label?: string;
}

export enum CreateBuyerScanSessionRequestDeviceEnum {
  Phone = 'phone',
  Glasses = 'glasses'
}

export function CreateBuyerScanSessionRequestFromJSON(json: any): CreateBuyerScanSessionRequest {
  return CreateBuyerScanSessionRequestFromJSONTyped(json, false);
}

export function CreateBuyerScanSessionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerScanSessionRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'device': !exists(json, 'device') ? undefined : json['device'],
    'label': !exists(json, 'label') ? undefined : json['label'],
  };
}

export function CreateBuyerScanSessionRequestToJSON(value?: CreateBuyerScanSessionRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'device': value.device,
    'label': value.label,
  };
}

