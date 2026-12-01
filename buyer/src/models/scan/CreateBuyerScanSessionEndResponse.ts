import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerScanSessionEndResponse {
  id: string;
  device: string;
  label?: string | null;
  startedAt: string;
  endedAt?: string | null;
  captureCount: number;
}

export function CreateBuyerScanSessionEndResponseFromJSON(json: any): CreateBuyerScanSessionEndResponse {
  return CreateBuyerScanSessionEndResponseFromJSONTyped(json, false);
}

export function CreateBuyerScanSessionEndResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerScanSessionEndResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'device': json['device'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'startedAt': json['startedAt'],
    'endedAt': !exists(json, 'endedAt') ? undefined : json['endedAt'],
    'captureCount': json['captureCount'],
  };
}

export function CreateBuyerScanSessionEndResponseToJSON(value?: CreateBuyerScanSessionEndResponse | null): any {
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
    'endedAt': value.endedAt,
    'captureCount': value.captureCount,
  };
}

