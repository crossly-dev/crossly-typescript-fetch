import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerScanSessionResponse {
  id: string;
  device: string;
  label?: string | null;
  startedAt: string;
  captureCount: number;
}

export function CreateBuyerScanSessionResponseFromJSON(json: any): CreateBuyerScanSessionResponse {
  return CreateBuyerScanSessionResponseFromJSONTyped(json, false);
}

export function CreateBuyerScanSessionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerScanSessionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'device': json['device'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'startedAt': json['startedAt'],
    'captureCount': json['captureCount'],
  };
}

export function CreateBuyerScanSessionResponseToJSON(value?: CreateBuyerScanSessionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'device': value.device,
    'label': value.label,
    'startedAt': value.startedAt,
    'captureCount': value.captureCount,
  };
}

