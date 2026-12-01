import { exists, mapValues } from '../../runtime.ts';
export interface LabelUrlTrackingCode {
  labelUrl: string;
  trackingCode: string;
}

export function LabelUrlTrackingCodeFromJSON(json: any): LabelUrlTrackingCode {
  return LabelUrlTrackingCodeFromJSONTyped(json, false);
}

export function LabelUrlTrackingCodeFromJSONTyped(json: any, ignoreDiscriminator: boolean): LabelUrlTrackingCode {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'labelUrl': json['labelUrl'],
    'trackingCode': json['trackingCode'],
  };
}

export function LabelUrlTrackingCodeToJSON(value?: LabelUrlTrackingCode | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'labelUrl': value.labelUrl,
    'trackingCode': value.trackingCode,
  };
}

